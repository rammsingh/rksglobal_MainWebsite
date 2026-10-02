# RKS Global public-site final UAT

- Preview: existing root (`/`); desktop 1440×900, mobile 390×844 and 320×568, tablet 768×1024. Browser: Playwright Chromium, UTC; unauthenticated.
- Code/config changes: none.

1. **PASS — routes/refresh/404.** `/` redirected to `/about` and About heading rendered. Direct load + refresh worked for `/home`, `/about`, `/services`, `/industries`, `/case-studies`, `/contact`, `/legal`, `/privacy-policy`, `/terms`; legal routes showed “Legal Documents”. Unknown route showed “404 Page Not Found” on load and refresh. No page errors observed; only Vite/React DevTools informational logs.
2. **PASS — nav, anchors, history, sticky header.** Home from About reached `/home`; Products reached `/home#products`, scrolled into products with fixed header; repeating on Home worked. Legacy `/#products` canonicalized to `/home#products` with product section in view. Logo from Contact returned to `/about`. Back/Forward across Home/About changed the route (Playwright navigation calls returned null while the SPA state changed). Navbar stayed at top after scrolling.
3. **PASS — responsive/overflow/focus.** Route width checks at 320, 390, and 768 found no positive horizontal overflow; desktop 1440 header fit. At 390 mobile menu exposed Home/About/Services/Industries/Work/Products/Contact/Get Started, and selecting Work closed it. At 320 all menu entries existed; scrolling the menu exposed lower links/CTAs and the toggle closed it. Footer and About leadership were present; all scanned images had nonempty alt text. Tab focus visibly reached the logo (`:focus-visible`, native outline). Contact FAQs are static question/answer text, with no accordion interaction controls. At narrow widths the menu itself scrolls; window `scrollY` remained 0 during one menu scroll attempt.
4. **PASS — products/work filters.** Four products appeared on Home and Work (Fitnex, AI Backbone, AI OS, Enterprise AI). Exact required links present: `https://replit.com/@ramakant1352/RKS-Global-AI-OS`, `https://rksenterpriseai.replit.app/`, `https://replit.com/@ramakant1352/RKS-Global-AI-Backbone`. All → AI → USA → All filter sequence changed case-study set as expected and reset. No owner-private projects were opened.
5. **PASS — contact validations + expected real endpoint failure.** Get Started reached `/contact#inquiry`. Empty required name/email/message were blocked; malformed email was rejected natively. One real POST only was made with synthetic UAT data; endpoint returned HTTP 503 and UI showed “We could not save your inquiry right now. Please use WhatsApp or email instead.” Fields remained populated; no saved/success claim appeared. “Continue on WhatsApp” targeted `wa.me/918750793248` with inquiry details encoded. Direct links: `tel:9990868394`, `mailto:contact@rksglobal.co.in`; WhatsApp target uses `wa.me/918750793248`.
6. **BLOCKED / SIMULATED — mocked success path.** A separate intercepted POST returned `{success:true,inquiryId:999999}`. The app immediately navigated to the WhatsApp destination, so no persistent on-site success state/ID could be verified. The WhatsApp web landing loaded on the first attempt and a later blocked navigation produced `ERR_FAILED`; no Open App/Continue/Send action was taken, no message/email was sent, and no database persistence is claimed. This was simulated only.

## Evidence
- Root/About landing: screenshot `a973gi`; not-found: `tb5fn9`.
- Work filters/product cards: `b0ehey`; product section/anchor: `8udwyx`.
- Contact empty validation: `sfzqmf`; retained-form 503 state in DOM snapshot and alert; screenshot `nhio21` shows form (alert below viewport).
- Mobile menu: `9w8lm2`; 320px menu: `jgvb64`; keyboard focus: `dvewn5`.
- Footer/bottom at tablet: `u7o9nu`.

No raw backend/DB error, credentials, or secrets were included. No server/database logs or security scan were run.
