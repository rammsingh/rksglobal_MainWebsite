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

- `artifacts/rks-global/src/pages/Home.tsx` — page assembly (all sections in order)
- `artifacts/rks-global/src/components/sections/` — one file per section
- `artifacts/rks-global/src/index.css` — global theme, CSS utilities (`.grid-bg`, `.mono-label`, `.cyan-glow`, `.cyan-glow-text`, `.agent-active`)
- `artifacts/rks-global/src/assets/` — images (team photos, hero-bg, digital-transformation)

## Sections (in order)

1. Navbar — logo, nav links, phone, CTA
2. Hero — headline, badge, trust bar
3. Stats — 9+ service domains, client-first, CIN, 24/7 support
4. VisionMission — vision & mission cards
5. Services — 9-card grid (AI, Agentic AI, Data Migration, Data Engineering, Data Analytics, Reporting & BI, Software Services & Products, Training & Development, IT Consulting & Advisory)
6. Transformation — digital transformation section with image
7. About — company info, Greater Noida West address, team photos
8. Values — 6 core values
9. Team — Ramakant Singh (CMD), Kanchan Kumari (Director)
10. Contact — info panel + contact form with service selector
11. Footer — links, social, CIN, copyright

## Theme — "Autonomous Terminal Theme"

- Background: `hsl(225 42% 6%)` deep charcoal
- Primary: `hsl(183 100% 50%)` electric cyan
- Accent: `hsl(166 100% 50%)` neon mint
- Font: JetBrains Mono (mono labels), system sans-serif (body)
- CSS utilities: `.grid-bg`, `.mono-label`, `.cyan-glow`, `.cyan-glow-text`, `.agent-active`

## Company Info

- Full name: RKS Global AI Consulting Pvt. Ltd.
- CIN: U62013UP2025PTC233974
- Incorporated: September 2025
- HQ: Shop No. 124, 5th Floor, Plot No. C1-A, Sector 16B, Greater Noida West (Noida Extension), UP – 201009, India
- Phone: +91 9990868394
- Email: contact@rksglobal.co.in
- Website: rksglobal.co.in

## Architecture decisions

- Static single-page React app (no backend needed for this site)
- All sections are scroll-anchor linked (`id="services"`, `id="about"`, etc.)
- `RKSBrandLogo` component defined in `Navbar.tsx` and re-exported for use in `Footer.tsx`
- Real team photos served from `@assets/` alias pointing to `src/assets/`
- No API server required — the api-server artifact can remain stopped

## User preferences

- No emojis in UI copy
- Terminal/monospaced aesthetic for data labels and tags
- Centered hero layout with pulsing status indicators
- Electric cyan primary, neon mint accent throughout

## Gotchas

- The `api-server` workflow failing (EADDRINUSE) is expected and does not affect the website
- `border-border` is the correct Tailwind token for the theme border color — do not use `border-white/5` or `border-white/10` directly
