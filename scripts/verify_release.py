"""Non-mutating HTTP and source checks for the website release."""

import json
import os
import re
from datetime import datetime
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "docs/rks-global-ai-consultancy/evidence"
ROUTES = ["/", "/home", "/about", "/services", "/industries", "/case-studies",
          "/digital-vault", "/contact", "/legal", "/privacy-policy", "/terms"]


def request(url, payload=None):
    req = Request(url, data=payload, headers={"Content-Type": "application/json"} if payload else {})
    try:
        with urlopen(req, timeout=20) as response:
            return response.status, response.read(100000).decode(errors="replace")
    except HTTPError as error:
        return error.code, error.read(10000).decode(errors="replace")
    except (URLError, TimeoutError):
        return 0, ""


def main():
    domain = os.environ.get("REPLIT_DEV_DOMAIN")
    if not domain:
        raise SystemExit("REPLIT_DEV_DOMAIN is required for development HTTP checks.")
    base = "https://" + domain
    checks = []
    for route in ROUTES:
        status, body = request(base + route)
        checks.append({"id": "HTTP-" + route, "status": "PASS" if status == 200 and 'id="root"' in body else "FAIL",
                       "observation": f"HTTP {status}; SPA document check. Browser routing is checked separately."})
    status, body = request(base + "/api/healthz")
    checks.append({"id": "API-HEALTH", "status": "PASS" if status == 200 and json.loads(body).get("status") == "ok" else "FAIL",
                   "observation": f"HTTP {status}; process health only, not database health."})
    status, body = request(base + "/api/inquiries", b"{}")
    checks.append({"id": "API-VALIDATION", "status": "PASS" if status == 400 and "fields" in body else "FAIL",
                   "observation": f"HTTP {status} for empty synthetic input; no valid record submitted."})
    source = (ROOT / "artifacts/rks-global/src/pages/ContactPage.tsx").read_text()
    ids = re.findall(r'id="(inquiry-[a-z]+)"', source)
    labels = re.findall(r'htmlFor="(inquiry-[a-z]+)"', source)
    checks.append({"id": "FORM-LABELS", "status": "PASS" if len(labels) == 8 and set(labels) <= set(ids) else "FAIL",
                   "observation": "All eight form labels reference existing control IDs (source verification)."})
    viewport = (ROOT / "artifacts/rks-global/index.html").read_text()
    checks.append({"id": "ZOOM-METADATA", "status": "PASS" if "maximum-scale" not in viewport and "user-scalable=no" not in viewport else "FAIL",
                   "observation": "Source does not disable mobile zoom."})
    OUT.mkdir(parents=True, exist_ok=True)
    result = {"environment": "development", "generated_at": datetime.now(ZoneInfo("Asia/Kolkata")).isoformat(), "checks": checks}
    (OUT / "http-source-checks.json").write_text(json.dumps(result, indent=2))
    print(json.dumps(result, indent=2))
    if any(check["status"] == "FAIL" for check in checks):
        raise SystemExit(1)


if __name__ == "__main__":
    main()