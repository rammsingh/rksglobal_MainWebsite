# GoDaddy Deployment

1. Open GoDaddy **cPanel** and launch **File Manager**.
2. Open the domain's `public_html` directory.
3. Upload `rks-global-godaddy-deployment.zip`.
4. Extract the ZIP directly inside `public_html`.
5. Confirm that `index.html`, `.htaccess`, and the `assets` folder are directly inside `public_html` (not inside an extra folder).
6. Visit the domain in a private/incognito browser window.

The included `.htaccess` file keeps React routes such as `/about`, `/contact`, `/legal`, and `/case-studies` working when visitors open them directly or refresh the page.