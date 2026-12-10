import json
import mimetypes
import os
import sys
from urllib.parse import parse_qs, unquote

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if ROOT_DIR not in sys.path:
    sys.path.insert(0, ROOT_DIR)

from server import STATE_TABLES, get_conn, init_db, row_to_member

_db_ready = False

BLOCKED_EXTENSIONS = {".py", ".sql", ".xlsx", ".pdf", ".db", ".env", ".toml", ".json", ".txt"}


def ensure_db():
    global _db_ready
    if not _db_ready:
        init_db()
        _db_ready = True


def json_response(start_response, status_code, payload):
    status_map = {
        200: "200 OK",
        201: "201 Created",
        400: "400 Bad Request",
        404: "404 Not Found",
        405: "405 Method Not Allowed",
        500: "500 Internal Server Error",
    }
    body = json.dumps(payload).encode("utf-8")
    headers = [
        ("Content-Type", "application/json; charset=utf-8"),
        ("Content-Length", str(len(body))),
        ("Access-Control-Allow-Origin", "*"),
        ("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS"),
        ("Access-Control-Allow-Headers", "Content-Type"),
    ]
    start_response(status_map.get(status_code, "500 Internal Server Error"), headers)
    return [body]


def serve_static(start_response, path):
    rel = path.lstrip("/") or "index.html"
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

    start_response(
        "200 OK",
        [
            ("Content-Type", ctype),
            ("Content-Length", str(len(data))),
        ],
    )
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

    try:
        ensure_db()
    except Exception as exc:
        return json_response(start_response, 500, {"error": f"Database init failed: {exc}"})

    try:
        if method == "GET":
            with get_conn() as conn:
                rows = conn.execute(
                    f"SELECT * FROM {table} ORDER BY created_at DESC"
                ).fetchall()
            return json_response(start_response, 200, [row_to_member(r) for r in rows])

        if method == "POST":
            length = int(environ.get("CONTENT_LENGTH") or "0")
            raw = environ["wsgi.input"].read(length).decode("utf-8") if length > 0 else "{}"
            data = json.loads(raw)

            district_code = (data.get("districtCode") or "XXX").upper()
            with get_conn() as conn:
                count = conn.execute(f"SELECT COUNT(*) AS cnt FROM {table}").fetchone()["cnt"]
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
                        bool(data.get("bloodDonor", False)),
                        data.get("photo", ""),
                    ),
                )
                conn.commit()
            return json_response(start_response, 201, {"ok": True, "member": data})

        if method == "DELETE":
            prefix = "/api/members/"
            member_id = unquote(path[len(prefix):]).strip() if path.startswith(prefix) else ""
            if not member_id:
                return json_response(start_response, 400, {"error": "Missing member ID"})
            with get_conn() as conn:
                conn.execute(f"DELETE FROM {table} WHERE id = %s", (member_id,))
                conn.commit()
            return json_response(start_response, 200, {"ok": True, "deleted": member_id})

        return json_response(start_response, 405, {"error": "Method not allowed"})
    except Exception as exc:
        return json_response(start_response, 500, {"error": str(exc)})
