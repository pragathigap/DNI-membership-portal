import base64
import hashlib
import hmac
import json
import mimetypes
import os
from urllib.parse import parse_qs, unquote

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

STATE_TABLES = {
    "tamilnadu": "members",
    "mumbai": "mumbai_members",
    "kerala": "kerala_members",
    "andhra": "andhra_pradesh_members",
}

_db_ready = False
ADMIN_API_TOKEN = os.environ.get("ADMIN_API_TOKEN", "dni-admin-2026-secret").strip()
ADMIN_USER = os.environ.get("ADMIN_USER", "admin").strip()
ADMIN_PASS = os.environ.get("ADMIN_PASS", "dni2026").strip()
AADHAAR_KEY = os.environ.get("AADHAAR_ENCRYPTION_KEY", "dni-aadhaar-key-2026-change-me").encode("utf-8")

BLOCKED_EXTENSIONS = {".py", ".sql", ".xlsx", ".pdf", ".db", ".env", ".toml", ".json", ".txt"}


def encrypt_aadhaar(value):
    digits = "".join(ch for ch in str(value or "") if ch.isdigit())
    if not digits:
        return ""
    last4 = digits[-4:] if len(digits) >= 4 else digits
    nonce = os.urandom(16)
    keystream = hashlib.sha256(AADHAAR_KEY + nonce).digest()
    raw = digits.encode("utf-8")
    ct = bytes(b ^ keystream[i % len(keystream)] for i, b in enumerate(raw))
    mac = hmac.new(AADHAAR_KEY, nonce + ct, hashlib.sha256).hexdigest()[:16]
    return f"enc:v1:{last4}:{base64.urlsafe_b64encode(nonce).decode()}:{base64.urlsafe_b64encode(ct).decode()}:{mac}"


def mask_aadhaar(value):
    s = str(value or "")
    if s.startswith("enc:v1:"):
        parts = s.split(":")
        if len(parts) >= 3 and len(parts[2]) >= 4:
            return f"XXXX-XXXX-{parts[2][-4:]}"
        return ""
    digits = "".join(ch for ch in s if ch.isdigit())
    if len(digits) >= 4:
        return f"XXXX-XXXX-{digits[-4:]}"
    return ""


def is_authorized(environ):
    token = environ.get("HTTP_X_ADMIN_TOKEN", "").strip()
    if not token:
        auth = environ.get("HTTP_AUTHORIZATION", "").strip()
        if auth.lower().startswith("bearer "):
            token = auth[7:].strip()
    return bool(token) and token == ADMIN_API_TOKEN


def get_conn():
    import psycopg
    from psycopg.rows import dict_row

    database_url = (
        os.environ.get("DATABASE_URL")
        or os.environ.get("POSTGRES_URL")
        or os.environ.get("POSTGRES_URL_NON_POOLING")
        or ""
    ).strip()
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
    schema_path = os.path.join(ROOT_DIR, "schema.sql")
    with open(schema_path, "r", encoding="utf-8") as f:
        schema_sql = f.read()
    with get_conn() as conn:
        conn.execute(schema_sql)
        conn.commit()


def ensure_db():
    global _db_ready
    if not _db_ready:
        init_db()
        _db_ready = True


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
        "aadhaar": mask_aadhaar(row["aadhaar"]),
        "mobile": row["mobile"],
        "whatsapp": row["whatsapp"] or row["mobile"],
        "email": row["email"] or "",
        "wing": row["wing"],
        "bloodDonor": bool(row["blood_donor"]),
        "photo": photo_val,
        "hasPhoto": has_photo,
        "createdAt": created_str,
    }


def json_response(start_response, status_code, payload):
    status_map = {
        200: "200 OK",
        201: "201 Created",
        400: "400 Bad Request",
        401: "401 Unauthorized",
        404: "404 Not Found",
        405: "405 Method Not Allowed",
        500: "500 Internal Server Error",
    }
    body = json.dumps(payload).encode("utf-8")
    headers = [
        ("Content-Type", "application/json; charset=utf-8"),
        ("Content-Length", str(len(body))),
        ("Access-Control-Allow-Origin", "*"),
        ("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS"),
        ("Access-Control-Allow-Headers", "Content-Type, X-Admin-Token, Authorization"),
    ]
    start_response(status_map.get(status_code, "500 Internal Server Error"), headers)
    return [body]


def serve_static(start_response, path):
    rel = path.lstrip("/") or "index.html"
    if rel == "favicon.ico":
        rel = "dni-logo.jpg"
    if ".." in rel or rel.startswith(".") or rel.startswith("api/"):
        return json_response(start_response, 404, {"error": "Not found"})

    _, ext = os.path.splitext(rel.lower())
    if ext in BLOCKED_EXTENSIONS:
        return json_response(start_response, 404, {"error": "Not found"})

    full_path = os.path.abspath(os.path.join(ROOT_DIR, rel))
    if not full_path.startswith(ROOT_DIR) or not os.path.isfile(full_path):
        return json_response(start_response, 404, {"error": "Not found"})

    ctype, _ = mimetypes.guess_type(full_path)
    if not ctype:
        ctype = "application/octet-stream"
    if ctype.startswith("text/") or ctype in ("application/javascript", "application/json"):
        ctype = f"{ctype}; charset=utf-8"

    with open(full_path, "rb") as f:
        data = f.read()

    headers = [
        ("Content-Type", ctype),
        ("Content-Length", str(len(data))),
    ]
    if ext in (".html", ".js", ".css"):
        headers.append(("Cache-Control", "no-cache, must-revalidate"))

    start_response("200 OK", headers)
    return [data]


def app(environ, start_response):
    method = environ.get("REQUEST_METHOD", "GET").upper()
    path = environ.get("PATH_INFO", "/") or "/"

    if not path.startswith("/api/members"):
        return serve_static(start_response, path)

    if method == "OPTIONS":
        return json_response(start_response, 200, {"ok": True})

    qs = parse_qs(environ.get("QUERY_STRING", ""))
    state = (qs.get("state", ["tamilnadu"])[0] or "tamilnadu").lower()
    table = STATE_TABLES.get(state, "members")

    # Handle admin login before DB init so a DB config issue never masquerades as bad credentials
    action = (qs.get("action", [""])[0] or "").lower()
    if method == "POST" and action == "login":
        try:
            length = int(environ.get("CONTENT_LENGTH") or "0")
            raw = environ["wsgi.input"].read(length).decode("utf-8") if length > 0 else "{}"
            data = json.loads(raw)
        except Exception:
            return json_response(start_response, 400, {"error": "Invalid JSON body."})
        u = str(data.get("username") or "").strip().lower()
        p = str(data.get("password") or "").strip()
        if u == ADMIN_USER.lower() and p == ADMIN_PASS:
            return json_response(start_response, 200, {"ok": True, "token": ADMIN_API_TOKEN})
        return json_response(start_response, 401, {"error": "Invalid username or password."})

    try:
        ensure_db()
    except Exception as exc:
        return json_response(start_response, 500, {"error": f"Database init failed: {exc}"})

    try:
        if method == "GET":
            if not is_authorized(environ):
                return json_response(start_response, 401, {"error": "Unauthorized: Admin token required"})
            prefix = "/api/members/"
            if path.startswith(prefix) and path[len(prefix):].strip():
                member_id = unquote(path[len(prefix):]).strip()
                with get_conn() as conn:
                    row = conn.execute(
                        f"SELECT * FROM {table} WHERE id = %s",
                        (member_id,),
                    ).fetchone()
                if not row:
                    return json_response(start_response, 404, {"error": "Member not found"})
                return json_response(start_response, 200, row_to_member(row, include_photo=True))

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
            return json_response(start_response, 200, [row_to_member(r, include_photo=False) for r in rows])

        if method == "POST":
            length = int(environ.get("CONTENT_LENGTH") or "0")
            raw = environ["wsgi.input"].read(length).decode("utf-8") if length > 0 else "{}"
            data = json.loads(raw)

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
                        encrypt_aadhaar(data.get("aadhaar", "")),
                        data.get("mobile", ""),
                        data.get("whatsapp", ""),
                        data.get("email", ""),
                        data.get("wing", ""),
                        bool(data.get("bloodDonor", False)),
                        data.get("photo", ""),
                    ),
                )
                conn.commit()
            return json_response(start_response, 201, {"ok": True, "member": data})

        if method == "PUT":
            if not is_authorized(environ):
                return json_response(start_response, 401, {"error": "Unauthorized: Admin token required"})
            prefix = "/api/members/"
            member_id = unquote(path[len(prefix):]).strip() if path.startswith(prefix) else ""
            if not member_id:
                return json_response(start_response, 400, {"error": "Missing member ID"})

            length = int(environ.get("CONTENT_LENGTH") or "0")
            raw = environ["wsgi.input"].read(length).decode("utf-8") if length > 0 else "{}"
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
                params.append(encrypt_aadhaar(new_aadhaar))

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
                return json_response(start_response, 404, {"error": "Member not found"})
            return json_response(start_response, 200, {"ok": True, "member": row_to_member(row)})

        if method == "DELETE":
            if not is_authorized(environ):
                return json_response(start_response, 401, {"error": "Unauthorized: Admin token required"})
            prefix = "/api/members/"
            member_id = unquote(path[len(prefix):]).strip() if path.startswith(prefix) else ""
            if not member_id:
                return json_response(start_response, 400, {"error": "Missing member ID"})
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
            return json_response(start_response, 200, {"ok": True, "deleted": member_id})

        return json_response(start_response, 405, {"error": "Method not allowed"})
    except Exception as exc:
        return json_response(start_response, 500, {"error": str(exc)})
