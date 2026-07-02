import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { passwordRules } from '../../utils/validation.js'
import { cn } from '../../utils/cn.js'

export function PasswordStrengthMeter({ password = '' }) {
  const results = passwordRules.map((rule) => ({ ...rule, passed: rule.test(password) }))
  const score = results.filter((r) => r.passed).length
  const barColor = score <= 2 ? 'bg-red-400' : score <= 4 ? 'bg-amber-400' : 'bg-emerald-400'

  if (!password) return null

  return (
    <div className="mt-3 space-y-2.5">
      <div className="flex h-1.5 gap-1 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            className={cn('h-full flex-1 rounded-full', i < score ? barColor : 'bg-transparent')}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: i < score ? 1 : 0 }}
            style={{ originX: 0 }}
            transition={{ duration: 0.25 }}
          />
        ))}
      </div>
      <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
        {results.map((rule) => (
          <li
            key={rule.label}
            className={cn(
              'flex items-center gap-1.5 text-xs transition-colors',
              rule.passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400',
            )}
          >
            {rule.passed ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
            {rule.label}
          </li>
        ))}
      </ul>
    </div>
  )
}
