export function LoginIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 420 420" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="li-bg" x1="0" y1="0" x2="420" y2="420">
          <stop offset="0%" stopColor="#6366F1" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#EC4899" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id="li-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
        <linearGradient id="li-door" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5F3FF" />
          <stop offset="100%" stopColor="#EDE9FE" />
        </linearGradient>
      </defs>

      <circle cx="210" cy="210" r="190" fill="url(#li-bg)" />

      {/* doorway */}
      <rect x="150" y="90" width="140" height="230" rx="24" fill="url(#li-door)" stroke="#DDD6FE" strokeWidth="2" />
      <circle cx="255" cy="205" r="7" fill="#8B5CF6" />

      {/* floating shield */}
      <g transform="translate(255,60)">
        <path d="M0 0 L34 12 V38 C34 62 18 78 0 86 C-18 78 -34 62 -34 38 V12 Z" fill="#EC4899" opacity="0.9" />
        <path d="M-10 30 L-2 40 L16 16" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* character body */}
      <g transform="translate(140,230)">
        <ellipse cx="45" cy="150" rx="60" ry="12" fill="#6366F1" opacity="0.08" />
        <path d="M45 20 C10 20 -5 55 -5 95 C-5 130 15 150 45 150 C75 150 95 130 95 95 C95 55 80 20 45 20Z" fill="url(#li-body)" />
        <circle cx="45" cy="0" r="34" fill="#FBCFE8" />
        <circle cx="33" cy="-4" r="4.5" fill="#312E81" />
        <circle cx="57" cy="-4" r="4.5" fill="#312E81" />
        <path d="M32 10 Q45 20 58 10" stroke="#312E81" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* arm holding key */}
        <path d="M90 90 C110 85 120 70 118 55" stroke="url(#li-body)" strokeWidth="14" strokeLinecap="round" fill="none" />
        <g transform="translate(118,45) rotate(20)">
          <circle cx="0" cy="0" r="12" fill="#FBBF24" />
          <circle cx="0" cy="0" r="5" fill="#F5F3FF" />
          <rect x="-2.5" y="10" width="5" height="22" rx="2" fill="#FBBF24" />
          <rect x="-2.5" y="24" width="10" height="5" rx="1.5" fill="#FBBF24" />
        </g>
      </g>

      {/* floating dots */}
      <circle cx="90" cy="120" r="6" fill="#8B5CF6" opacity="0.5" />
      <circle cx="340" cy="150" r="9" fill="#EC4899" opacity="0.4" />
      <circle cx="100" cy="320" r="7" fill="#6366F1" opacity="0.4" />
    </svg>
  )
}
