<div align="center">

# 🔐 LinkVault 2 | Personal Bookmark Manager

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_Project-2563EB?style=for-the-badge&logo=vercel&logoColor=white)](https://link-vault2.vercel.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=20232A)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

**A polished bookmark workspace with API-backed registration, email verification, sign-in, and password recovery.**

</div>

## ✨ Overview

LinkVault 2 is a responsive bookmark manager for capturing useful links, organizing them into collections, and finding them again through search and sorting. Its five account pages are connected to the Link Vault Authentication API.

## 🚀 Workspace features

- Create, edit, favorite, and delete bookmarks.
- Organize bookmarks with color-coded collections.
- Search, filter, and sort saved links.
- Switch between grid and list layouts.
- Manage light/dark theme and workspace preferences.
- Responsive desktop and mobile workspace.

## 🔐 Authentication flow

| Screen | API endpoint | Successful result |
| --- | --- | --- |
| Register | POST /auth/signup | Create account and send email verification code. |
| Verify OTP | POST /auth/verify-otp | Verify using a four-digit numeric code and return to login. |
| Resend OTP | POST /auth/resend-otp | Show remaining attempts; handle five-attempt limit and 429 one-hour block. |
| Login | POST /auth/login | Save access token and navigate to protected workspace. |
| Forgot password | POST /auth/forgot-password | Request password-reset code and continue to reset screen. |
| Reset password | POST /auth/reset-password | Validate four-digit reset OTP and update password. |

The /app workspace is protected by a profile check through GET /auth/profile. The logout route clears the access token and signed-in user details.

### Form validation and feedback

- Required fields and valid email address.
- Password minimum 8 characters, including uppercase, lowercase, number, and a special character from @$!%*?&.
- Matching password and confirmation.
- Exactly four numeric OTP digits.
- Resend attempts remaining are shown from the API response. A 429 error is displayed and disables the resend button for the one-hour API block.
- Submit buttons show loading state and remain disabled during requests.
- API success and error messages appear directly in the relevant form.

### Session storage

- Normal login stores the access token and user in sessionStorage.
- Remember me stores them in localStorage.
- Axios automatically attaches the Bearer token to protected requests.
- The protected route checks the current profile before rendering the workspace.
- Logout removes credentials from both browser storage locations.

## 🧰 Tech stack

| Area | Technology |
| --- | --- |
| Interface | React 19, Tailwind CSS 4, React Icons |
| Build tool | Vite 8 |
| Navigation | React Router 7 |
| Forms and validation | Formik, Yup |
| API client | Axios |
| State | Zustand |
| Tests and lint | Node.js test runner, Oxlint |
| Hosting | Vercel |

## ⚙️ Getting started

### Prerequisites
- Node.js 22.12+
- npm

### Clone and install
~~~bash
git clone https://github.com/modewika1-star/Link-Vault2.git
cd Link-Vault2
npm ci
~~~

### Configure environment

The authentication API base URL is read from .env, never hardcoded in the service layer.

~~~powershell
Copy-Item .env.example .env
~~~

Set:

~~~env
VITE_API_URL=https://linkvault-opal-ten.vercel.app
~~~

Keep .env local and do not commit it. .env.example is included in the repository.

### Start the app
~~~bash
npm run dev
~~~

### Run quality checks
~~~bash
npm test
npm run lint
npm run build
~~~

## 🗂️ Project structure
~~~text
src/
├── app/                       # Route definitions and application router
├── components/
│   └── auth/                  # Shared auth fields, OTP inputs, and messages
├── features/
│   ├── auth/
│   │   ├── store/             # Session and token persistence
│   │   └── validation/        # Yup schemas
│   ├── links/                 # Bookmark and collection workspace
│   └── settings/              # Theme and layout preferences
├── layouts/                   # Protected workspace route
├── lib/                       # Axios client and local helpers
├── pages/
│   ├── auth/                  # Five authentication pages
│   └──                        # Bookmark workspace and utility pages
└── services/
    └── authService.js         # API calls and backend error handling
tests/                         # Auth validation, API, session, and route tests
~~~

## 💾 Data and API scope

The provided API collection defines authentication and profile endpoints only. It does not include bookmark or collection CRUD routes. Bookmarks and collections therefore remain stored locally in the current browser using Zustand/localStorage; this task does not add cloud sync or cross-device bookmark storage.

## 🔗 Links
- [GitHub repository](https://github.com/modewika1-star/Link-Vault2)
- [Live app](https://link-vault2.vercel.app/)
- [Authentication API](https://linkvault-opal-ten.vercel.app)
- [Figma design](https://www.figma.com/design/Nl0OCSdZe9dYCwyhg5bVUP/Link-Vault--Copy-?m=auto&fuid=1609184293324381365)

---

<div align="center">Created by <a href="https://7ijazi.vercel.app/"><strong>7ijazi</strong></a> · Made in 2026</div>
