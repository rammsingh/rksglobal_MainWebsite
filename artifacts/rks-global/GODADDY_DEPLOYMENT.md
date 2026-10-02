# GoDaddy Deployment

1. Open GoDaddy **cPanel** and launch **File Manager**.
2. Open the domain's `public_html` directory.
3. Upload `RKS-Global-AI-Consultancy-GoDaddy.zip`.
4. Extract the ZIP directly inside `public_html`.
5. Confirm that `index.html`, `.htaccess`, and the `assets` folder are directly inside `public_html` (not inside an extra folder).
6. Visit the domain in a private/incognito browser window.

The included `.htaccess` file keeps React routes such as `/about`, `/contact`, `/legal`, and `/case-studies` working when visitors open them directly or refresh the page.

## MySQL inquiry storage

GoDaddy `public_html` serves only the static frontend and must never receive
database credentials. Deploy the API server on a Node-capable host, configure
its `MYSQL_HOST`, `MYSQL_USER`, `MYSQL_PASSWORD`, and `MYSQL_DATABASE` secrets,
and build this website with:

```bash
PORT=18401 BASE_PATH=/ NODE_ENV=production \
VITE_API_BASE_URL=https://api.example.com \
  pnpm --filter @workspace/rks-global run build
```

Replace `https://api.example.com` with the public origin of the deployed API.
If the same domain reverse-proxies `/api` to the API server, leave
`VITE_API_BASE_URL` unset. The default static package has no separately configured
API origin: database-backed saving requires a reachable API and independently
verified MySQL storage. On failure, the website offers a WhatsApp recovery link.