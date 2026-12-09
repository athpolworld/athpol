# ATHPOL Auth Email Configuration

Target Supabase project: `athpol-qr-vault` (`osiiitkwaziwufztgpxl`).

## Confirmation email
- Subject: `ยืนยันอีเมลเพื่อเปิดใช้งาน ATHPOL`
- HTML template: `supabase/templates/confirmation.html`
- Required link variable: `{{ .ConfirmationURL }}`
- Do not replace the confirmation URL with a hard-coded localhost URL.

## Hosted Supabase dashboard settings still required
The hosted Auth settings are not editable through the connected Supabase tools in this workspace. Apply these settings in the Supabase Dashboard for project `osiiitkwaziwufztgpxl`:

1. Authentication → URL Configuration
2. Set Site URL to `https://athpol-qr-vault.vercel.app/`
3. Add Redirect URLs:
   - `https://athpol-qr-vault.vercel.app/**`
   - `https://athpolworld.github.io/athpol/**`
4. Save.

The app now always passes `https://athpol-qr-vault.vercel.app` as the auth email redirect target, including when signup is tested from localhost.

## Sender display name
The sender display name is controlled by the Auth mailer/SMTP configuration, not by the HTML template. To display `ATHPOL Platform` as the From name, configure a verified custom SMTP sender and set the SMTP sender name to `ATHPOL Platform`. The current built-in Supabase sender (`Supabase Auth <noreply@mail.app.supabase.io>`) cannot be renamed by changing the template alone.

Do not add SMTP credentials or provider API keys to this repository. Configure them only in the Supabase Dashboard's SMTP settings / secret fields.
