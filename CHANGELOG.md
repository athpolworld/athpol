# ATHPOL QR VAULT — Changelog

## v1.0.6
- Lowered the app's password minimum to 8 characters for sign-up and password reset; existing shorter passwords can now be submitted at login if the provider accepts them.
- Use the currently opened app origin for signup confirmation, anonymous account linking, and password recovery redirects instead of always redirecting to the Vercel domain.
- Kept password recovery protected by Supabase email verification.

## v1.0.4
- Prioritized the browser's native QR detector for fast full-frame scanning.
- Fixed the asynchronous scan loop.
- Added a full-frame high-resolution jsQR fallback.
- Added adaptive grayscale threshold recovery for uneven lighting and glare-affected images.
- Increased the preferred camera capture resolution and scan cadence.

## v1.0.3
- Made QR Vault the repository root application and removed the retired chat app.
