# 4. Architecture and developer handover

## Runtime components

- Frontend: React, TypeScript, Vite, Tailwind CSS, Wouter, Framer Motion, and shared UI components.
- API: Node.js, Express, Pino logging, runtime request validation, and Drizzle/MySQL.
- Repository: pnpm workspace with separate website, API, shared libraries, and an existing design sandbox.
- Documentation tooling: Python with Markdown, python-docx, and ReportLab.

## Request flow

Browser -> static frontend -> POST `/api/inquiries` -> Express validation -> MySQL insert -> JSON result -> visible success/error state -> WhatsApp draft.

When `VITE_API_BASE_URL` is set at frontend build time, inquiry requests use that public API origin. Otherwise requests use `/api/inquiries` on the current origin.

## Frontend source map

- `artifacts/rks-global/src/App.tsx`: routes and About redirect.
- `src/components/layout/Layout.tsx`: shared layout and route/hash scrolling.
- `src/components/sections/Navbar.tsx`: desktop and mobile navigation.
- `src/pages/`: Home, About, Services, Industries, Work, Contact, Legal, and not-found views.
- `src/lib/additional-products.ts`: shared additional product catalog.
- `src/lib/contact.ts`: WhatsApp draft construction.
- `src/lib/inquiries.ts`: inquiry request and response handling.
- `public/.htaccess`: Apache single-page-app fallback.
- `index.html`: shared document metadata and viewport.

Paths under `src` above are relative to `artifacts/rks-global`.

## Backend source map

- `artifacts/api-server/src/routes/inquiries.ts`: public inquiry creation.
- `artifacts/api-server/src/routes/health.ts`: process health endpoint.
- `artifacts/api-server/src/app.ts`: parsers, CORS, logging, and API mount.
- `lib/db/src/schema/index.ts`: MySQL schema and input validation.
- `lib/db/migrations/0001_create_inquiries.sql`: portable table definition.

## Development commands

```bash
pnpm run typecheck
PORT=18401 BASE_PATH=/ pnpm --filter @workspace/rks-global run dev
pnpm --filter @workspace/api-server run build
```

Use the existing managed workflows rather than starting duplicate servers. Their configured service environment supplies the correct ports and frontend base path.

## Build checks

```bash
PORT=18401 BASE_PATH=/ NODE_ENV=production \
  pnpm --filter @workspace/rks-global run build
pnpm --filter @workspace/api-server run build
```

The frontend output is `artifacts/rks-global/dist/public`. API output is `artifacts/api-server/dist`. Non-blocking bundle-size and sourcemap warnings are documented; passing builds do not constitute performance certification.

## Dependency boundary

Runtime packages left external by the API bundle must also be direct dependencies of the API artifact. Shared workspace dependencies alone do not guarantee that the deployed bundle can resolve them.
