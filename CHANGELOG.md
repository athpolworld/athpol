# ATHPOL QR VAULT — Changelog

## v1.4.0
- Fix tap-focus point mapping to the W3C normalized 0..1 coordinate system.
- Add region-based contrast autofocus for Android browsers exposing manual focus distance: sample lens positions, measure Laplacian sharpness in the tapped QR region, and select the sharpest setting.
- Fall back progressively to supported points-of-interest, single-shot autofocus, and continuous autofocus.
- Keep QR detection running while focus is adjusted; restore continuous autofocus after the short focus hold when available.


## v1.3.0
- Rebuild live scanning as a continuous fast path: native QR detection first, then a lightweight multi-pass jsQR fallback.
- Prioritize the tapped/detected region with adaptive ROI crops and upscaling for small QR codes.
- Use fast normal-polarity decoding by default and reserve inversion/adaptive-contrast recovery for periodic fallback passes.
- Improve tap-to-focus by sending sensor-pixel points of interest with single-shot autofocus when the camera exposes the capability, then returning to continuous autofocus.
- Switch camera capture target to 1080p/30fps to reduce decode latency while preserving detail for small QR codes.


## v1.2.0
- Add Smart Focus Controller with Auto Focus, Focus Lock, and refocus action.
- Add tap-to-refocus feedback reticle over the live camera preview.
- Detect and expose supported camera focus distance and optical/digital zoom ranges.
- Add guarded manual focus and zoom controls that adapt to device capabilities.
- Keep fallback behavior for browsers that do not expose focus-point or manual-focus APIs.

# ATHPOL QR VAULT — Changelog

## v1.1.1
- Make camera scanning and image upload mutually exclusive, with a clear return-to-choice action.
- Stop the camera stream when switching to image upload and return to the home choices after scan completion or cancellation.
- Improve small QR detection with multi-pass center crops, high-quality upscaling, adaptive contrast, and higher camera resolution.
- Apply continuous autofocus when supported and a modest camera zoom when available.

# ATHPOL QR VAULT — Changelog

## v1.1.0
- Removed all on-screen camera tuning controls (camera stop/switch, flash, zoom, and exposure); scanning uses the rear camera and automatic continuous focus/exposure where supported.
- Simplified the camera flow to automatic QR detection; after a successful save or duplicate detection, the camera stream stops and the interface returns to the home view.
- Added clear success feedback for saved and already-existing QR codes to prevent repeat scanning.


## v1.0.9
- Added in-app password change in ATHPOL Account settings.
- Requires the current password, validates the new password and confirmation, then updates the password through Supabase Auth without sending a recovery email link.
- Re-authenticates the same account before updating and refreshes the session after success.


## v1.0.8
- Fixed a fatal JavaScript syntax error that prevented the main application script from initializing, restoring login, password recovery, and app interactions.
- Parsed all inline JavaScript blocks successfully before publishing.
- Added the GitHub Pages origin to the protected delete-account Edge Function CORS allowlist.
- Removed unnecessary TRUNCATE, REFERENCES, and TRIGGER privileges from authenticated users on the QR records table while preserving row-level CRUD access.

## v1.0.7
- Fixed the invisible scan-feedback layer intercepting taps; restored reliable interaction on the login and app screens.
- Added an explicit password-recovery screen: the email field is hidden after opening the verified recovery link, so users can set a new password directly in the platform.
- Corrected redirect URL path normalization for both GitHub Pages subpaths and root-hosted deployments.
- Updated the visible footer version to match the application version.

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
