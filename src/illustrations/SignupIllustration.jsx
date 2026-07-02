export function SignupIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 420 420" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="si-bg" x1="0" y1="0" x2="420" y2="420">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id="si-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>

      <circle cx="210" cy="210" r="190" fill="url(#si-bg)" />

      {/* floating field cards */}
      <g transform="translate(60,80)">
        <rect width="120" height="34" rx="10" fill="white" stroke="#E9D5FF" strokeWidth="2" />
        <rect x="14" y="12" width="60" height="10" rx="5" fill="#DDD6FE" />
      </g>
      <g transform="translate(240,60)">
        <rect width="120" height="34" rx="10" fill="white" stroke="#FBCFE8" strokeWidth="2" />
        <rect x="14" y="12" width="80" height="10" rx="5" fill="#FBCFE8" />
      </g>
      <g transform="translate(250,300)">
        <rect width="110" height="34" rx="10" fill="white" stroke="#C7D2FE" strokeWidth="2" />
        <rect x="14" y="12" width="50" height="10" rx="5" fill="#C7D2FE" />
      </g>

      {/* character */}
      <g transform="translate(130,150)">
        <ellipse cx="50" cy="190" rx="65" ry="13" fill="#8B5CF6" opacity="0.08" />
        <path d="M50 30 C12 30 -5 68 -5 110 C-5 148 18 170 50 170 C82 170 105 148 105 110 C105 68 88 30 50 30Z" fill="url(#si-body)" />
        <circle cx="50" cy="6" r="36" fill="#FDE68A" />
        <circle cx="37" cy="2" r="4.5" fill="#78350F" />
        <circle cx="63" cy="2" r="4.5" fill="#78350F" />
        <path d="M36 16 Q50 28 64 16" stroke="#78350F" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* raised arm */}
        <path d="M92 100 C118 90 128 65 122 40" stroke="url(#si-body)" strokeWidth="15" strokeLinecap="round" fill="none" />
      </g>

      {/* plus badge (create account) */}
      <g transform="translate(255,55)">
        <circle r="26" fill="#22C55E" />
        <rect x="-3" y="-13" width="6" height="26" rx="3" fill="white" />
        <rect x="-13" y="-3" width="26" height="6" rx="3" fill="white" />
      </g>

      <circle cx="80" cy="330" r="8" fill="#EC4899" opacity="0.4" />
      <circle cx="360" cy="220" r="6" fill="#6366F1" opacity="0.4" />
    </svg>
  )
}
