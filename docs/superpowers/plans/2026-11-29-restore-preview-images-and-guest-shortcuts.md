# Restore workspace preview images and guest account shortcuts

## Goal
Restore the missing sample bookmark images in LinkVault 2 and make account entry points visible to visitors who choose to continue as guests.

## Implementation
- Restore the React and Tailwind preview PNGs from the original Link-Vault repository at the exact paths already referenced by the sample bookmark data.
- Add a small session helper backed by `sessionStorage`; set guest mode from the Continue as a guest action and clear it when the visitor chooses Log in or Sign up.
- Render two compact account links directly below the sidebar brand row only while guest mode is active.
- Add focused Node tests and update the README.

## Verification
- Run the guest-session unit tests, including storage-unavailable cases.
- Confirm the restored asset files are committed at the expected public paths.
- Confirm Vercel's production build completes and the workspace route remains available.
