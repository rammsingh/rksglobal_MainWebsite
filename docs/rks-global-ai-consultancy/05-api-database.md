# 5. Inquiry API and database reference

## Endpoints

`GET /api/healthz` returns process-level status such as `{"status":"ok"}`. It does not probe or certify MySQL.

`POST /api/inquiries` creates an inquiry. Content type is `application/json`. No public inquiry-list endpoint is exposed.

## Input contract

| Field | Required | Maximum length | Meaning |
| --- | --- | --- | --- |
| name | Yes | 120 | Full name; trimmed and non-empty |
| email | Yes | 254 | Valid email format |
| message | Yes | 5000 | Inquiry message; trimmed and non-empty |
| company | No | 160 | Organization |
| mobile | No | 40 | Contact number as text |
| country | No | 100 | Country |
| service | No | 120 | Service interest |
| budget | No | 120 | Budget description |

The frontend sends blank optional fields as omitted values. The server converts absent optional storage fields to null. Server-owned source, status, ID, and timestamps are not accepted as client-owned record metadata.

## Synthetic request example

```json
{
  "name": "UAT Test",
  "email": "uat@example.com",
  "message": "Synthetic acceptance inquiry; please disregard.",
  "company": "UAT Demo"
}
```

## Responses

- `201`: `{"success":true,"inquiryId":123}` after a successful insert.
- `400`: validation error with a safe error message and per-field errors.
- `503`: storage unavailable, with instructions to use WhatsApp or email.
- A non-JSON/unexpected response is treated as an error by the frontend, not as a saved inquiry.

## Database schema

The `inquiries` table contains ID, name, company, email, mobile, country, service, budget, message, source, status, and created/updated timestamps. The SQL migration defines an auto-incrementing ID, indexes on email and creation time, InnoDB, and utf8mb4.

## Server-only configuration

Names only; actual values must remain in secure server configuration:

- `MYSQL_HOST`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_DATABASE`
- `MYSQL_PORT` is optional; default 3306.
- `MYSQL_URL` is an alternative connection configuration.
- `SESSION_SECRET`, where used by server functionality, must never be shipped in the static archive.

The frontend API-origin variable is not a database credential. Never use a `VITE_` variable for database secrets.

## Storage acceptance gate

Storage is not currently certified. To close the gate:

1. Configure the intended server's database connection through its secure settings.
2. Confirm network access and least-privilege database permissions.
3. Apply the reviewed schema to the intended database with owner authorization.
4. Inspect database state directly; do not accept only a schema tool's exit code as proof.
5. Submit a synthetic inquiry from the actual website/API combination.
6. Verify a 201 response and independently read back that same record ID.
7. Confirm fields, null handling, timestamps, and single-insert behavior.
8. Remove or mark test data according to the owner's retention policy.

Production record access and schema changes require separate authorization. No database credentials or private records are included in this pack.
