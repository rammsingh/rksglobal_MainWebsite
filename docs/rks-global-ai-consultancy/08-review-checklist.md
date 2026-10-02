# 8. Security, privacy, accessibility, and content review

## Scope disclaimer

This is a practical release checklist and source-level review, not a security penetration test, legal opinion, accessibility certification, or performance audit.

## Existing safeguards

- Database secrets remain server-side.
- API input has required-field and length validation.
- Request parser limit is 32 KB.
- There is no public inquiry-list endpoint.
- Storage failures produce a safe visible recovery message.
- External product links use a new tab and noreferrer.
- Form labels are connected to controls; result messages are announced through status/alert roles.
- Mobile zoom is no longer restricted by the viewport setting.

## Controls to review before production lead capture

- Restrict API CORS to approved origins if cross-origin access is not intentionally broad.
- Evaluate rate limiting, bot/spam prevention, and abuse monitoring; these are not certified in this release.
- Apply HTTPS end-to-end and least-privilege database permissions.
- Agree who can read inquiries, how access is audited, and how long data is retained.
- Confirm privacy notices explain that WhatsApp drafts contain the entered details and are sent through a third-party service only when the visitor chooses to send.
- Review cookies, fonts, analytics, and actual third-party behavior against the displayed policy.
- Verify secrets never appear in compiled assets, documentation, or logs.

## Accessibility review

Browser UAT covers basic keyboard interaction, label association, zoom metadata, image descriptions, and mobile overflow where reported. A full screen-reader, contrast, reduced-motion, and assistive-technology review remains separate. Do not describe the site as WCAG-certified.

## Content and legal approval

The owner should verify:

- Legal company name, incorporation information, address, phone, email, and office hours.
- Case-study customers, outcomes, performance percentages, and permission to publish.
- Founder/director qualifications and imagery.
- Product descriptions, link visibility, and Live versus Project status.
- Statements such as SOC-ready practices, compliance, privacy, or data residency.
- The legal documents' effective date, which currently predates the stated company incorporation date.

No unverified client result should be presented as proven by UAT. Website presence is not evidence that a claim is accurate. Existing legal copy is retained for owner/legal review rather than replaced with an invented legal certification.
