# Project architecture

## Application entry and routing

- `src/main.jsx` mounts the React application.
- `src/app/routes.js` is the single source of truth for route paths.
- `src/app/router.jsx` maps the five authentication pages, workspace, logout redirect, and not-found page.
- The root route redirects to Register. The retained workspace is available at `/app`.

## Authentication UI

- `src/components/auth/AuthScreen.jsx` is the shared centered authentication screen.
- `src/pages/auth/` contains independent route modules for Login, Register, Forgot Password, OTP Verification, and Reset Password.
- `src/pages/auth/AuthPages.css` implements the centered 448px desktop composition, 382px form content, field/button sizing, social buttons, OTP layout, and responsive behavior.
- Formik manages form values and OTP digits. The UI is a preview only: there is no authentication provider, email delivery, or real password reset. No Yup schema is applied to the authentication forms.

## Workspace features

Feature code stays together under `src/features/`:

- `links/` owns bookmark and collection dialogs, cards, state, and validation.
- `settings/` owns theme and layout preferences.

The workspace sidebar follows the Figma hierarchy: brand row, Smart Views, Collections, then settings. The UI retains search, sorting, grid/list display, theme switching, bookmark actions, collection management, and modal workflows.

## Shared code and state

- `src/components/` contains shared interface components.
- `src/lib/` contains the Axios client and text-formatting helper.
- `src/styles/design-tokens.css` is the source of truth for colors, sizing, spacing, typography, radii, and shadows.
- Zustand persists bookmark, collection, and appearance state to the current browser's localStorage.

The bookmark preview action calls Microlink through Axios to read public page metadata. No bookmark API or server-side database is connected.

## Styling and deployment

Tailwind CSS v4 is loaded through the Vite plugin. Workspace and authentication styles use component CSS backed by the shared design tokens.

`vercel.json` rewrites nested client-side routes to the SPA entry point so each route can be opened or refreshed directly on Vercel.
