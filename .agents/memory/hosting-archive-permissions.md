---
name: Hosting archive permissions
description: Archive permissions can make cPanel static deployments return 403.
---

Verify extracted-file permissions when delivering hosting ZIPs: regular public website files need 0644, and directories normally need 0755. Python ZipFile.writestr with a string filename defaults to restrictive 0600 metadata.

**Why:** A delivered ZIP extracted through cPanel left index.html and assets at 0600, while Apache returned 403 even for direct static-file requests.

**How to apply:** Explicitly set Unix file-mode metadata when packaging bytes, and validate archive permissions alongside checksums. Do not use 0777 as a workaround. Keep SQL and credentials outside the public document root.