# RKS Global AI Consultancy — Deployment with MySQL

## Package layout

```text
website/                         Static website files for public_html
database/01-create-inquiries.sql  MySQL inquiry table creation script
database/02-verify-schema.sql     Read-only schema verification queries
README.md                        These deployment instructions
SHA256SUMS.txt                    Packaged-file integrity checksums
```

**Upload only the contents of `website/` to `public_html`.**

Keep the `database/` directory and database configuration outside the public web
directory. This ZIP contains no passwords, connection strings, or real inquiry
records.

## 1. Prepare the database

Back up your database before importing SQL. In the hosting control panel, create
or choose the intended MySQL database and assign an appropriate database user.
Use the exact database/user names supplied by your host; shared hosting may
prefix those names.

This package deliberately does not issue `CREATE DATABASE`, `DROP`, `DELETE`,
or destructive table-alteration commands.

## 2. Import the table-creation script

### phpMyAdmin

1. Open phpMyAdmin from your hosting control panel.
2. Select the intended existing database in the left sidebar.
3. Open **Import**.
4. Upload `database/01-create-inquiries.sql` and run the import.
5. Confirm the `inquiries` table appears.

### MySQL command line

Use these placeholders only after substituting your actual host, user, and
database name locally. `-p` prompts securely for the password; do not put it in
the command or share it in chat.

```bash
mysql -h YOUR_MYSQL_HOST -u YOUR_MYSQL_USER -p YOUR_DATABASE \
  < database/01-create-inquiries.sql
```

The script uses `CREATE TABLE IF NOT EXISTS` and does not delete existing
records. If the table already exists, this script does **not** repair or upgrade
its columns: compare its schema and request a reviewed migration if necessary.

## 3. Verify the schema

Select the same database and run `database/02-verify-schema.sql` in phpMyAdmin's
SQL tab, or import it through the MySQL command line. These queries inspect
schema only; they do not read inquiry contents or change records.

Check:

- The selected database is the intended database.
- `inquiries` exists with 13 columns.
- `id` is an auto-incrementing primary key.
- Required fields and optional nullable fields match the creation script.
- Email and creation-time indexes exist.
- The table uses InnoDB and utf8mb4.

Do not treat a command's exit code or `CREATE TABLE IF NOT EXISTS` message as
proof that an already-existing table has the correct structure.

## 4. Configure the Node API separately

The website is a static React frontend. Adding a SQL script does not create a
PHP endpoint, start the Node API, or enable the browser to connect to MySQL.

Deploy the existing API server to a Node-capable host and configure these values
in its secure server settings:

```text
MYSQL_HOST
MYSQL_USER
MYSQL_PASSWORD
MYSQL_DATABASE
MYSQL_PORT     (optional; default 3306)
```

`MYSQL_URL` is also supported as an alternative server-side connection setting.
Never put database credentials into website JavaScript, public_html, or any
`VITE_` variable.

Ensure the API host can reach the database and that the database user has the
necessary permissions. The static hosting account alone does not establish
remote database connectivity.

## 5. Configure the website's API destination

The packaged frontend has no separately approved external API origin. Its
default request destination is `/api/inquiries` on the website origin.

Choose one supported arrangement:

- Reverse-proxy `/api` on the website origin to the running API server; or
- Rebuild the website using the actual approved public API origin:

```bash
PORT=18401 BASE_PATH=/ NODE_ENV=production \
VITE_API_BASE_URL=https://api.example.com \
  pnpm --filter @workspace/rks-global run build
```

`https://api.example.com` is an example, not a configured server. After changing
the API origin, recreate this package from the project:

```bash
python scripts/build_mysql_deployment.py
```

The API origin is baked into the frontend build; importing SQL or changing
server variables later does not update an already-built frontend.

## 6. Upload the website

1. Back up the existing `public_html` website.
2. Extract this ZIP locally or in a private hosting folder.
3. Upload the **contents** of `website/` into `public_html`.
4. Ensure `index.html`, `.htaccess`, and `assets/` are directly in `public_html`,
   not inside an extra `website/` folder.
5. Do not upload `database/` to the public website directory.
6. Confirm Apache rewrite support and HTTPS.

Root visitors should open About. Direct navigation and refresh should work on
`/about`, `/home`, `/services`, `/industries`, `/case-studies`, `/contact`,
`/privacy-policy`, and `/terms`.

## 7. Verify actual inquiry storage

1. Confirm the API process is reachable. `/api/healthz` is process health only.
2. Submit one clearly marked synthetic inquiry from the uploaded website.
3. Verify `POST /api/inquiries` returns 201 with `success: true` and an inquiry ID.
4. Through an authorized database workflow, read back that exact synthetic
   record ID and compare the entered fields.
5. Confirm that only one record was inserted and that timestamps are populated.
6. Review the WhatsApp draft; sending a WhatsApp message is a separate action.

If storage returns 503 or the website receives HTML instead of JSON, inquiry
saving is not working. The website will show an explicit error and WhatsApp
recovery. Do not report database saving as successful until insert and read-back
are verified.

## Current readiness

The static website and SQL packaging are verified. The previously tested
database connection returned 503; this ZIP does not resolve or certify that
connection. No database was created, migrated, or modified while preparing it.
Production upload and successful MySQL storage still require verification.
