import { useFormik } from 'formik'
import { FiArrowLeft, FiArrowRight, FiMail, FiSend } from 'react-icons/fi'
import { Link, useNavigate } from 'react-router-dom'
import { AuthButton, AuthField, AuthPageFrame } from '../../components/auth/AuthComponents.jsx'

export default function ForgetPasswordPage() {
  const navigate = useNavigate()
  const formik = useFormik({
    initialValues: { email: '' },
    onSubmit: values => {
      console.log('[LinkVault Auth UI] Forgot password form:', values)
      navigate('/verify-otp', { state: { email: values.email } })
    },
  })
  return (
    <AuthPageFrame eyebrow="ACCOUNT RECOVERY" title="Forgot your password?" description="It happens. Enter the email address linked to your account and continue to the verification screen." footer={<Link to="/login"><FiArrowLeft /> Back to sign in</Link>}>
      <form className="auth-form" onSubmit={formik.handleSubmit}>
        <AuthField formik={formik} name="email" label="Email address" type="email" placeholder="you@example.com" autoComplete="email" inputMode="email" icon={FiMail} />
        <p className="auth-form-note">You will move to the OTP screen as a UI preview. No email will be sent.</p>
        <AuthButton icon={FiSend}>Continue <FiArrowRight /></AuthButton>
      </form>
    </AuthPageFrame>
  )
}
