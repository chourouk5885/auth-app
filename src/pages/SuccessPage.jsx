import { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import confetti from 'canvas-confetti'
import { SuccessIllustration } from '../illustrations/SuccessIllustration.jsx'
import { Button } from '../components/ui/Button.jsx'
import { FloatingBlobs } from '../illustrations/FloatingBlobs.jsx'
import { useAuth } from '../hooks/useAuth.js'

const messages = {
  'verify-email': {
    title: 'Email verified!',
    subtitle: 'Your account is fully active. Let\'s get you inside.',
    cta: 'Go to dashboard',
    to: '/dashboard',
  },
  'reset-password': {
    title: 'Password updated',
    subtitle: 'You can now log in with your new password.',
    cta: 'Back to login',
    to: '/login',
  },
  default: {
    title: 'All set!',
    subtitle: 'Everything went through successfully.',
    cta: 'Continue',
    to: '/',
  },
}

export function SuccessPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const context = location.state?.context ?? 'default'
  const copy = messages[context] ?? messages.default

  useEffect(() => {
    const colors = ['#6366F1', '#8B5CF6', '#EC4899']
    confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 }, colors })
    const timer = setTimeout(() => {
      confetti({ particleCount: 50, spread: 100, origin: { y: 0.5 }, colors })
    }, 300)
    return () => clearTimeout(timer)
  }, [])

  const destination = context === 'verify-email' && !isAuthenticated ? '/login' : copy.to

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-surface-soft px-6 dark:bg-surface-dark">
      <FloatingBlobs />
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="h-52 w-52">
          <SuccessIllustration />
        </div>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight">{copy.title}</h1>
        <p className="mt-2 max-w-sm text-slate-500 dark:text-slate-400">{copy.subtitle}</p>
        <Button className="mt-8" size="lg" onClick={() => navigate(destination)}>
          {copy.cta}
        </Button>
        <Link to="/" className="mt-4 text-sm text-slate-400 hover:text-primary">
          Back to home
        </Link>
      </div>
    </div>
  )
}
