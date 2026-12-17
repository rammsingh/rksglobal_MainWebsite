# RKS Global PostgreSQL Setup

## Database schema

The website stores contact submissions in the `inquiries` table. The canonical
PostgreSQL migration is available at:

`lib/db/migrations/0001_create_inquiries.sql`

To apply the schema through Drizzle:

```bash
pnpm --filter @workspace/db run push
```

Or apply the SQL file directly with `psql`:

```bash
psql "$DATABASE_URL" -f lib/db/migrations/0001_create_inquiries.sql
```

## Environment variables

The recommended configuration uses a standard PostgreSQL connection string:

```text
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE
```

Discrete connection variables are also supported:

```text
PGHOST
PGPORT     (optional; default 5432)
PGUSER
PGPASSWORD
PGDATABASE
PGSSLMODE  (optional; e.g. require, verify-full, disable)
```

Never expose these values in browser code or commit them to the repository.

## API

The public website sends inquiries to:

```text
POST /api/inquiries
```

Health & readiness endpoints:

```text
GET /api/healthz   (process health check)
GET /api/readyz    (PostgreSQL connectivity check via SELECT 1)
```

Only inquiry creation is public. The project intentionally does not expose an
unauthenticated endpoint for listing stored inquiries.

## Static Hosting + Node API

The static files in `artifacts/rks-global/dist/public` cannot connect directly to
PostgreSQL. The API server (`artifacts/api-server`) must run on a Node-capable
host with the PostgreSQL secrets configured.

When the API is hosted on a different origin, build the website with its public
origin:

```bash
VITE_API_BASE_URL=https://api.example.com \
  pnpm --filter @workspace/rks-global run build
```

Leave `VITE_API_BASE_URL` unset when `/api` is reverse-proxied on the same domain.
