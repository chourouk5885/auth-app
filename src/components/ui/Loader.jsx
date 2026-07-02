import { motion } from 'framer-motion'
import { cn } from '../../utils/cn.js'

const sizes = { sm: 'h-5 w-5 border-2', md: 'h-8 w-8 border-[3px]', lg: 'h-14 w-14 border-4' }

export function Loader({ size = 'md', className }) {
  return (
    <motion.span
      role="status"
      aria-label="Loading"
      className={cn(
        'inline-block rounded-full border-slate-200 dark:border-white/10 border-t-primary',
        sizes[size],
        className,
      )}
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
    />
  )
}
