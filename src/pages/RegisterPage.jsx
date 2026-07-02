import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Mail, User, AtSign, Phone } from 'lucide-react'
import { AuthLayout } from '../components/auth/AuthLayout.jsx'
import { Input } from '../components/ui/Input.jsx'
import { PasswordInput } from '../components/ui/PasswordInput.jsx'
import { Checkbox } from '../components/ui/Checkbox.jsx'
import { Button } from '../components/ui/Button.jsx'
import { SocialButton } from '../components/ui/SocialButton.jsx'
import { Divider } from '../components/ui/Divider.jsx'
import { Alert } from '../components/ui/Alert.jsx'
import { PasswordStrengthMeter } from '../components/auth/PasswordStrengthMeter.jsx'
import { SignupIllustration } from '../illustrations/SignupIllustration.jsx'
import { registerSchema } from '../utils/validation.js'
import { useAuth } from '../hooks/useAuth.js'
import { useToast } from '../hooks/useToast.js'

export function RegisterPage() {
  const [formError, setFormError] = useState('')
  const [socialLoading, setSocialLoading] = useState(null)
  const { register: registerUser, socialLogin } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(registerSchema) })

  const password = watch('password', '')

  const onSubmit = async (data) => {
    setFormError('')
    try {
      await registerUser(data)
      navigate('/verify-email', { state: { email: data.email } })
    } catch (err) {
      setFormError(err.message)
    }
  }

  const handleSocial = async (provider) => {
    setSocialLoading(provider)
    try {
      await socialLogin(provider)
      showToast(`Signed up with ${provider}`, { type: 'success' })
      navigate('/dashboard', { replace: true })
    } catch {
      showToast(`Couldn't sign up with ${provider}. Try again.`, { type: 'error' })
    } finally {
      setSocialLoading(null)
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="A few details and you're in."
      illustration={<SignupIllustration />}
    >
      <Alert type="error">{formError}</Alert>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Input label="First name" icon={User} placeholder="Ada" error={errors.firstName?.message} {...register('firstName')} />
          <Input label="Last name" icon={User} placeholder="Lovelace" error={errors.lastName?.message} {...register('lastName')} />
        </div>

        <Input label="Username" icon={AtSign} placeholder="ada_lovelace" error={errors.username?.message} {...register('username')} />
        <Input label="Email" type="email" icon={Mail} placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
        <Input label="Phone" type="tel" icon={Phone} placeholder="+1 555 000 0000" error={errors.phone?.message} {...register('phone')} />

        <div>
          <PasswordInput label="Password" placeholder="Create a password" error={errors.password?.message} {...register('password')} />
          <PasswordStrengthMeter password={password} />
        </div>

        <PasswordInput
          label="Confirm password"
          placeholder="Re-enter your password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <Checkbox
          label={
            <>
              I agree to the{' '}
              <a href="#" className="font-medium text-primary hover:underline">Terms</a> and{' '}
              <a href="#" className="font-medium text-primary hover:underline">Privacy Policy</a>
            </>
          }
          {...register('agreeToTerms')}
        />
        {errors.agreeToTerms && <p className="text-xs font-medium text-red-500">{errors.agreeToTerms.message}</p>}

        <Button type="submit" className="w-full" isLoading={isSubmitting}>
          Create account
        </Button>
      </form>

      <Divider label="or continue with" className="my-6" />

      <div className="flex gap-3">
        <SocialButton provider="Google" onClick={() => handleSocial('Google')} isLoading={socialLoading === 'Google'} />
        <SocialButton provider="GitHub" onClick={() => handleSocial('GitHub')} isLoading={socialLoading === 'GitHub'} />
      </div>

      <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-primary hover:underline">
          Log in
        </Link>
      </p>
    </AuthLayout>
  )
}
