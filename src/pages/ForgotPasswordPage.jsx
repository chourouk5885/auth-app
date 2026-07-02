import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { AuthLayout } from '../components/auth/AuthLayout.jsx'
import { Input } from '../components/ui/Input.jsx'
import { Button } from '../components/ui/Button.jsx'
import { Alert } from '../components/ui/Alert.jsx'
import { ForgotPasswordIllustration } from '../illustrations/ForgotPasswordIllustration.jsx'
import { forgotPasswordSchema } from '../utils/validation.js'
import { authService } from '../services/authService.js'

export function ForgotPasswordPage() {
  const [formError, setFormError] = useState('')
  const [sent, setSent] = useState(false)
  const [sentEmail, setSentEmail] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(forgotPasswordSchema) })

  const onSubmit = async ({ email }) => {
    setFormError('')
    try {
      await authService.forgotPassword(email)
      setSentEmail(email)
      setSent(true)
    } catch (err) {
      setFormError(err.message)
    }
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter your email and we'll send you a reset link."
      illustration={<ForgotPasswordIllustration />}
    >
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center dark:border-emerald-500/20 dark:bg-emerald-500/10"
          >
            <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-emerald-500" />
            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
              If an account exists for <strong>{sentEmail}</strong>, a reset link is on its way.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-4"
          >
            <Alert type="error">{formError}</Alert>
            <Input
              label="Email"
              type="email"
              icon={Mail}
              placeholder="you@example.com"
              error={errors.email?.message}
              {...register('email')}
            />
            <Button type="submit" className="w-full" isLoading={isSubmitting}>
              Send reset link
            </Button>
          </motion.form>
        )}
      </AnimatePresence>

      <Link to="/login" className="mt-8 flex items-center justify-center gap-1.5 text-sm font-medium text-slate-500 hover:text-primary dark:text-slate-400">
        <ArrowLeft className="h-4 w-4" /> Back to login
      </Link>
    </AuthLayout>
  )
}
