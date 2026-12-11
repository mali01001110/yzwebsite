/** The site mark: a planet ring around a "Y". Original geometry, no third-party logo. */
export function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 40 40" width="40" height="40" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="brand-mark-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgb(177, 138, 255)" />
          <stop offset="100%" stopColor="rgb(128, 59, 255)" />
        </linearGradient>
      </defs>
      <path d="M20 3 L36 32 L4 32 Z" fill="none" stroke="url(#brand-mark-gradient)" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M13 14 L20 23 L27 14 M20 23 L20 30" fill="none" stroke="url(#brand-mark-gradient)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="20" cy="24" rx="17" ry="5" fill="none" stroke="rgb(0, 229, 255)" strokeOpacity="0.55" strokeWidth="1.2" transform="rotate(-14 20 24)" />
    </svg>
  )
}
