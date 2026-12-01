const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
const I = ({ size = 18, children, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...base} {...p}>{children}</svg>
)

export const Chevron = (p) => <I size={14} {...p}><path d="M6 9l6 6 6-6" /></I>
export const ChevronRight = (p) => <I size={20} {...p}><path d="M9 6l6 6-6 6" /></I>
export const Arrow = (p) => <I size={18} {...p}><path d="M4 12h15M13 6l6 6-6 6" /></I>
export const User = (p) => <I {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6" /></I>
export const Search = (p) => <I size={20} strokeWidth={2.6} {...p}><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21" /></I>
export const Pin = (p) => (
  <svg width={p.size || 16} height={p.size || 16} viewBox="0 0 24 24" aria-hidden="true" className={p.className}>
    <path fill="currentColor" d="M12 2a7 7 0 00-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" />
  </svg>
)
export const Car = (p) => (
  <I size={22} {...p}>
    <path d="M3 13l2-5.5A2 2 0 016.9 6h10.2a2 2 0 011.9 1.5L21 13" />
    <rect x="2.5" y="13" width="19" height="5" rx="1.5" />
    <path d="M5 18v2M19 18v2M6 15.5h2M16 15.5h2" />
  </I>
)
export const Calendar = (p) => (
  <I size={20} {...p}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4M7.5 14h2M11 14h2M14.5 14h2M7.5 17.5h2M11 17.5h2" />
  </I>
)
export const Heart = ({ filled, ...p }) => (
  <I size={20} fill={filled ? 'currentColor' : 'none'} {...p}>
    <path d="M12 20.5s-7.5-4.6-9.3-9.3C1.5 8 3.6 4.5 7.2 4.5c2 0 3.4 1.1 4.8 2.9 1.4-1.8 2.8-2.9 4.8-2.9 3.6 0 5.7 3.5 4.5 6.7-1.8 4.7-9.3 9.3-9.3 9.3z" />
  </I>
)
export const Cart = (p) => (
  <I size={44} strokeWidth={1.6} {...p}>
    <path d="M1.5 3h3l2.6 11.2a1.5 1.5 0 001.5 1.2h9.6a1.5 1.5 0 001.5-1.1L22 7H6" />
    <circle cx="9.5" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" />
  </I>
)
export const CalendarBig = (p) => (
  <I size={42} strokeWidth={1.6} {...p}>
    <rect x="3" y="5" width="18" height="16" rx="2.5" />
    <path d="M3 10h18M8 3v4M16 3v4" />
    <circle cx="8" cy="14" r=".6" fill="currentColor" /><circle cx="12" cy="14" r=".6" fill="currentColor" /><circle cx="16" cy="14" r=".6" fill="currentColor" />
    <circle cx="8" cy="17.5" r=".6" fill="currentColor" /><circle cx="12" cy="17.5" r=".6" fill="currentColor" />
  </I>
)
export const Handshake = (p) => (
  <svg width={52} height={52} viewBox="0 0 64 64" aria-hidden="true" {...base} strokeWidth={2.2} {...p}>
    <path d="M2 22l10-6 8 3" />
    <path d="M62 22l-10-6-12 3-9 6c-2 1.5-2 4 0 5.2 1.7 1 3.8.6 5.2-.6l4.8-3.8 14 12" />
    <path d="M12 16l-6 22 4 3" />
    <path d="M52 16l6 22-4 3" />
    <path d="M10 41l4.5 4c1.3 1.1 3.2 1 4.3-.3 1.1-1.3 1-3.2-.3-4.3" />
    <path d="M18.5 40.4l5 4.3c1.3 1.1 3.2 1 4.3-.3 1.1-1.3 1-3.2-.3-4.3l-4.5-3.9" />
    <path d="M27.5 44.4l2.5 2.1c1.3 1.1 3.2 1 4.3-.3 1.1-1.3 1-3.2-.3-4.3" />
    <path d="M34 42l2 1.7c1.3 1.1 3.2 1 4.3-.3 1.1-1.3 1-3.2-.3-4.3L31 31.4" />
    <path d="M54 41l-14-11.5" />
  </svg>
)
