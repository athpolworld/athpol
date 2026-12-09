# ATHPOL QR VAULT — Changelog

## v1.14.0
- Replace ad-hoc QR detail dialog handling with a unified modal lifecycle that restores page scrolling, clears stale overlays, and supports Escape/backdrop dismissal.
- Add a dedicated, responsive QR record dialog layer with centered layout, sticky header, readable QR preview, bounded payload area, and mobile single-column layout.
- Prevent asynchronous QR record fetch/render operations from reopening a dialog after it has been dismissed.
- Reuse the shared modal cleanup when returning from camera/upload scanning and when switching to Profile Center.
- Retain the protected Supabase account-deletion function v5 deployed separately; no destructive account action was executed during QA.
- Validate both inline JavaScript blocks for syntax before publishing.

## v1.11.0
- Rename the top-level account entry to Profile and clarify the Profile Center hierarchy.
- Show the member display name in the application header after login and after profile updates.
- Change password using Supabase Auth's current-password verification option instead of replacing the active session with a password sign-in.
- Sync the verified production delete-account Edge Function source, including GitHub Pages and Vercel CORS origins.
- Confirm the QR records foreign key uses ON DELETE CASCADE so QR Cloud records are removed with the Auth account.
- Recheck desktop two-column and mobile single-column Account Center layout, plus JavaScript syntax.

# ATHPOL QR VAULT — Changelog

## v1.10.0
- Rebuild the Account Center as a responsive desktop-first panel with balanced two-column layout and a single-column mobile layout.
- Add profile display-name editing via Supabase Auth user metadata.
- Add email-change flow using Supabase Auth confirmation redirect to the production ATHPOL URL.
- Retain password reauthentication and secure account deletion, with clearer status messages and safer confirmation UI.
- Add clear account security-notification and SMTP configuration guidance.

# ATHPOL QR VAULT — Changelog

## v1.9.0
- Use the canonical ATHPOL Production URL for all signup, resend-confirmation, anonymous-account email linking, and password-reset redirects so local development never sends users to localhost.
- Add a branded, responsive ATHPOL signup confirmation email template using Supabase's secure ConfirmationURL variable.
- Document the required hosted Supabase Site URL and redirect allow-list settings, plus the SMTP requirement for changing the sender display name.

# ATHPOL QR VAULT — Changelog

## v1.6.0
- Remove the legacy Smart Focus panel and all manual focus/zoom sliders; camera controls are gesture-based only.
- Start the rear camera at a balanced 1080p/30fps target and request continuous autofocus/exposure when supported.
- On a single tap, send a normalized point-of-interest to browsers/cameras that expose the capability; use single-shot autofocus then restore continuous autofocus when available.
- Remove the five-position manual contrast-focus sweep so tapping never blocks scanning with a slow lens search.
- Throttle pinch-zoom updates to animation frames and prefer hardware camera zoom, with preview scaling as fallback.
- Keep native QR detection as the fast path and pace the jsQR fallback to avoid redundant heavy frame processing.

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

