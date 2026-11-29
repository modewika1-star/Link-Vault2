# Link-Vault2

A dedicated authentication UI implementation built on the Link-Vault Week 1 foundation.

## Scope

This stage contains the five responsive authentication screens:
- Login
- Register
- Forgot Password
- OTP Verification
- Reset Password

The forms use Formik for form state only. Submissions log their values to the browser console. There is no API integration, real authentication, OTP delivery, or Yup validation.

## Stack

- React 19 + Vite 8
- JavaScript (ES Modules)
- Tailwind CSS 4
- React Router
- Formik
- React Icons
- Oxlint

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

## Design system

All interface styling must use the centralized tokens in `src/styles/design-tokens.css`.

---

Made with ❤️ by [7ijazi](https://7ijazi.vercel.app/)
