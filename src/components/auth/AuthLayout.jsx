import { motion } from 'framer-motion'
import { Logo } from '../ui/Logo.jsx'
import { IllustrationCard } from '../ui/IllustrationCard.jsx'
import { FloatingBlobs } from '../../illustrations/FloatingBlobs.jsx'

export function AuthLayout({ children, illustration, title, subtitle }) {
  return (
    <div className="relative flex min-h-screen overflow-hidden bg-surface-soft dark:bg-surface-dark">
      <FloatingBlobs />

      {/* form side */}
      <div className="relative z-10 flex w-full flex-col justify-center px-6 py-12 sm:px-12 lg:w-1/2 lg:px-20">
        <div className="mx-auto w-full max-w-sm">
          <Logo className="mb-10" />
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {title && <h1 className="font-display text-3xl font-semibold tracking-tight">{title}</h1>}
            {subtitle && <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
            <div className="mt-8">{children}</div>
          </motion.div>
        </div>
      </div>

      {/* illustration side */}
      <div className="relative hidden w-1/2 items-center justify-center bg-brand-gradient-soft lg:flex">
        <IllustrationCard className="w-full max-w-md px-10">{illustration}</IllustrationCard>
      </div>
    </div>
  )
}
