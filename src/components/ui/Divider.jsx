import { cn } from '../../utils/cn.js'

export function Divider({ label, className }) {
  if (!label) {
    return <hr className={cn('border-slate-200 dark:border-white/10', className)} />
  }
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
      <span className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</span>
      <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
    </div>
  )
}
