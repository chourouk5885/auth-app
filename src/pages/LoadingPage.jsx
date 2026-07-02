import { motion } from 'framer-motion'
import { Loader } from '../components/ui/Loader.jsx'
import { Logo } from '../components/ui/Logo.jsx'
import { FloatingBlobs } from '../illustrations/FloatingBlobs.jsx'

export function LoadingPage({ label = 'Loading your experience…' }) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-surface-soft dark:bg-surface-dark">
      <FloatingBlobs />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 flex flex-col items-center gap-6"
      >
        <Logo />
        <Loader size="lg" />
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
      </motion.div>
    </div>
  )
}
