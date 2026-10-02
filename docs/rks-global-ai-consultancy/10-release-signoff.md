# 10. Release notes, limitations, and owner sign-off

## Release changes

- About is the default landing page.
- Home remains directly available.
- Products navigation and legacy product links are preserved.
- Requested AI OS and Enterprise AI entries were added; Backbone retained.
- Navigation, leadership, statistics, product headers, and Work result labels were adjusted for mobile.
- `/terms` now selects the correct legal document; tab selection updates the URL.
- Form labels, field length limits, autocomplete, and status announcements were improved.
- Mobile zoom is enabled.
- Unknown routes show a visitor-facing recovery link.

## Outstanding limitations

1. **Database capture — release gate:** real MySQL insertion/read-back is not certified. API storage failures must not be called successful.
2. **Static GoDaddy deployment:** requires a separately reachable Node API for saved inquiries.
3. **Private project destinations:** Replit project access depends on owner permissions.
4. **Production verification:** publishing, DNS, HTTPS, hosting behavior, and real production lead capture are not established by development UAT.
5. **Business/legal claims:** owner approval is required; UAT does not verify historic customer outcomes or legal compliance.
6. **Performance:** production builds pass with bundle-size/sourcemap warnings; no load-test or Core Web Vitals certification is claimed.
7. **Browser coverage:** browser/device combinations not explicitly listed in the UAT report are not tested.

## Owner acceptance form — not signed

Project subject: RKS Global AI Consultancy

Website legal entity: RKS Global AI Consulting Pvt. Ltd.

- [ ] I reviewed the final UAT report and outstanding limitations.
- [ ] I approved company information and all published business claims.
- [ ] I approved legal/privacy wording and effective dates.
- [ ] I confirmed external product destinations and access.
- [ ] I approved the target hosting environment and backup.
- [ ] I understand that database-backed inquiry storage remains blocked until real insert/read-back verification.
- [ ] If using fallback contact only, I accept that limitation and have verified the WhatsApp/email channels.
- [ ] I completed the production smoke test after upload.

Owner name: ____________________

Decision (accept / accept with conditions / reject): ____________________

Conditions: ____________________

Signature and date: ____________________

Agent preparation of this form is not a signature, business approval, or production release authorization.
