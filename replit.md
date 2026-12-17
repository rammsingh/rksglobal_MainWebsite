# RKS Global AI Consulting

Professional company website for **RKS Global AI Consulting Pvt. Ltd.** — an India-based AI, Data Engineering, and Software consulting firm.

## Run & Operate

- `pnpm --filter @workspace/rks-global run dev` — run the website (via workflow: `artifacts/rks-global: web`)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS
- Animations: framer-motion
- Icons: lucide-react
- UI primitives: shadcn/ui
- Routing: wouter

## Where things live

- `artifacts/rks-global/src/pages/` — page components (Home, AboutPage, ServicesPage, IndustriesPage, CaseStudiesPage, ContactPage)
- `artifacts/rks-global/src/components/sections/` — reusable section components
- `artifacts/rks-global/src/index.css` — global theme, CSS utilities (`.grid-bg`, `.mono-label`, `.cyan-glow`, `.cyan-glow-text`, `.agent-active`)
- `artifacts/rks-global/src/assets/` — images (team photos, hero-bg)
- `attached_assets/` — source images referenced via `@assets` Vite alias

## Pages (multi-page app via wouter)

1. `/` — Redirects to `/about`, the default landing page. The original homepage is available at `/home`; Products links to `/home#products`.
2. `/about` — About: Company story, office image, differentiators, team photos, Vision/Mission, Values, Team bios
3. `/services` — Services: 9-domain service grid with full detail
4. `/industries` — Industries: 6 verticals (BFSI, Healthcare, Retail, Manufacturing, Education, Government)
5. `/case-studies` — Work: Case studies with filter tabs by service/market
6. `/contact` — Contact: Direct contact info + inquiry form

## Navbar order

Home → About → Services → Industries → Work → Products → Contact

## Theme — Medium-Dark Professional Navy

- Background: `hsl(215 35% 16%)` medium-dark navy (not pure black)
- Foreground: `hsl(210 20% 92%)` near-white
- Primary: `hsl(211 90% 50%)` professional blue
- Accent: `hsl(211 85% 58%)` bright blue
- Font: JetBrains Mono (mono labels), system sans-serif (body)
- CSS utilities: `.grid-bg`, `.mono-label`, `.cyan-glow`, `.cyan-glow-text`, `.agent-active`
- Footer uses explicit dark navy background: `hsl(215 50% 10%)`

## Logo

- `RKSBrandLogo` component in `Navbar.tsx` — brain+globe icon (`@assets/image_1780200720411.png`) + "RKS / GLOBAL AI" text
- Accepts `inverted` prop (boolean) — use `<RKSBrandLogo inverted />` in Footer for white logo on dark background
- Re-exported from `Navbar.tsx` and imported in `Footer.tsx`

## Company Info

- Full name: RKS Global AI Consulting Pvt. Ltd.
- CIN: U62013UP2025PTC233974
- Incorporated: September 2025
- HQ: Office No. 124, 5th Floor, Gaur World Smart Street, Near Gaur Murti Chowk, Greater Noida West, Uttar Pradesh – 201009, India
- Phone: +91 9990868394 (footer and contact page only — not in navbar)
- Email: contact@rksglobal.co.in
- Website: rksglobal.co.in

## Architecture decisions

- Multi-page React app using wouter — each page is a full component in `src/pages/`
- All sections use scroll-anchor IDs where applicable
- `RKSBrandLogo` defined and exported from `Navbar.tsx`, imported in `Footer.tsx`
- Real team photos served from `@assets/` alias pointing to `attached_assets/`
- Office building image is pre-cropped (`office_building_cropped.png`) to remove browser chrome and listing text
- Informational pages are static. Inquiry storage requires the API server and a verified PostgreSQL connection; on failure the UI offers WhatsApp recovery.

## User preferences

- No emojis in UI copy
- Terminal/monospaced aesthetic for data labels and tags
- Light professional blue theme (not dark/terminal)
- Electric blue primary throughout
- Phone number in footer and contact page only (not navbar)

## Gotchas

- `/api/healthz` confirms process health only; `/api/readyz` checks PostgreSQL connectivity (`SELECT 1`). Never report an inquiry as saved without a successful insert.
- `border-border` is the correct Tailwind token for the theme border color
- Footer needs explicit dark background style (not `bg-background` which is now white)
- `RKSBrandLogo` needs `inverted` prop in Footer context for visibility on dark background
- Office building image (`@assets/office_building_cropped.png`) is a pre-cropped version of the original screenshot
