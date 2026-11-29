<div align="center">
  <h1>🔐 LinkVault 2 | Authentication UI</h1>
  <p><strong>A modern, responsive authentication experience built with React, React Router, and Formik.</strong></p>
  <p>Five connected auth screens, a reusable layout, and form state management on top of the original LinkVault foundation.</p>
  <p dir="rtl"><strong>واجهات تسجيل دخول وإنشاء حساب واستعادة كلمة المرور، بتصميم متجاوب وتنقل مترابط وإدارة للنماذج باستخدام Formik.</strong></p>
  <p>
    <a href="https://github.com/modewika1-star/Link-Vault2"><img src="https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub repository" /></a>
    <img src="https://img.shields.io/badge/Scope-UI_Only-2563EB?style=for-the-badge" alt="UI only" />
  </p>
  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=20232A" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router 7" />
    <img src="https://img.shields.io/badge/Formik-2-2563EB?style=for-the-badge" alt="Formik 2" />
  </p>
  <p>
    <img src="https://img.shields.io/badge/Code_Style-Oxlint-6B4FBB?style=flat-square" alt="Oxlint" />
    <img src="https://img.shields.io/badge/Forms-Formik-F7B93E?style=flat-square" alt="Formik forms" />
    <img src="https://img.shields.io/badge/Authentication-Mock_UI-64748B?style=flat-square" alt="Mock authentication UI" />
  </p>
</div>

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Authentication Features](#-authentication-features)
- [Authentication Flow](#-authentication-flow)
- [Application Routes](#-application-routes)
- [Formik Integration](#-formik-integration)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Design System](#-design-system)
- [Scope & Limitations](#-scope--limitations)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [Quality Checks](#-quality-checks)
- [Existing LinkVault Workspace](#-existing-linkvault-workspace)
- [نظرة عامة بالعربية](#-نظرة-عامة-بالعربية)

## 🚀 Overview

LinkVault 2 is a separate continuation of the original LinkVault project, focused on building the authentication interface for the next development stage.

The project includes five centered authentication screens based on the referenced Figma design. A shared **AuthScreen** component keeps their layout and form treatment consistent, while React Router provides a separate route for each screen.

This stage is intentionally frontend-only. It focuses on interface structure, reusable components, responsive layouts, routing, and form state setup. Authentication services, API integration, and validation schemas are left for a future stage.

## ✨ Authentication Features

### 🔐 Five Figma Authentication Screens

The authentication experience follows the centered, single-column screens in the Link Vault Figma file. Each page uses the same 448px desktop composition, dark form card, field treatment, and responsive width.

- **Register:** Full name, email, password, confirmation, terms acceptance, Google/GitHub preview buttons, and a **Continue as a guest** link to the workspace.
- **Login:** Email, password, remember-me, password recovery, and social sign-in preview buttons.
- **Forget Password:** Registered email input with navigation to the OTP screen.
- **OTP Verification:** Six individual code inputs with auto-focus, backspace, paste support, and a resend countdown.
- **Reset Password:** Verified-email summary, new password, confirmation, and return to Login.

A shared `AuthScreen` component supplies the visual structure and form state. The five page modules remain separate route entry points. No authentication provider, email delivery, or real password reset is connected.

## 🧩 Shared Interface Components

- `src/components/auth/AuthScreen.jsx` renders the shared centered Figma composition.
- `src/pages/auth/AuthPages.css` defines the card, form, social, OTP, and responsive styles.
- Formik manages form values and the OTP input state.
- All screen links use React Router navigation.

## 🗂️ Workspace Entry

The Register page is the default route. A **Continue as a guest** action opens the retained bookmark workspace at `/app` without creating an account. The choice is remembered for the current browser tab, and **Log in** and **Sign up** shortcuts appear below the brand row while guest mode is active. The workspace sidebar follows the Figma navigation structure with Smart Views and Collections below the account shortcuts.

## 🔄 Authentication Flow

The screens are connected in the following order:

1. Login ↔ Register
2. Login → Forget Password
3. Forget Password → OTP Verification
4. OTP Verification → Reset Password
5. Reset Password → Login

The recovery steps demonstrate navigation only. No email, OTP, or password change is performed.

## 🧭 Application Routes

| Route | Description |
| --- | --- |
| **/** | Redirects to Register |
| **/login** | Login screen |
| **/register** | Account registration screen |
| **/forgot-password** | Password recovery screen |
| **/verify-otp** | Six-digit OTP interface |
| **/reset-password** | New password screen |
| **/app** | Retained LinkVault workspace |
| **/logout** | Returns to Login |
| **Unknown routes** | Not Found page |

## 📝 Formik Integration

Formik is integrated into **all five authentication forms**, including the OTP form.

| Screen | Formik state |
| --- | --- |
| **Login** | Email, password, remember-me |
| **Register** | Full name, email, password, confirm password |
| **Forget Password** | Email |
| **OTP Verification** | Six OTP digits stored as an array |
| **Reset Password** | New password, confirm password |

The forms use **initialValues**, Formik change handlers, and **onSubmit**. Login and Register show UI-preview notices; recovery navigation carries the email through OTP and reset. The OTP screen accepts the demo code **123456** and supports pasting the complete code.

> **Validation note:** No Yup validation schema is used by the authentication forms in this stage. Form validation rules are intentionally postponed.

## 🧰 Tech Stack

| Area | Technologies |
| --- | --- |
| **UI** | React 19 |
| **Language** | JavaScript (ES Modules) |
| **Build Tool** | Vite 8 |
| **Styling** | Tailwind CSS 4, custom CSS, centralized design tokens |
| **Routing** | React Router 7 |
| **Form State** | Formik 2 |
| **Client State** | Zustand 5 |
| **HTTP Client** | Axios |
| **Icons** | React Icons |
| **Code Quality** | Oxlint |
| **Testing** | Node.js built-in test runner |

## 🗂️ Project Structure

The codebase is organized by responsibility, keeping authentication UI separate from the existing workspace features.

    Link-Vault2/
    ├── public/
    │   └── assets/
    ├── src/
    │   ├── app/
    │   │   ├── router.jsx
    │   │   └── routes.js
    │   ├── components/
    │   │   └── auth/
    │   │       └── AuthScreen.jsx
    │   ├── features/
    │   │   ├── links/
    │   │   │   ├── components/
    │   │   │   ├── constants/
    │   │   │   ├── services/
    │   │   │   ├── store/
    │   │   │   ├── utils/
    │   │   │   └── validation/
    │   │   └── settings/
    │   │       ├── components/
    │   │       └── store/
    │   ├── lib/
    │   │   ├── axios.js
    │   │   └── text.js
    │   ├── pages/
    │   │   ├── auth/
    │   │   │   ├── LoginPage.jsx
    │   │   │   ├── RegisterPage.jsx
    │   │   │   ├── ForgetPasswordPage.jsx
    │   │   │   ├── OTPVerificationPage.jsx
    │   │   │   ├── ResetPasswordPage.jsx
    │   │   │   └── AuthPages.css
    │   │   ├── HomePage.jsx
    │   │   └── NotFoundPage.jsx
    │   ├── styles/
    │   │   └── design-tokens.css
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── tests/
    ├── docs/
    ├── scripts/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── vercel.json
    └── README.md

## 🌐 Direct Route Access

The project uses React Router for client-side navigation. The included **vercel.json** rewrite serves the SPA entry point for direct visits and page refreshes on nested routes such as **/register**, **/forgot-password**, **/verify-otp**, **/reset-password**, and **/app**.

## 🎨 Design System

The shared design system is defined in **src/styles/design-tokens.css**.

Authentication styles follow the centered Figma screens and consume the centralized tokens for:

- Colors and semantic interface values.
- Spacing and sizing.
- Border radii and shadows.
- Typography, font weights, and line heights.
- Responsive breakpoints.

This keeps the five screens visually consistent and makes future design changes easier to maintain.

## 🛡️ Scope & Limitations

This stage is limited to **UI, layout, routing, and form state setup**.

| Included | Not included yet |
| --- | --- |
| Responsive Figma-centered authentication screens | Real authentication |
| Five independent auth routes and a shared centered AuthScreen | Backend or API integration |
| Reusable centered authentication screen | Account creation or login requests |
| Formik state across all five forms | Yup validation schemas for Auth |
| UI-only submission notices and demo OTP flow | Real email or OTP delivery |
| UI-only password recovery navigation | Actual password reset |

The existing Yup package remains in the project for the inherited LinkVault workspace validation functionality. It is not connected to the new authentication forms.

## 💻 Getting Started

### Prerequisites

- Node.js and npm.
- Git.

### 1. Clone the repository

    git clone https://github.com/modewika1-star/Link-Vault2.git
    cd Link-Vault2

### 2. Install dependencies

    npm ci

### 3. Start the development server

    npm run dev

Vite will print the local development URL in your terminal.

### 4. Create a production build

    npm run build

### 5. Preview the production build

    npm run preview

## 📜 Available Scripts

| Command | Description |
| --- | --- |
| **npm run dev** | Start the Vite development server |
| **npm run build** | Create the production build |
| **npm run preview** | Preview the production build locally |
| **npm run lint** | Run Oxlint |
| **npm test** | Run the test suite with Node.js |

## 🧪 Quality Checks

Run the following commands before pushing changes:

    npm run lint
    npm test
    npm run build

These commands check the code with Oxlint, run the existing Node.js tests, and generate the production bundle.

## 🧱 Existing LinkVault Workspace

LinkVault 2 keeps the original Week 1 project foundation alongside the new authentication UI.

- The root route opens the Register screen.
- Route paths are centralized in **src/app/routes.js** to keep navigation destinations consistent.
- The existing workspace is also directly available at **/app**.
- Link and collection feature folders, settings modules, shared utilities, assets, and tests remain in the repository.
- Five route modules under **src/pages/auth/** reuse the centered composition in **src/components/auth/AuthScreen.jsx**.

---

## 🇸🇦 نظرة عامة بالعربية

<div dir="rtl" align="right">

### 🔐 ما هو LinkVault 2؟

LinkVault 2 هو امتداد مستقل لمشروع LinkVault الأصلي، والمرحلة الحالية تركّز على بناء واجهات المصادقة وتجربة التنقل بينها.

يحتوي المشروع على خمس صفحات Auth مطابقة لتكوين Figma المركزي: تسجيل الدخول، إنشاء حساب، نسيت كلمة المرور، التحقق من رمز OTP، وإعادة تعيين كلمة المرور. تظهر صفحة إنشاء الحساب أولًا، بينما تظل مساحة العمل متاحة مباشرة عبر المسار /app. تستخدم الصفحات مكوّن AuthScreen مشتركًا وFormik لإدارة حالة النماذج.

### ⭐ المميزات الرئيسية

- **خمس صفحات Auth:** واجهات متجاوبة وموحّدة لتسجيل الدخول وإنشاء الحساب واستعادة كلمة المرور والتحقق من OTP وإعادة التعيين.
- **واجهة مركزية مشتركة:** صفحات المصادقة تتبع تكوين Figma ذي النموذج المركزي والبطاقة الداكنة، مع مقاسات متجاوبة.
- **Formik في الصفحات الخمس:** إدارة initialValues وتغييرات الحقول وonSubmit، بما في ذلك خانات OTP الست.
- **الدخول كضيف:** بعد اختيار المتابعة كضيف، يظهر زرا تسجيل الدخول وإنشاء الحساب أسفل شعار LinkVault في الشريط الجانبي.
- **مكونات قابلة لإعادة الاستخدام:** حقول الإدخال والأزرار وعناصر عرض الصفحات.
- **Design Tokens:** الألوان والمسافات والخطوط والـ Border Radius من ملف مركزي.
- **تنقل مترابط:** روابط الانتقال بين صفحات تسجيل الدخول والتسجيل واستعادة كلمة المرور.

### 🧭 مسارات التطبيق

| المسار | الوظيفة |
| --- | --- |
| **/** | تحويل تلقائي إلى Register |
| **/login** | تسجيل الدخول |
| **/register** | إنشاء حساب |
| **/forgot-password** | استعادة كلمة المرور |
| **/verify-otp** | التحقق من رمز OTP |
| **/reset-password** | تعيين كلمة مرور جديدة |
| **/app** | مساحة عمل LinkVault الأصلية |

يمكن فتح مساحة العمل مباشرة من المسار **/app**.

### 📝 إدارة النماذج باستخدام Formik

تم دمج Formik في النماذج الخمسة. تسجيل الدخول والتسجيل يعرضان رسالة معاينة فقط، بينما ينتقل تدفق الاستعادة بين البريد وOTP وإعادة التعيين مع الاحتفاظ بعنوان البريد.

**لا توجد API calls أو عمليات مصادقة حقيقية أو Yup validation schemas لصفحات Auth في هذه المرحلة.**

### 🧰 التقنيات المستخدمة

React 19، JavaScript، Vite 8، Tailwind CSS 4، React Router 7، Formik 2، Zustand 5، Axios، React Icons، وOxlint.

### ⚡ تشغيل المشروع محليًا

1. استنسخ المستودع:

       git clone https://github.com/modewika1-star/Link-Vault2.git
       cd Link-Vault2

2. ثبّت الحزم:

       npm ci

3. شغّل المشروع:

       npm run dev

4. افحص الكود والاختبارات وأنشئ نسخة الإنتاج:

       npm run lint
       npm test
       npm run build

### 🔗 رابط المستودع

[GitHub: modewika1-star/Link-Vault2](https://github.com/modewika1-star/Link-Vault2)

</div>

---

<table width="100%">
  <tr>
    <td align="left">Created by <a href="https://7ijazi.vercel.app/"><strong>7ijazi</strong></a></td>
    <td align="center">LinkVault 2 · Authentication UI</td>
    <td align="right">Made in 2026</td>
  </tr>
</table>