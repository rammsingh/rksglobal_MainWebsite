# 11. Maintenance and change control

## Editing content

Edit the corresponding source page or shared catalog, not generated minified JavaScript. Keep descriptions supported by actual product information. Do not convert owner-private projects into Live entries without verifying a public app.

## Safe change process

1. State the change and acceptance criteria.
2. Review the affected source and existing decisions.
3. Make the smallest coherent change.
4. Run the affected type/build check.
5. Verify the user-visible outcome; use browser tests when interaction behavior cannot be settled by source, requests, or screenshots.
6. Update source documentation when the release behavior changes.
7. Regenerate the production archive and documentation pack.
8. Back up hosting before upload.
9. Run the post-upload smoke test.

## API or form changes

Update client and server contracts together. Verify required/optional fields, whitespace, maximum lengths, safe errors, duplicate-submission protection, and recovery. Confirm real persistence rather than only a success toast.

## Route changes

Keep old public links working where feasible. Confirm direct-open, refresh, hash navigation, Back/Forward, and mobile menu closure. GoDaddy requires Apache single-page-app rewriting.

## Release artifacts

Keep a human-readable release report, the frontend ZIP, the documentation ZIP, and checksums. Checksum validation proves file integrity, not production functionality or trust in business content.

## Ownership boundaries

The website has no content admin console. Code changes require development access. Database read access and production schema changes require appropriate owner authorization. Project editor renaming does not automatically rename domains, legal entities, or product URLs.
