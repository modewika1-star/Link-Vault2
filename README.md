# Link-Vault2

A separate LinkVault project copy focused on the complete Authentication UI flow, built on the original Week 1 foundation.

## Authentication screens
- Login
- Register
- Forgot Password
- OTP Verification
- Reset Password

All five pages share a reusable `AuthLayout` and reusable form components. React Router handles navigation, and Formik manages form state across every form.

## Scope of this stage
- UI and routing only
- No API integration or backend connection
- No real sign-in, registration, OTP delivery, or password changes
- No Yup validation schemas
- Form submissions log their values to the browser console
- OTP and recovery navigation are UI flow previews only

## Stack
React 19, Vite 8, JavaScript, Tailwind CSS 4, React Router, Formik, React Icons, Zustand, and Oxlint.

## Getting started
```bash
npm ci
npm run dev
```

## Quality checks
```bash
npm run lint
npm run build
npm test
```

## Design tokens
All authentication colors, spacing, border radii, and font sizing use the shared tokens in `src/styles/design-tokens.css`.

## Existing project foundation
The original LinkVault workspace pages, link and collection features, settings, shared utilities, assets, and tests are retained as the Week 1 foundation. The root route opens Login first; the existing workspace remains available at `/app`.

---

Made with ❤️ by [7ijazi](https://7ijazi.vercel.app/)
