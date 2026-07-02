export function VerifyEmailIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 420 420" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ve-bg" x1="0" y1="0" x2="420" y2="420">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#EC4899" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id="ve-envelope" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5F3FF" />
          <stop offset="100%" stopColor="#EDE9FE" />
        </linearGradient>
      </defs>

      <circle cx="210" cy="210" r="190" fill="url(#ve-bg)" />

      {/* envelope */}
      <g transform="translate(105,140)">
        <rect width="210" height="150" rx="18" fill="url(#ve-envelope)" stroke="#DDD6FE" strokeWidth="2" />
        <path d="M6 10 L105 100 L204 10" stroke="#A78BFA" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* success badge */}
      <g transform="translate(275,150)">
        <circle r="34" fill="#22C55E" />
        <path d="M-14 0 L-4 12 L16 -12" stroke="white" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* paper plane */}
      <g transform="translate(120,300) rotate(-18)">
        <path d="M0 0 L60 -14 L14 8 L20 30 L0 0Z" fill="url(#ve-envelope)" stroke="#C4B5FD" strokeWidth="2" strokeLinejoin="round" />
      </g>

      <circle cx="90" cy="110" r="6" fill="#6366F1" opacity="0.4" />
      <circle cx="340" cy="260" r="8" fill="#EC4899" opacity="0.4" />
      <circle cx="330" cy="90" r="5" fill="#8B5CF6" opacity="0.5" />
    </svg>
  )
}
