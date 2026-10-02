"""Package the existing website build and canonical MySQL schema; never connect to a database."""

import hashlib
import json
import time
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "artifacts/rks-global/dist/public"
DOCS = ROOT / "docs/mysql-deployment"
SCHEMA = ROOT / "lib/db/migrations/0001_create_inquiries.sql"
OUTPUT = ROOT / "RKS-Global-AI-Consultancy-Deployment-With-MySQL.zip"


def main():
    if not (PUBLIC / "index.html").is_file() or not (PUBLIC / ".htaccess").is_file():
        raise SystemExit("Build the website first; index.html and .htaccess are required.")

    files = {
        "README.md": (DOCS / "README.md").read_bytes(),
        "database/01-create-inquiries.sql": SCHEMA.read_bytes(),
        "database/02-verify-schema.sql": (DOCS / "verify-schema.sql").read_bytes(),
    }
    for path in sorted(PUBLIC.rglob("*")):
        if path.is_file():
            files["website/" + path.relative_to(PUBLIC).as_posix()] = path.read_bytes()

    checksums = "".join(
        f"{hashlib.sha256(data).hexdigest()}  {name}\n"
        for name, data in sorted(files.items())
    )
    files["SHA256SUMS.txt"] = checksums.encode()

    with ZipFile(OUTPUT, "w", ZIP_DEFLATED) as archive:
        for name, data in files.items():
            entry = ZipInfo(name, time.localtime()[:6])
            entry.create_system = 3
            # writestr's default 0600 prevents Apache from reading cPanel uploads.
            entry.external_attr = 0o100644 << 16
            entry.compress_type = ZIP_DEFLATED
            archive.writestr(entry, data)

    with ZipFile(OUTPUT) as archive:
        assert archive.testzip() is None, "Archive corruption detected."
        assert all((entry.external_attr >> 16) & 0o777 == 0o644
                   for entry in archive.infolist()), "All packaged files must be mode 0644."
        assert archive.read("database/01-create-inquiries.sql") == SCHEMA.read_bytes()
        assert not any(name.startswith("website/database/") for name in archive.namelist())
        assert {"website/index.html", "website/.htaccess", "database/01-create-inquiries.sql",
                "database/02-verify-schema.sql", "README.md", "SHA256SUMS.txt"} <= set(archive.namelist())
        for line in archive.read("SHA256SUMS.txt").decode().splitlines():
            expected, name = line.split("  ", 1)
            assert hashlib.sha256(archive.read(name)).hexdigest() == expected, name

    print(json.dumps({
        "file": OUTPUT.name,
        "bytes": OUTPUT.stat().st_size,
        "files": len(files),
        "sha256": hashlib.sha256(OUTPUT.read_bytes()).hexdigest(),
        "sql": "Canonical existing MySQL table-creation script; not executed.",
        "readiness": "Website/SQL package verified; real API/MySQL saving remains unverified.",
    }, indent=2))


if __name__ == "__main__":
    main()