import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react'
import { cn } from '../../utils/cn.js'

const config = {
  error: { icon: AlertTriangle, className: 'border-red-200 bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300 dark:border-red-500/20' },
  success: { icon: CheckCircle2, className: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/20' },
  info: { icon: Info, className: 'border-primary/20 bg-primary/5 text-primary' },
}

export function Alert({ type = 'info', children, className }) {
  const { icon: Icon, className: typeClassName } = config[type]

  return (
    <AnimatePresence>
      {children && (
        <motion.div
          initial={{ opacity: 0, height: 0, marginBottom: 0 }}
          animate={{ opacity: 1, height: 'auto', marginBottom: 16 }}
          exit={{ opacity: 0, height: 0, marginBottom: 0 }}
          className="overflow-hidden"
        >
          <div
            role="alert"
            className={cn('flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium', typeClassName, className)}
          >
            <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{children}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
