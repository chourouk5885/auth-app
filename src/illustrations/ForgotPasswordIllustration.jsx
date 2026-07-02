export function ForgotPasswordIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 420 420" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="fp-bg" x1="0" y1="0" x2="420" y2="420">
          <stop offset="0%" stopColor="#6366F1" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id="fp-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>

      <circle cx="210" cy="210" r="190" fill="url(#fp-bg)" />

      {/* big keyhole card */}
      <rect x="120" y="120" width="180" height="180" rx="28" fill="white" stroke="#EDE9FE" strokeWidth="2" />
      <circle cx="210" cy="195" r="24" fill="#EDE9FE" />
      <path d="M210 210 L226 250 H194 Z" fill="#EDE9FE" />

      {/* character peeking with magnifying glass */}
      <g transform="translate(70,190)">
        <path d="M40 10 C10 10 -3 40 -3 72 C-3 100 15 118 40 118 C65 118 83 100 83 72 C83 40 70 10 40 10Z" fill="url(#fp-body)" />
        <circle cx="40" cy="-8" r="30" fill="#BFDBFE" />
        <circle cx="30" cy="-11" r="4" fill="#1E3A8A" />
        <circle cx="50" cy="-11" r="4" fill="#1E3A8A" />
      </g>

      {/* magnifying glass over the keyhole */}
      <g transform="translate(230,180)">
        <circle r="34" fill="white" fillOpacity="0.5" stroke="#EC4899" strokeWidth="8" />
        <line x1="24" y1="24" x2="48" y2="48" stroke="#EC4899" strokeWidth="10" strokeLinecap="round" />
      </g>

      <circle cx="330" cy="120" r="7" fill="#8B5CF6" opacity="0.5" />
      <circle cx="100" cy="330" r="8" fill="#EC4899" opacity="0.4" />
      <circle cx="340" cy="300" r="6" fill="#6366F1" opacity="0.4" />
    </svg>
  )
}
