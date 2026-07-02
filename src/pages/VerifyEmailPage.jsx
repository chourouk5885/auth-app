import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AuthLayout } from '../components/auth/AuthLayout.jsx'
import { Button } from '../components/ui/Button.jsx'
import { VerifyEmailIllustration } from '../illustrations/VerifyEmailIllustration.jsx'
import { authService } from '../services/authService.js'
import { useToast } from '../hooks/useToast.js'

export function VerifyEmailPage() {
  const [isVerifying, setIsVerifying] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const email = location.state?.email ?? 'your inbox'

  const handleVerify = async () => {
    setIsVerifying(true)
    try {
      await authService.verifyEmail()
      showToast('Email verified!', { type: 'success' })
      navigate('/success', { state: { context: 'verify-email' } })
    } finally {
      setIsVerifying(false)
    }
  }

  return (
    <AuthLayout
      title="Check your email"
      subtitle={`We sent a verification link to ${email}.`}
      illustration={<VerifyEmailIllustration />}
    >
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-sm text-slate-500 dark:text-slate-400"
      >
        Click the link in that email to activate your account. Since this demo
        has no real mail server, use the button below to simulate clicking it.
      </motion.p>

      <Button className="mt-6 w-full" onClick={handleVerify} isLoading={isVerifying}>
        Simulate email verification
      </Button>

      <button
        onClick={() => showToast('Verification email resent.', { type: 'info' })}
        className="mt-4 w-full text-center text-sm font-medium text-primary hover:underline"
      >
        Resend email
      </button>
    </AuthLayout>
  )
}
