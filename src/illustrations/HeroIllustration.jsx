import { motion } from 'framer-motion'

export function HeroIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 480 480" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="hero-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
        <linearGradient id="hero-shield" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <radialGradient id="hero-glow" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="240" cy="240" r="220" fill="url(#hero-glow)" />

      {/* platform */}
      <ellipse cx="240" cy="410" rx="150" ry="18" fill="#6366F1" opacity="0.08" />

      {/* floating UI cards */}
      <motion.g
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        transform="translate(60,80)"
      >
        <rect width="130" height="80" rx="16" fill="white" stroke="#EDE9FE" strokeWidth="2" />
        <rect x="16" y="16" width="70" height="10" rx="5" fill="#DDD6FE" />
        <rect x="16" y="34" width="98" height="10" rx="5" fill="#EDE9FE" />
        <rect x="16" y="54" width="50" height="14" rx="7" fill="#8B5CF6" />
      </motion.g>

      <motion.g
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        transform="translate(300,60)"
      >
        <rect width="120" height="70" rx="16" fill="white" stroke="#FBCFE8" strokeWidth="2" />
        <circle cx="26" cy="26" r="12" fill="#FBCFE8" />
        <rect x="46" y="18" width="58" height="8" rx="4" fill="#FBCFE8" />
        <rect x="46" y="32" width="40" height="8" rx="4" fill="#FCE7F3" />
      </motion.g>

      <motion.g
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        transform="translate(320,330)"
      >
        <rect width="110" height="60" rx="14" fill="white" stroke="#C7D2FE" strokeWidth="2" />
        <rect x="14" y="14" width="60" height="8" rx="4" fill="#C7D2FE" />
        <rect x="14" y="30" width="82" height="8" rx="4" fill="#E0E7FF" />
      </motion.g>

      {/* character */}
      <g transform="translate(150,190)">
        <path d="M70 40 C22 40 0 90 0 145 C0 190 30 220 70 220 C110 220 140 190 140 145 C140 90 118 40 70 40Z" fill="url(#hero-body)" />
        <circle cx="70" cy="10" r="46" fill="#FBCFE8" />
        <circle cx="54" cy="4" r="6" fill="#312E81" />
        <circle cx="86" cy="4" r="6" fill="#312E81" />
        <path d="M52 20 Q70 34 88 20" stroke="#312E81" strokeWidth="4" strokeLinecap="round" fill="none" />
        {/* one arm up, holding shield */}
        <path d="M128 120 C158 108 172 78 165 46" stroke="url(#hero-body)" strokeWidth="18" strokeLinecap="round" fill="none" />
      </g>

      {/* shield in hand */}
      <g transform="translate(300,110)">
        <path d="M0 0 L40 14 V46 C40 74 20 92 0 102 C-20 92 -40 74 -40 46 V14 Z" fill="url(#hero-shield)" />
        <path d="M-12 34 L-2 46 L18 18" stroke="white" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      <circle cx="80" cy="360" r="8" fill="#8B5CF6" opacity="0.4" />
      <circle cx="420" cy="230" r="6" fill="#EC4899" opacity="0.4" />
      <circle cx="60" cy="250" r="5" fill="#6366F1" opacity="0.5" />
    </svg>
  )
}
