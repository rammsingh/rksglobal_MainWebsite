# 2. Acceptance test report

## Execution context

Environment: development preview, unauthenticated public visitor.

Browser: Playwright Chromium. Browser session used UTC; this pack uses India Standard Time for generation timestamps.

The browser runner saved its detailed observations before it was stopped. No final aggregate automated verdict was returned, and the queued extra browser recheck was not completed. The matrix below records the saved observations; final source fixes are separately labeled as screenshot/source/build verification. This is not an automated all-clear certificate.

Viewports: desktop 1440 x 900; mobile 390 x 844; narrow mobile 320 x 568; tablet 768 x 1024.

Production GoDaddy hosting, DNS, real phone/email delivery, Safari, Firefox, physical devices, load testing, penetration testing, and assistive-technology certification were not tested.

## Verdict

**Conditional acceptance of the informational website. Real database-backed inquiry capture remains BLOCKED.**

The browser pass found no blocking navigation, product-link, filter, or responsive-overflow defect. Real inquiry failure was reproduced safely and the recovery path passed. The success redirect was exercised with a simulated response; no real persistence is claimed.

## Executed acceptance matrix

| ID | Test and expected result | Outcome | Observation / evidence |
| --- | --- | --- | --- |
| UAT-01 | Root opens About | PASS | `/` became `/about`; About heading rendered |
| UAT-02 | Direct-load and refresh all primary/ legal routes | PASS | Home, About, Services, Industries, Work, Contact, Legal, Privacy, Terms rendered after refresh |
| UAT-03 | Unknown route has not-found handling | PASS | 404 heading rendered on load and refresh; return link later added and source/build checked |
| UAT-04 | Home, logo, Back and Forward navigation | PASS | Correct route transitions observed in SPA |
| UAT-05 | Products from About and again on Home | PASS | `/home#products` reached product section under fixed header |
| UAT-06 | Legacy `/#products` remains usable | PASS | Canonicalized to `/home#products` and scrolled to products |
| UAT-07 | Sticky header remains at top | PASS | Header position checked after scrolling |
| UAT-08 | Mobile menu exposes all links and closes on selection | PASS | 390px menu and Work navigation tested |
| UAT-09 | Short-screen menu remains usable | PASS | 320px menu scrolled to lower entries/CTA; toggle closed it |
| UAT-10 | Responsive routes have no horizontal overflow | PASS | Width checks at 320, 390, 768; desktop 1440 header fit |
| UAT-11 | About leadership and footer remain present | PASS | Leadership and bottom/footer inspected |
| UAT-12 | Four products and three requested hrefs on Home/Work | PASS | Fitnex, Backbone, AI OS, Enterprise AI present; exact hrefs matched |
| UAT-13 | Work filters change results and reset | PASS | All -> AI -> USA -> All sequence matched |
| UAT-14 | Get Started reaches inquiry anchor | PASS | `/contact#inquiry` reached |
| UAT-15 | Required inputs and malformed email rejected | PASS | Browser native validation blocked incomplete/invalid submission |
| UAT-16 | Real storage submission returns explicit unavailable state | PASS (failure handling) | One synthetic real POST returned 503; no false saved claim; values retained |
| UAT-17 | Real inquiry is inserted and independently read back | BLOCKED | No successful database insert/read-back established |
| UAT-18 | Recovery link carries entered details to correct WhatsApp | PASS | `wa.me/918750793248` with encoded inquiry details |
| UAT-19 | Simulated API success leads toward WhatsApp | SIMULATED | Intercepted success response triggered WhatsApp navigation; transient on-site saved text was not independently captured |
| UAT-20 | Phone/email links have correct targets | PASS | `tel:9990868394`; `mailto:contact@rksglobal.co.in` |
| UAT-21 | Keyboard entry focus and image descriptions | PASS (basic checks) | Visible native logo focus; scanned images had nonempty alt text |
| UAT-22 | Runtime browser errors on route pass | PASS | No page errors; development informational messages only |
| UAT-23 | API process health and invalid-body validation | PASS (HTTP checks) | Health returned 200; empty inquiry returned 400; no valid record created by these checks |
| UAT-24 | Correct Terms route after fix | PASS (screenshot/source) | Mobile `/terms` screenshot shows active Terms and correct document |
| UAT-25 | All form labels connected and zoom restriction removed | PASS (source checks) | Eight matching control IDs; viewport no longer disables zoom |
| UAT-26 | Whole-workspace types, frontend/API production builds | PASS | Whole workspace types and both builds passed; latest frontend fix batch typecheck/build also passed |
| UAT-27 | GoDaddy upload and production smoke test | NOT TESTED | No publishing/upload/DNS action taken |

## Clarifications

- UAT-16 passing means failure handling is correct. It does not change UAT-17 to a pass.
- UAT-19 used `{success:true,inquiryId:999999}` supplied by the test browser, not the database. The external WhatsApp landing opened on an attempt and a later intentionally blocked navigation produced ERR_FAILED. No Open App/Continue/Send action or actual email was sent.
- Contact FAQs are static text, not accordion controls.
- Legal-route rendering was checked in the original pass; the Terms-selection defect discovered in source review was corrected and separately confirmed with the saved mobile screenshot.
- Basic focus and alt checks are not a full accessibility audit.

## Defects corrected during finalization

1. Terms route initially selected the Privacy document. Fixed with URL-derived document selection and route-based buttons.
2. Contact labels were not explicitly associated with controls. Added matching IDs and label associations.
3. Mobile zoom was restricted. Removed maximum-scale metadata.
4. Inquiry anchor could lack header offset and the narrow form had excessive padding. Added scroll margin and responsive padding.
5. Not-found copy was developer-facing. Replaced it with visitor-facing recovery text and a return link.
6. Field length limits now align with server limits for text fields.

A transient duplicate JSX role attribute was caught by the typecheck during edits, removed, and the final typecheck/build passed. This was a development edit issue, not an unresolved release defect.

## Evidence files

- `evidence/browser-uat-report.md`: sanitized browser tester observations and session screenshot references.
- `evidence/http-source-checks.json`: reproducible route, API validation, label, and zoom checks.
- `evidence/terms-mobile.jpg`: final mobile Terms screenshot.
- `acceptance-test-matrix.csv`: portable acceptance matrix.

Session-only browser screenshot identifiers in the tester report are references, not guaranteed downloadable image files. Only images physically included in this pack should be treated as archived evidence.

## Required closure

Configure and verify the intended API/MySQL environment, complete one real successful inquiry and read-back, then run the production smoke test after owner-approved upload. Owner acceptance remains unsigned.
