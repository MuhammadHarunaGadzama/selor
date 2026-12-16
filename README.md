# SELOR

SELOR is a mobile-first storefront. The planned architecture uses Netlify for the frontend and Cloudflare Workers, D1 and R2 for backend services.

## Files

- `index.html`, `styles.css`, `app.js`: public landing page and account-entry UI.
- `cloudflare/worker.js`: safe API starter with a health endpoint.
- `cloudflare/wrangler.jsonc`: Worker configuration and existing D1 binding.
- `cloudflare/schema.sql`: initial database schema.
- `netlify.toml`: Netlify static publishing and baseline security headers.

## Current setup

The Cloudflare D1 database `selor-db` already exists. Its ID is configured in `cloudflare/wrangler.jsonc`.

## Next setup steps

1. Upload these files into the root of the GitHub repository.
2. Connect the repository to the existing Netlify project.
3. Apply `cloudflare/schema.sql` to the existing D1 database.
4. Enable R2 and create the `selor-product-images` bucket before deploying this Worker configuration.
5. Set the exact Netlify origin in `ALLOWED_ORIGINS`.
6. Deploy the Worker from the `cloudflare` directory using Wrangler.
7. Configure verified email authentication and secure session issuance before enabling catalogue or admin routes.

## Important security status

The account form is intentionally disabled. No credentials are collected or stored. The Worker only exposes a health endpoint; customer and admin API routes return `501` until authentication and authorization are properly implemented.

Do not add Paystack secret keys, session secrets, passwords or bank account data to this repository.

The intended server-side admin allowlist is:
- `markcourage74@gmail.com`
- `muhammadhg2048@gmail.com`

The allowlist must only grant admin privileges after verified sign-in, never based on an email typed into a form.
