import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Mail } from 'lucide-react'
import { AuthLayout } from '../components/auth/AuthLayout.jsx'
import { Input } from '../components/ui/Input.jsx'
import { PasswordInput } from '../components/ui/PasswordInput.jsx'
import { Checkbox } from '../components/ui/Checkbox.jsx'
import { Button } from '../components/ui/Button.jsx'
import { SocialButton } from '../components/ui/SocialButton.jsx'
import { Divider } from '../components/ui/Divider.jsx'
import { Alert } from '../components/ui/Alert.jsx'
import { LoginIllustration } from '../illustrations/LoginIllustration.jsx'
import { loginSchema } from '../utils/validation.js'
import { useAuth } from '../hooks/useAuth.js'
import { useToast } from '../hooks/useToast.js'

export function LoginPage() {
  const [formError, setFormError] = useState('')
  const [socialLoading, setSocialLoading] = useState(null)
  const { login, socialLogin } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from?.pathname ?? '/dashboard'

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(loginSchema) })

  const onSubmit = async (data) => {
    setFormError('')
    try {
      await login(data)
      showToast('Welcome back!', { type: 'success' })
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setFormError(err.message)
    }
  }

  const handleSocial = async (provider) => {
    setSocialLoading(provider)
    try {
      await socialLogin(provider)
      showToast(`Signed in with ${provider}`, { type: 'success' })
      navigate(redirectTo, { replace: true })
    } catch {
      showToast(`Couldn't sign in with ${provider}. Try again.`, { type: 'error' })
    } finally {
      setSocialLoading(null)
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to pick up right where you left off."
      illustration={<LoginIllustration />}
    >
      <Alert type="error">{formError}</Alert>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <Input
          label="Email"
          type="email"
          icon={Mail}
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register('email')}
        />
        <PasswordInput
          label="Password"
          placeholder="Enter your password"
          error={errors.password?.message}
          {...register('password')}
        />

        <div className="flex items-center justify-between">
          <Checkbox label="Remember me" {...register('remember')} />
          <Link to="/forgot-password" className="text-sm font-medium text-primary hover:underline">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" className="w-full" isLoading={isSubmitting}>
          Log in
        </Button>
      </form>

      <Divider label="or continue with" className="my-6" />

      <div className="flex gap-3">
        <SocialButton provider="Google" onClick={() => handleSocial('Google')} isLoading={socialLoading === 'Google'} />
        <SocialButton provider="GitHub" onClick={() => handleSocial('GitHub')} isLoading={socialLoading === 'GitHub'} />
        <SocialButton provider="Facebook" onClick={() => handleSocial('Facebook')} isLoading={socialLoading === 'Facebook'} />
      </div>

      <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
        Don't have an account?{' '}
        <Link to="/register" className="font-semibold text-primary hover:underline">
          Sign up
        </Link>
      </p>
    </AuthLayout>
  )
}
