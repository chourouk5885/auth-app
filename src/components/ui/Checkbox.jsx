import { forwardRef, useId } from 'react'
import { Check } from 'lucide-react'
import { cn } from '../../utils/cn.js'

export const Checkbox = forwardRef(function Checkbox({ label, className, ...props }, ref) {
  const id = useId()
  return (
    <label htmlFor={id} className={cn('flex cursor-pointer items-start gap-2.5 select-none', className)}>
      <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
        <input ref={ref} id={id} type="checkbox" className="peer sr-only" {...props} />
        <span className="pointer-events-none h-5 w-5 rounded-md border-2 border-slate-300 dark:border-white/20 bg-white/70 dark:bg-white/5 transition-colors peer-checked:border-primary peer-checked:bg-brand-gradient peer-focus-visible:ring-2 peer-focus-visible:ring-primary/40" />
        <Check
          className="pointer-events-none absolute h-3.5 w-3.5 text-white opacity-0 transition-opacity peer-checked:opacity-100"
          strokeWidth={3}
        />
      </span>
      {label && <span className="text-sm text-slate-600 dark:text-slate-300">{label}</span>}
    </label>
  )
})
