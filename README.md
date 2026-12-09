# ATHPOL QR VAULT

The GitHub Pages site is the ATHPOL QR Vault application.

- Live app: https://athpolworld.github.io/athpol/
- Vercel production: https://athpol-qr-vault.vercel.app/
- Source: `index.html`
- Current release: `v1.14.0`
- Database: Supabase project `athpol-qr-vault`, table `public.athpol_qr_records`

## Profile Center
- Edit the account display name in Supabase Auth user metadata.
- Request email changes through the Supabase Auth confirmation flow.
- Change password with current-password verification.
- Delete the Auth account through the protected `delete-account` Edge Function. QR records are configured to cascade-delete with the Auth user.
- Security notification email delivery depends on Supabase Auth notification settings and a configured SMTP sender.

Every push to `main` triggers the GitHub Pages deployment workflow. The QR Vault is the sole public app in this repository.
