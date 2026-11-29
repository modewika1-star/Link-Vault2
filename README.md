<div align="center">
  <h1>🔐 LinkVault 2</h1>
  <p><strong>A modern bookmark manager with a connected authentication UI.</strong></p>
  <p>Save useful links, organize them into collections, search your library, and switch between a clean grid or list workspace.</p>
  <p dir="rtl"><strong>مدير روابط بإدارة مرنة للمفضلة والمجموعات، مع واجهات تسجيل وإنشاء حساب واستعادة كلمة المرور.</strong></p>
  <p>
    <a href="https://link-vault2.vercel.app"><img src="https://img.shields.io/badge/Live_Demo-Open_App-2563EB?style=for-the-badge&logo=vercel&logoColor=white" alt="Open live demo" /></a>
    <a href="https://github.com/modewika1-star/Link-Vault2"><img src="https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub source code" /></a>
    <a href="https://www.figma.com/design/Nl0OCSdZe9dYCwyhg5bVUP/Link-Vault--Copy-?m=auto&fuid=1609184293324381365"><img src="https://img.shields.io/badge/Design-Figma-9747FF?style=for-the-badge&logo=figma&logoColor=white" alt="Figma design" /></a>
  </p>
  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=20232A" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/React_Router-7-CA4245?style=flat-square&logo=reactrouter&logoColor=white" alt="React Router 7" />
    <img src="https://img.shields.io/badge/Zustand-5-443E38?style=flat-square" alt="Zustand 5" />
    <img src="https://img.shields.io/badge/Oxlint-Enabled-6B4FBB?style=flat-square" alt="Oxlint" />
  </p>
</div>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Authentication Experience](#-authentication-experience)
- [Routes](#-routes)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Data Storage and Integrations](#-data-storage-and-integrations)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [Project Scope](#-project-scope)
- [نظرة عامة بالعربية](#-نظرة-عامة-بالعربية)

## 🚀 Overview

**LinkVault 2** is a browser-based bookmark workspace built with React. It brings together everyday link organization tools and a five-screen authentication interface in one responsive application.

The workspace is designed around quick capture and easy retrieval: add a bookmark, enrich it with page details, organize it into a collection, mark it as a favorite, and find it later with search and sorting.

The authentication screens share a reusable layout and demonstrate the intended user journey. Authentication itself is currently a frontend preview, not a connected account system.

## ✨ Features

### 🔗 Bookmark Management

- **Create and edit bookmarks** with a title, URL, description, optional notes, cover image, and collection.
- **Fetch page previews** from a URL using Microlink to fill in available title, description, and image details.
- **Validate links and cover images** before saving.
- **Search your library** across bookmark titles, URLs, descriptions, and notes.
- **Sort bookmarks** by newest, oldest, title A–Z, or title Z–A.
- **Switch layouts** between responsive grid and compact list views.
- **Open all filtered bookmarks** in separate browser tabs.
- **Edit, delete, and favorite** individual bookmarks.

### 🗂️ Collections

- Create collections with a selectable color.
- Rename collections and remove one or multiple collections.
- Assign bookmarks to a collection or move them between collections.
- Manage the links inside a collection from Settings.
- Removing a collection keeps its bookmarks and returns them to the uncategorized view.

### ⚙️ Workspace Settings

- Switch between light and dark themes.
- Choose the default grid or list layout.
- Search, select, edit, and bulk-delete bookmarks.
- Rename, organize, and bulk-delete collections.

### 📱 Responsive Interface

- Responsive workspace and authentication layouts.
- Mobile navigation drawer.
- Shared design tokens for colors, spacing, typography, radii, and shadows.
- Reusable UI components and consistent interaction patterns.

## 🔐 Authentication Experience

Five routes use the shared `AuthScreen` component:

| Screen | What it demonstrates |
| --- | --- |
| **Register** | Name, email, password, confirmation, terms acceptance, and guest entry |
| **Login** | Email, password, remember-me, and social sign-in preview buttons |
| **Forgot Password** | Email entry and navigation to verification |
| **OTP Verification** | Six-digit input, auto-focus, paste support, and resend countdown |
| **Reset Password** | New password fields and return to the login screen |

### Demo behavior

- The default route opens the Register screen.
- **Continue as a guest** opens the bookmark workspace without creating an account.
- While guest mode is active, **Log in** and **Sign up** shortcuts appear in the workspace sidebar.
- Guest mode exists in memory only. Refreshing the page ends the guest session; opening `/app` without an active guest session redirects to `/register`.
- The OTP preview accepts **`123456`**.
- Login, registration, social sign-in, and password recovery are demonstrations only. They do not create accounts, send email, authenticate users, or change real passwords.

## 🧭 Routes

| Path | Description |
| --- | --- |
| `/` | Redirects to Register |
| `/register` | Create-account preview |
| `/login` | Sign-in preview |
| `/forgot-password` | Password recovery |
| `/verify-otp` | Six-digit OTP preview |
| `/reset-password` | New-password preview |
| `/app` | Bookmark workspace, available during an active guest session |
| `/logout` | Redirects to Register |
| Any unknown path | Not Found page |

Direct route visits and browser refreshes are supported by the Vercel SPA rewrite configuration.

## 🧰 Tech Stack

| Area | Technologies |
| --- | --- |
| **UI** | React 19 |
| **Language** | JavaScript (ES Modules) |
| **Build Tool** | Vite 8 |
| **Styling** | Tailwind CSS 4, component CSS, design tokens |
| **Routing** | React Router 7 |
| **Forms** | Formik |
| **Validation** | Yup for bookmark forms |
| **State Management** | Zustand with persistence |
| **HTTP Client** | Axios |
| **Metadata Preview** | Microlink API |
| **Icons** | React Icons and local Figma SVG assets |
| **Linting** | Oxlint |
| **Testing** | Node.js built-in test runner |
| **Deployment** | Vercel |

## 🗂️ Project Structure

The codebase is organized by feature and responsibility:

```text
Link-Vault2/
├── public/
│   └── assets/figma/          # Local icons and sample preview images
├── src/
│   ├── app/
│   │   ├── router.jsx         # Application routes and guest guard
│   │   └── routes.js          # Central route definitions
│   ├── components/
│   │   ├── auth/
│   │   │   └── AuthScreen.jsx # Shared authentication screen
│   │   └── FigmaIcon.jsx      # Local SVG icon with fallback
│   ├── features/
│   │   ├── links/
│   │   │   ├── components/    # Bookmark cards and modals
│   │   │   ├── constants/     # Collection colors
│   │   │   ├── services/      # Link and image verification
│   │   │   ├── store/         # Bookmark and collection state
│   │   │   ├── utils/         # Search, filtering, and sorting
│   │   │   └── validation/    # Bookmark form schemas
│   │   └── settings/
│   │       ├── components/    # Workspace settings and manager
│   │       └── store/         # Theme and layout preferences
│   ├── lib/                   # Axios client, guest session, text helper
│   ├── pages/
│   │   ├── auth/              # Five authentication route modules and CSS
│   │   ├── HomePage.jsx       # Main bookmark workspace
│   │   └── NotFoundPage.jsx
│   ├── styles/
│   │   └── design-tokens.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tests/                     # Route, session, text, link, and validation tests
├── docs/                      # Architecture notes and implementation plans
├── scripts/                   # Figma asset download helper
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── README.md
```

## 💾 Data Storage and Integrations

- **Bookmarks and collections** are persisted in the browser's `localStorage` through Zustand.
- **Theme and layout preferences** are also persisted locally.
- **Guest access** is temporary and is not persisted. A refresh ends the guest session.
- **Microlink** is used from the browser to retrieve public page metadata and verify that a bookmark URL can be reached.
- Cover image URLs are checked by attempting to load the image in the browser.
- There is currently no backend database, account storage, or real authentication provider.

Because bookmark data is stored locally, it belongs to the current browser on the current device. Clearing that browser's site data removes the locally stored workspace.

## 💻 Getting Started

### Prerequisites

- Node.js 22
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/modewika1-star/Link-Vault2.git
cd Link-Vault2
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Start the development server

```bash
npm run dev
```

Vite will print the local development URL in your terminal.

### 4. Build and preview for production

```bash
npm run build
npm run preview
```

## 📜 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |
| `npm test` | Run the Node.js test suite |

## 🧪 Quality Checks

Run these checks before submitting changes:

```bash
npm run lint
npm test
npm run build
```

The repository also includes a GitHub Actions workflow that runs the same test, lint, and build checks on pushes and pull requests targeting `main`.

## 🛡️ Project Scope

LinkVault 2 currently focuses on the frontend experience.

| Available now | Not connected yet |
| --- | --- |
| Bookmark and collection management | Cloud sync across devices |
| Browser-local persistence | Backend database |
| Microlink page preview and URL checks | First-party metadata service |
| Five authentication screens | Real registration and login |
| Demo OTP and password-reset navigation | Email delivery and real password reset |
| Light and dark themes | User accounts and server-side preferences |

---

## 🇸🇦 نظرة عامة بالعربية

<div dir="rtl" align="right">

### 🔐 ما هو LinkVault 2؟

**LinkVault 2** هو تطبيق لإدارة الروابط المحفوظة، يجمع بين مساحة عمل لتنظيم الـ Bookmarks وخمس واجهات مترابطة لتسجيل الدخول وإنشاء الحساب واستعادة كلمة المرور.

### ⭐ المميزات

- **إدارة الروابط:** إضافة وتعديل وحذف الروابط مع العنوان والوصف والصورة والملاحظات.
- **معاينة تلقائية:** جلب بيانات الصفحة المتاحة من الرابط باستخدام Microlink.
- **البحث والترتيب:** البحث داخل العناوين والروابط والأوصاف والملاحظات، والترتيب حسب التاريخ أو الاسم.
- **المفضلة:** تمييز الروابط المهمة والوصول إليها بسرعة.
- **المجموعات:** إنشاء المجموعات وتلوينها وإعادة تسمية المجموعات وتنظيم الروابط بداخلها.
- **طرق العرض:** عرض Grid أو List.
- **الإعدادات:** الوضع الفاتح والداكن وإدارة الروابط والمجموعات.
- **تصميم متجاوب:** واجهة مناسبة لأحجام الشاشات المختلفة.

### 🔑 صفحات المصادقة

يحتوي المشروع على خمس صفحات: إنشاء حساب، تسجيل الدخول، نسيت كلمة المرور، التحقق من OTP، وإعادة تعيين كلمة المرور. تستخدم جميعها مكوّنًا مشتركًا اسمه `AuthScreen`.

**تنبيه:** المصادقة تجريبية حاليًا. لا يتم إنشاء حساب حقيقي أو إرسال بريد إلكتروني أو تغيير كلمة مرور فعلية. رمز OTP التجريبي هو `123456`.

### 🚪 الدخول كضيف

يمكن فتح مساحة العمل من زر **Continue as a guest** في صفحة التسجيل. وضع الضيف مؤقت ويُحفظ في ذاكرة التطبيق فقط، لذلك يؤدي تحديث الصفحة إلى إنهائه وإعادة التوجيه إلى صفحة إنشاء الحساب.

### 🧭 المسارات

| المسار | الوظيفة |
| --- | --- |
| `/` | التحويل إلى صفحة إنشاء الحساب |
| `/register` | إنشاء حساب تجريبي |
| `/login` | تسجيل الدخول التجريبي |
| `/forgot-password` | استعادة كلمة المرور |
| `/verify-otp` | إدخال رمز OTP |
| `/reset-password` | تعيين كلمة مرور تجريبية |
| `/app` | مساحة إدارة الروابط أثناء جلسة الضيف |

### 🧰 التقنيات

React 19، JavaScript، Vite 8، Tailwind CSS 4، React Router 7، Formik، Yup، Zustand، Axios، React Icons، وOxlint.

### ⚡ تشغيل المشروع

```bash
git clone https://github.com/modewika1-star/Link-Vault2.git
cd Link-Vault2
npm ci
npm run dev
```

### 🧪 فحص المشروع

```bash
npm run lint
npm test
npm run build
```

### 🔗 الروابط

- [الموقع المباشر](https://link-vault2.vercel.app)
- [مستودع GitHub](https://github.com/modewika1-star/Link-Vault2)
- [تصميم Figma](https://www.figma.com/design/Nl0OCSdZe9dYCwyhg5bVUP/Link-Vault--Copy-?m=auto&fuid=1609184293324381365)

</div>

---

<table width="100%">
  <tr>
    <td align="left">Created by <a href="https://7ijazi.vercel.app/"><strong>7ijazi</strong></a></td>
    <td align="center">LinkVault 2 · Bookmark Workspace</td>
    <td align="right">Made in 2026</td>
  </tr>
</table>
