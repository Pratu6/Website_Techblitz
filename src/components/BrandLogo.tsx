interface BrandLogoProps {
  size?: number;
  showWordmark?: boolean;
}

export function BrandLogo({ size = 36, showWordmark = true }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      {/* Mature Geometric TB Monogram Crest for TechBlitz Systems Pvt. Ltd. */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="tbCrestBg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#14183d" />
            <stop offset="1" stopColor="#070918" />
          </linearGradient>
          <linearGradient id="tbCrestBorder" x1="2" y1="2" x2="46" y2="46" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8b5cf6" />
            <stop offset="0.55" stopColor="#ff0a5c" />
            <stop offset="1" stopColor="#38bdf8" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="tbAccentSlash" x1="22" y1="18" x2="36" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ff0a5c" />
            <stop offset="1" stopColor="#a855f7" />
          </linearGradient>
        </defs>

        {/* Architectural Chamfered Crest */}
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="10"
          fill="url(#tbCrestBg)"
          stroke="url(#tbCrestBorder)"
          strokeWidth="1.5"
        />

        {/* Subtle Inner Precision Frame */}
        <rect
          x="5.5"
          y="5.5"
          width="37"
          height="37"
          rx="7"
          stroke="#ffffff"
          strokeOpacity="0.07"
          strokeWidth="1"
        />

        {/* Geometric "T" Initial */}
        <path
          d="M9.5 13.5H24.5L22.6 17.5H19V34.5H14.6V17.5H9.5V13.5Z"
          fill="#FFFFFF"
        />

        {/* Geometric "B" Initial (Even-Odd Precision Cutouts) */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M24.2 13.5H32.6C36.2 13.5 38.2 15.4 38.2 18.6C38.2 21 36.8 22.7 34.4 23.4C37.1 24.1 38.7 26.1 38.7 29.1C38.7 32.6 36.4 34.5 32.3 34.5H24.2V13.5ZM28.3 17.1V21.7H31.8C33.3 21.7 34.1 20.8 34.1 19.4C34.1 17.9 33.3 17.1 31.8 17.1H28.3ZM28.3 25.3V30.9H32C33.7 30.9 34.5 29.9 34.5 28.1C34.5 26.3 33.7 25.3 32 25.3H28.3Z"
          fill="#E2E8F0"
        />

        {/* Precision Magenta-Violet Central Bridge / Blitz Slash */}
        <path
          d="M19 23.5H24.2L26.8 21.6V25.4L24.2 25.4H19V23.5Z"
          fill="url(#tbAccentSlash)"
        />
      </svg>

      {showWordmark && (
        <span className="font-display text-lg font-bold tracking-tight text-white">
          TechBlitz <span className="amdocs-gradient-text">Systems</span>
        </span>
      )}
    </span>
  );
}
