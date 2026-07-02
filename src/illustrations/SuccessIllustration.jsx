import { motion } from 'framer-motion'

export function SuccessIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 300 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="su-badge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>

      {[...Array(8)].map((_, i) => {
        const angle = (i / 8) * Math.PI * 2
        const colors = ['#6366F1', '#8B5CF6', '#EC4899', '#FBBF24']
        return (
          <motion.circle
            key={i}
            cx={150 + Math.cos(angle) * 110}
            cy={150 + Math.sin(angle) * 110}
            r={i % 2 === 0 ? 7 : 5}
            fill={colors[i % colors.length]}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.05, type: 'spring', stiffness: 300 }}
          />
        )
      })}

      <motion.circle
        cx="150"
        cy="150"
        r="80"
        fill="url(#su-badge)"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      />
      <motion.path
        d="M115 152 L140 177 L190 122"
        stroke="white"
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.25, duration: 0.5, ease: 'easeOut' }}
      />
    </svg>
  )
}
