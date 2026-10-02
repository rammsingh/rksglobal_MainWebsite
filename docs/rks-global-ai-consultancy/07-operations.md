# 7. Operations and troubleshooting

## Routine checks

- After each release: run the post-upload smoke test.
- Regularly: confirm telephone, email, WhatsApp, office information, and product destinations.
- If API capture is enabled: verify real lead storage and agree an operational monitoring schedule.
- Before substantial edits: preserve an approved backup and review the change scope.

## Troubleshooting

| Symptom | Likely check | Action |
| --- | --- | --- |
| Direct `/about` or `/terms` returns hosting 404 | Apache rewrite / hidden file | Confirm `.htaccess` is at the document root and rewrite support is enabled |
| Blank page or missing CSS | Wrong extraction folder or base path | Check `index.html`, asset URLs, and browser console |
| Website runs but inquiry is not saved | API origin / server / database | Do not call it successful; use visible recovery and investigate server-side configuration |
| API health is OK but insert fails | Database not covered by health check | Verify the real database connection and schema |
| GoDaddy request returns HTML instead of JSON | `/api` fell through to static hosting | Configure a real API origin or reverse proxy and rebuild |
| Old content appears | Browser/CDN cache or old upload | Confirm current asset hashes; hard refresh after the correct upload |
| Replit project link cannot open | Project visibility/invitation | Ask the project owner to grant access or provide an approved public destination |

## Log handling

Use sanitized status/error types. Do not copy database connection strings, credentials, request bodies, or private inquiry content into reports. The inquiry route logs only the error type for insert failures.

## Backup and recovery

Keep versioned source backups, the approved frontend archive, and a hosting backup before release. Database backups are separate and must be handled by the authorized owner/DB administrator. No backup exists merely because this document recommends one.

If restoring the Replit project, use approved checkpoints. If restoring GoDaddy, use the hosting backup. Verify navigation and assets after restoration.

## Incident response

1. Record the symptom and affected environment without secrets.
2. Stop the risky action.
3. Confirm whether this is frontend, API, or database.
4. Restore an approved frontend backup if needed.
5. Retest the affected flow.
6. Keep inquiry recovery available and communicate any storage outage honestly.
