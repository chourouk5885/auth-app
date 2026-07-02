import { motion } from 'framer-motion'
import { cn } from '../../utils/cn.js'

const icons = {
  Google: (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.57 2.7-3.88 2.7-6.62z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.81.54-1.85.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.98v2.33A9 9 0 0 0 9 18z" />
      <path fill="#FBBC05" d="M3.95 10.7A5.4 5.4 0 0 1 3.67 9c0-.59.1-1.16.28-1.7V4.97H.98A9 9 0 0 0 0 9c0 1.45.35 2.83.98 4.03l2.97-2.33z" />
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.51.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .98 4.97l2.97 2.33C4.66 5.17 6.65 3.58 9 3.58z" />
    </svg>
  ),
  GitHub: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
      <path d="M9 0a9 9 0 0 0-2.85 17.54c.45.08.61-.2.61-.43v-1.68c-2.5.54-3.03-1.2-3.03-1.2-.41-1.04-1-1.32-1-1.32-.82-.56.06-.55.06-.55.9.06 1.38.93 1.38.93.8 1.38 2.11.98 2.62.75.08-.58.32-.98.57-1.21-2-.23-4.1-1-4.1-4.45 0-.98.35-1.79.92-2.42-.09-.22-.4-1.13.09-2.36 0 0 .75-.24 2.47.92a8.5 8.5 0 0 1 4.5 0c1.72-1.16 2.47-.92 2.47-.92.49 1.23.18 2.14.09 2.36.57.63.92 1.44.92 2.42 0 3.46-2.11 4.22-4.12 4.44.33.29.62.85.62 1.72v2.55c0 .24.16.52.62.43A9 9 0 0 0 9 0z" />
    </svg>
  ),
  Facebook: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="#1877F2" aria-hidden="true">
      <path d="M18 9a9 9 0 1 0-10.4 8.89v-6.29H5.31V9h2.29V7.02c0-2.26 1.35-3.51 3.41-3.51.99 0 2.02.18 2.02.18v2.22h-1.14c-1.12 0-1.47.7-1.47 1.42V9h2.5l-.4 2.6h-2.1v6.29A9 9 0 0 0 18 9z" />
    </svg>
  ),
}

export function SocialButton({ provider, onClick, isLoading, className }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={isLoading}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        'flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-white/10',
        'bg-white/70 dark:bg-white/5 text-sm font-medium text-slate-700 dark:text-slate-200 backdrop-blur',
        'transition-colors hover:bg-white dark:hover:bg-white/10 disabled:opacity-60',
        className,
      )}
    >
      {icons[provider]}
      <span className="hidden sm:inline">{provider}</span>
    </motion.button>
  )
}
