export function SupportPilotLogo({ theme = 'dark', size = 28 }) {
  const isDark = theme === 'dark';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={isDark ? 'sp-logo sp-logo--dark' : 'sp-logo sp-logo--light'}
    >
      <defs>
        <radialGradient id="spBodyDark" cx="40%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#3B4254" />
          <stop offset="65%" stopColor="#1E222D" />
          <stop offset="100%" stopColor="#11131A" />
        </radialGradient>
        <radialGradient id="spBodyLight" cx="40%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="70%" stopColor="#F3ECE1" />
          <stop offset="100%" stopColor="#DFD5C5" />
        </radialGradient>
        <filter id="spEyeGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Main cloud/mascot body */}
      <path
        d="M50 14C40 14 33 20 31 27C21 28 14 36 14 46C14 55 20 62 28 64C30 71 36 75 44 75H56C64 75 70 71 72 64C80 62 86 55 86 46C86 36 79 28 69 27C67 20 60 14 50 14Z"
        fill={isDark ? 'url(#spBodyDark)' : 'url(#spBodyLight)'}
      />

      {/* Bottom pill base */}
      <rect
        x="36"
        y="80"
        width="28"
        height="9"
        rx="4.5"
        fill={isDark ? 'url(#spBodyDark)' : 'url(#spBodyLight)'}
      />

      {/* Eyes */}
      <g
        className="sp-logo-eyes"
        filter={isDark ? 'url(#spEyeGlow)' : undefined}
      >
        <rect
          className="sp-logo-eye"
          x="38"
          y="39"
          width="7.5"
          height="17"
          rx="3.75"
          fill={isDark ? '#FFF6DC' : '#2C2A27'}
        />
        <rect
          className="sp-logo-eye"
          x="54.5"
          y="39"
          width="7.5"
          height="17"
          rx="3.75"
          fill={isDark ? '#FFF6DC' : '#2C2A27'}
        />
      </g>
    </svg>
  );
}
