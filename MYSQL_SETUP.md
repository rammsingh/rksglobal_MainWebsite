# RKS Global MySQL Setup

## Database schema

The website stores contact submissions in the `inquiries` table. The portable
schema is available at:

`lib/db/migrations/0001_create_inquiries.sql`

To apply the schema through Drizzle:

```bash
pnpm --filter @workspace/db run push
```

The command requires a server-side `MYSQL_URL` secret:

```text
mysql://USER:PASSWORD@HOST:3306/DATABASE
```

Add any SSL query parameters required by the MySQL provider. Never expose this
value in browser code or commit it to the repository.

## API

The public website sends inquiries to:

```text
POST /api/inquiries
```

Only inquiry creation is public. The project intentionally does not expose an
unauthenticated endpoint for listing stored inquiries.

## GoDaddy hosting

The static files in `public_html` cannot connect directly to MySQL. The API
server must run on a Node-capable service with `MYSQL_URL` configured.

When the API is hosted on a different origin, build the website with its public
origin:

```bash
VITE_API_BASE_URL=https://api.example.com \
  pnpm --filter @workspace/rks-global run build
```

Then upload the contents of `artifacts/rks-global/dist/public` to GoDaddy. Leave
`VITE_API_BASE_URL` unset only when `/api` is reverse-proxied on the same domain.