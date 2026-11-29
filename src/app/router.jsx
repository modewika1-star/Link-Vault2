import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { isGuestSession } from '../lib/guestSession.js'
import { LANDING_ROUTE, ROUTES } from './routes.js'
import HomePage from '../pages/HomePage.jsx'
import LoginPage from '../pages/auth/LoginPage.jsx'
import RegisterPage from '../pages/auth/RegisterPage.jsx'
import ForgetPasswordPage from '../pages/auth/ForgetPasswordPage.jsx'
import ResetPasswordPage from '../pages/auth/ResetPasswordPage.jsx'
import OTPVerificationPage from '../pages/auth/OTPVerificationPage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'

function GuestWorkspaceRoute() {
  return isGuestSession()
    ? <HomePage />
    : <Navigate to={LANDING_ROUTE} replace />
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
        <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgetPasswordPage />} />
        <Route path={ROUTES.VERIFY_OTP} element={<OTPVerificationPage />} />
        <Route path={ROUTES.RESET_PASSWORD} element={<ResetPasswordPage />} />
        <Route path={ROUTES.HOME} element={<Navigate to={LANDING_ROUTE} replace />} />
        <Route path={ROUTES.APP} element={<GuestWorkspaceRoute />} />
        <Route path={ROUTES.LOGOUT} element={<Navigate to={LANDING_ROUTE} replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
