import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn.js'

export function Logo({ className, withLabel = true, to = '/' }) {
  return (
    <Link to={to} className={cn('inline-flex items-center gap-2.5 group', className)}>
      <motion.svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        whileHover={{ rotate: 8, scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      >
        <defs>
          <linearGradient id="logo-gradient" x1="0" y1="0" x2="32" y2="32">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="55%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="10" fill="url(#logo-gradient)" />
        <path
          d="M16 8L21 22H18.5L17.5 19H14.5L13.5 22H11L16 8ZM16 12.5L15 16.5H17L16 12.5Z"
          fill="white"
        />
      </motion.svg>
      {withLabel && (
        <span className="font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
          Aurora
        </span>
      )}
    </Link>
  )
}
