# 6. GoDaddy deployment and release checklist

## Package contents

The deployment ZIP includes `index.html`, `.htaccess`, public files, hashed assets, and deployment instructions. It excludes server source, database credentials, dependency directories, and private development settings.

## Before upload

- Keep a backup of the current hosting files.
- Confirm the target domain and `public_html` directory.
- Confirm HTTPS and Apache rewrite support.
- Review release limitations and content approval.
- Decide whether inquiries will use a real API or explicitly rely on the visible recovery path.
- Do not overwrite unrelated files or hosting configuration without review.

## Build for a separately hosted API

The following is a template. Replace the example API origin with the real approved origin:

```bash
PORT=18401 BASE_PATH=/ NODE_ENV=production \
VITE_API_BASE_URL=https://api.example.com \
  pnpm --filter @workspace/rks-global run build
```

`PORT` and `BASE_PATH` are required by the current Vite configuration, even during a shell build. `VITE_API_BASE_URL` is baked into the frontend; changing server settings later does not update an already built ZIP.

If the website's origin reverse-proxies `/api` to the Node API, omit `VITE_API_BASE_URL`. The supplied default static ZIP has no separately approved API origin; storage must not be assumed to work on GoDaddy.

## Upload

1. Open GoDaddy cPanel -> File Manager -> target `public_html`.
2. Back up the current website.
3. Upload the refreshed deployment ZIP.
4. Extract directly into `public_html`, not an extra nested folder.
5. Verify `index.html`, `.htaccess`, and `assets/` are at the expected level.
6. Confirm hidden files were extracted.
7. Open the domain in a private browser window.

## Post-upload smoke test

- Root changes to `/about`.
- Directly open and refresh `/about`, `/home`, `/services`, `/industries`, `/case-studies`, `/contact`, `/privacy-policy`, and `/terms`.
- Home and Products navigation work on mobile and desktop.
- All requested external project links have the expected destinations.
- Contact details and WhatsApp draft are correct.
- A failed API request shows an explicit error and recovery link.
- If storage is required, run the real insert/read-back gate from the database reference.
- Check image loading and the browser console.

## Recovery

If the deployed site breaks, stop uploading and restore the approved hosting backup. Do not delete database records as part of a frontend rollback. Production publishing and validation are separate from workspace UAT.
