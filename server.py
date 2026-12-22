import json
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import unquote, urlparse, parse_qs

STATE_TABLES = {
    "tamilnadu": "members",
    "mumbai": "mumbai_members",
    "kerala": "kerala_members",
    "andhra": "andhra_pradesh_members",
}


def get_table_for_path(path):
    parsed = urlparse(path)
    qs = parse_qs(parsed.query)
    state = (qs.get("state", ["tamilnadu"])[0] or "tamilnadu").lower()
    return parsed.path, STATE_TABLES.get(state, "members")

import psycopg
from psycopg.rows import dict_row

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PORT = int(os.environ.get("PORT", "8080"))
ADMIN_API_TOKEN = os.environ.get("ADMIN_API_TOKEN", "dni-admin-2026-secret")
ADMIN_USER = os.environ.get("ADMIN_USER", "admin")
ADMIN_PASS = os.environ.get("ADMIN_PASS", "dni2026")


def get_conn():
    database_url = os.environ.get("DATABASE_URL")
    if database_url:
        return psycopg.connect(database_url, row_factory=dict_row)

    return psycopg.connect(
        host=os.environ.get("PGHOST", "localhost"),
        port=int(os.environ.get("PGPORT", "5432")),
        dbname=os.environ.get("PGDATABASE", "dni_portal"),
        user=os.environ.get("PGUSER", "postgres"),
        password=os.environ.get("PGPASSWORD", ""),
        row_factory=dict_row,
    )


def init_db():
    schema_path = os.path.join(BASE_DIR, "schema.sql")
    with open(schema_path, "r", encoding="utf-8") as f:
        schema_sql = f.read()
    with get_conn() as conn:
        conn.execute(schema_sql)
        conn.execute("ALTER TABLE members ADD COLUMN IF NOT EXISTS language TEXT NOT NULL DEFAULT 'ta'")
        conn.execute("ALTER TABLE members ADD COLUMN IF NOT EXISTS house_no TEXT NOT NULL DEFAULT ''")
        conn.execute("ALTER TABLE members ADD COLUMN IF NOT EXISTS padhavi TEXT NOT NULL DEFAULT ''")
        conn.execute("ALTER TABLE members ADD COLUMN IF NOT EXISTS padhavi_area TEXT NOT NULL DEFAULT ''")
        conn.execute("ALTER TABLE members DROP COLUMN IF EXISTS taluk")
        conn.execute("ALTER TABLE members DROP COLUMN IF EXISTS locality")
        conn.execute("ALTER TABLE members DROP COLUMN IF EXISTS constituency")
        conn.commit()


def row_to_member(row, include_photo=True):
    created_at = row["created_at"]
    created_str = created_at.isoformat() if hasattr(created_at, "isoformat") else str(created_at or "")
    photo_val = (row.get("photo") or "") if include_photo else ""
    has_photo = bool(row.get("has_photo")) if "has_photo" in row else bool(row.get("photo"))
    return {
        "id": row["id"],
        "language": row.get("language") or "ta",
        "district": row["district"],
        "districtCode": row["district_code"],
        "houseNo": row.get("house_no") or "",
        "address": row["address"],
        "pincode": row["pincode"],
        "padhavi": row.get("padhavi") or "",
        "padhaviArea": row.get("padhavi_area") or "",
        "fullName": row["full_name"],
        "guardianName": row["guardian_name"],
        "dob": row["dob"],
        "gender": row["gender"],
        "bloodGroup": row["blood_group"],
        "aadhaar": (lambda v: f"XXXX-XXXX-{v[-4:]}" if len(v) >= 4 else "")("".join(c for c in str(row["aadhaar"] or "") if c.isdigit())),
        "mobile": row["mobile"],
        "whatsapp": row["whatsapp"] or row["mobile"],
        "email": row["email"] or "",
        "wing": row["wing"],
        "bloodDonor": bool(row["blood_donor"]),
        "photo": photo_val,
        "hasPhoto": has_photo,
        "createdAt": created_str,
    }


class PortalHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def send_json(self, status, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, X-Admin-Token, Authorization")
        self.end_headers()

    def _is_authorized(self):
        token = (self.headers.get("X-Admin-Token") or "").strip()
        if not token:
            auth = (self.headers.get("Authorization") or "").strip()
            if auth.lower().startswith("bearer "):
                token = auth[7:].strip()
        return bool(token) and token == ADMIN_API_TOKEN

    def do_GET(self):
        path, table = get_table_for_path(self.path)
        prefix = "/api/members/"
        if path.startswith(prefix) and path[len(prefix):].strip():
            if not self._is_authorized():
                self.send_json(401, {"error": "Unauthorized: Admin token required"})
                return
            member_id = unquote(path[len(prefix):]).strip()
            with get_conn() as conn:
                row = conn.execute(
                    f"SELECT * FROM {table} WHERE id = %s",
                    (member_id,),
                ).fetchone()
            if not row:
                self.send_json(404, {"error": "Member not found"})
                return
            self.send_json(200, row_to_member(row, include_photo=True))
            return
        if path == "/api/members":
            if not self._is_authorized():
                self.send_json(401, {"error": "Unauthorized: Admin token required"})
                return
            with get_conn() as conn:
                rows = conn.execute(
                    f"""
                    SELECT
                        id, language, district, district_code, house_no, address, pincode,
                        padhavi, padhavi_area, full_name, guardian_name, dob, gender, blood_group,
                        aadhaar, mobile, whatsapp, email, wing, blood_donor, created_at,
                        (photo IS NOT NULL AND photo <> '') AS has_photo
                    FROM {table}
                    ORDER BY created_at DESC
                    """
                ).fetchall()
            self.send_json(200, [row_to_member(r, include_photo=False) for r in rows])
            return
        super().do_GET()

    def do_POST(self):
        path, table = get_table_for_path(self.path)
        if path != "/api/members":
            self.send_json(404, {"error": "Not found"})
            return

        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length).decode("utf-8") if length > 0 else "{}"
        data = json.loads(raw)

        qs = parse_qs(urlparse(self.path).query)
        action = (qs.get("action", [""])[0] or "").lower()
        if action == "login":
            u = str(data.get("username") or "").strip().lower()
            p = str(data.get("password") or "")
            if u == ADMIN_USER.lower() and p == ADMIN_PASS:
                self.send_json(200, {"ok": True, "token": ADMIN_API_TOKEN})
            else:
                self.send_json(401, {"error": "Invalid username or password."})
            return

        district_code = (data.get("districtCode") or "XXX").upper()
        with get_conn() as conn:
            count = conn.execute(
                f"SELECT COUNT(*) AS cnt FROM {table} WHERE district_code = %s",
                (district_code,),
            ).fetchone()["cnt"]
            seq = count + 1
            member_id = f"DNI-{district_code}-2026-{seq:04d}"
            while conn.execute(
                f"SELECT 1 FROM {table} WHERE id = %s", (member_id,)
            ).fetchone():
                seq += 1
                member_id = f"DNI-{district_code}-2026-{seq:04d}"

            data["id"] = member_id
            conn.execute(
                f"""
                INSERT INTO {table} (
                    id, language, district, district_code, house_no, address, pincode,
                    padhavi, padhavi_area, full_name, guardian_name, dob, gender, blood_group,
                    aadhaar, mobile, whatsapp, email, wing, blood_donor, photo, created_at
                ) VALUES (
                    %s, %s, %s, %s, %s, %s, %s,
                    %s, %s, %s, %s, %s, %s, %s,
                    %s, %s, %s, %s, %s, %s, %s, NOW()
                )
                """,
                (
                    member_id,
                    data.get("language", "ta"),
                    data.get("district", ""),
                    district_code,
                    data.get("houseNo", ""),
                    data.get("address", ""),
                    data.get("pincode", ""),
                    data.get("padhavi", ""),
                    data.get("padhaviArea", ""),
                    data.get("fullName", ""),
                    data.get("guardianName", ""),
                    data.get("dob", ""),
                    data.get("gender", ""),
                    data.get("bloodGroup", ""),
                    data.get("aadhaar", ""),
                    data.get("mobile", ""),
                    data.get("whatsapp", ""),
                    data.get("email", ""),
                    data.get("wing", ""),
                    bool(data.get("bloodDonor")),
                    data.get("photo", ""),
                ),
            )
            conn.commit()

        self.send_json(201, {"ok": True, "member": data})

    def do_PUT(self):
        path, table = get_table_for_path(self.path)
        prefix = "/api/members/"
        if not path.startswith(prefix):
            self.send_json(404, {"error": "Not found"})
            return
        if not self._is_authorized():
            self.send_json(401, {"error": "Unauthorized: Admin token required"})
            return

        member_id = unquote(path[len(prefix):]).strip()
        if not member_id:
            self.send_json(400, {"error": "Missing member ID"})
            return

        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length).decode("utf-8") if length > 0 else "{}"
        data = json.loads(raw)

        new_aadhaar = str(data.get("aadhaar") or "").strip()
        update_aadhaar = bool(new_aadhaar) and not new_aadhaar.upper().startswith("XXXX")

        set_clauses = [
            "language = %s",
            "district = %s",
            "district_code = %s",
            "house_no = %s",
            "address = %s",
            "pincode = %s",
            "padhavi = %s",
            "padhavi_area = %s",
            "full_name = %s",
            "guardian_name = %s",
            "dob = %s",
            "gender = %s",
            "blood_group = %s",
            "mobile = %s",
            "whatsapp = %s",
            "email = %s",
            "wing = %s",
            "blood_donor = %s",
        ]
        params = [
            data.get("language", "ta"),
            data.get("district", ""),
            (data.get("districtCode") or "XXX").upper(),
            data.get("houseNo", ""),
            data.get("address", ""),
            data.get("pincode", ""),
            data.get("padhavi", ""),
            data.get("padhaviArea", ""),
            data.get("fullName", ""),
            data.get("guardianName", ""),
            data.get("dob", ""),
            data.get("gender", ""),
            data.get("bloodGroup", ""),
            data.get("mobile", ""),
            data.get("whatsapp", ""),
            data.get("email", ""),
            data.get("wing", ""),
            bool(data.get("bloodDonor", False)),
        ]

        if update_aadhaar:
            set_clauses.append("aadhaar = %s")
            params.append(new_aadhaar)

        if "photo" in data and data["photo"] is not None:
            set_clauses.append("photo = %s")
            params.append(data["photo"])

        params.append(member_id)
        with get_conn() as conn:
            row = conn.execute(
                f"UPDATE {table} SET {', '.join(set_clauses)} WHERE id = %s RETURNING *",
                tuple(params),
            ).fetchone()
            conn.commit()

        if not row:
            self.send_json(404, {"error": "Member not found"})
            return
        self.send_json(200, {"ok": True, "member": row_to_member(row)})

    def do_DELETE(self):
        path, table = get_table_for_path(self.path)
        prefix = "/api/members/"
        if not path.startswith(prefix):
            self.send_json(404, {"error": "Not found"})
            return
        if not self._is_authorized():
            self.send_json(401, {"error": "Unauthorized: Admin token required"})
            return

        member_id = unquote(path[len(prefix):]).strip()
        with get_conn() as conn:
            deleted_row = conn.execute(
                f"DELETE FROM {table} WHERE id = %s RETURNING district_code",
                (member_id,),
            ).fetchone()
            if deleted_row and deleted_row.get("district_code"):
                dist_code = str(deleted_row["district_code"]).upper()
                conn.execute(
                    f"""
                    WITH ranked AS (
                        SELECT
                            id,
                            'TMP-' || UPPER(district_code) || '-2026-' ||
                            LPAD(ROW_NUMBER() OVER (ORDER BY created_at ASC, id ASC)::text, 4, '0') AS tmp_id
                        FROM {table}
                        WHERE UPPER(district_code) = %s
                    )
                    UPDATE {table} m
                    SET id = r.tmp_id
                    FROM ranked r
                    WHERE m.id = r.id
                    """,
                    (dist_code,),
                )
                conn.execute(
                    f"""
                    UPDATE {table}
                    SET id = REPLACE(id, 'TMP-', 'DNI-')
                    WHERE UPPER(district_code) = %s AND id LIKE 'TMP-%%'
                    """,
                    (dist_code,),
                )
            conn.commit()
        self.send_json(200, {"ok": True, "deleted": member_id})


if __name__ == "__main__":
    init_db()
    server = ThreadingHTTPServer(("0.0.0.0", PORT), PortalHandler)
    print(f"DNI Portal + PostgreSQL server running at http://localhost:{PORT}")
    server.serve_forever()
