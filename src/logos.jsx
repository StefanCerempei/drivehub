export const BmwLogo = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-label="BMW">
    <defs><path id="bmwArc" d="M 50 50 m -36 0 a 36 36 0 1 1 72 0" /></defs>
    <circle cx="50" cy="50" r="49" fill="#d9d9dc" />
    <circle cx="50" cy="50" r="46" fill="#111" />
    <text fill="#fff" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="19" letterSpacing="2">
      <textPath href="#bmwArc" startOffset="50%" textAnchor="middle">BMW</textPath>
    </text>
    <circle cx="50" cy="50" r="27" fill="#fff" />
    <path d="M50 50 V23 A27 27 0 0 0 23 50 Z M50 50 V77 A27 27 0 0 0 77 50 Z" fill="#1c69d4" />
    <circle cx="50" cy="50" r="27" fill="none" stroke="#d9d9dc" strokeWidth="2" />
  </svg>
)

export const AudiLogo = ({ size = 42 }) => (
  <svg width={size} height={size * 0.36} viewBox="0 0 125 45" aria-label="Audi" fill="none" stroke="#e8e8ea" strokeWidth="5">
    {[22.5, 47.5, 72.5, 97.5].map((cx) => <circle key={cx} cx={cx} cy="22.5" r="18" />)}
  </svg>
)

export const MercedesLogo = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-label="Mercedes-Benz">
    <circle cx="50" cy="50" r="45" fill="none" stroke="#e8e8ea" strokeWidth="5" />
    <path fill="#e8e8ea" d="M50 7 L55.5 47 L88 70 L50 56 L12 70 L44.5 47 Z" />
  </svg>
)
