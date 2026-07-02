export function ErrorIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 300 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="er-badge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F87171" />
          <stop offset="100%" stopColor="#DC2626" />
        </linearGradient>
      </defs>

      <circle cx="150" cy="150" r="90" fill="#FEE2E2" />

      {/* broken chain links */}
      <g transform="translate(70,120) rotate(-20)">
        <rect x="0" y="0" width="46" height="26" rx="13" fill="none" stroke="#CBD5E1" strokeWidth="8" />
      </g>
      <g transform="translate(150,150) rotate(-20)">
        <rect x="0" y="0" width="46" height="26" rx="13" fill="none" stroke="#94A3B8" strokeWidth="8" />
      </g>

      <circle cx="150" cy="150" r="62" fill="url(#er-badge)" />
      <rect x="143" y="112" width="14" height="50" rx="7" fill="white" />
      <circle cx="150" cy="180" r="8" fill="white" />
    </svg>
  )
}
