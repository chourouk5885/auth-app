export function SecurityIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 420 420" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sec-shield" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="55%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
        <radialGradient id="sec-glow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="210" cy="210" r="200" fill="url(#sec-glow)" />

      {/* orbit rings */}
      <circle cx="210" cy="210" r="150" stroke="#C7D2FE" strokeWidth="1.5" strokeDasharray="4 8" opacity="0.6" />
      <circle cx="210" cy="210" r="115" stroke="#DDD6FE" strokeWidth="1.5" strokeDasharray="4 8" opacity="0.5" />

      {/* orbiting nodes */}
      <circle cx="210" cy="60" r="9" fill="#EC4899" />
      <circle cx="360" cy="210" r="7" fill="#6366F1" />
      <circle cx="95" cy="300" r="8" fill="#8B5CF6" />
      <circle cx="330" cy="320" r="6" fill="#F472B6" />

      {/* shield */}
      <g transform="translate(210,215)">
        <path
          d="M0 -95 L82 -65 V15 C82 78 42 118 0 138 C-42 118 -82 78 -82 15 V-65 Z"
          fill="url(#sec-shield)"
        />
        <path
          d="M0 -95 L82 -65 V15 C82 78 42 118 0 138 C-42 118 -82 78 -82 15 V-65 Z"
          fill="white"
          opacity="0.08"
        />
        {/* lock body */}
        <rect x="-34" y="-10" width="68" height="54" rx="12" fill="white" />
        <path d="M-20 -10 V-28 C-20 -46 -11 -56 0 -56 C11 -56 20 -46 20 -28 V-10" stroke="white" strokeWidth="10" fill="none" strokeLinecap="round" />
        <circle cx="0" cy="12" r="8" fill="#8B5CF6" />
        <rect x="-3.5" y="14" width="7" height="16" rx="3" fill="#8B5CF6" />
      </g>
    </svg>
  )
}
