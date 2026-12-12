interface ServiceArtworkProps {
  iconKey: 'headset' | 'code' | 'cloud' | 'data' | 'palette';
}

export function ServiceArtwork({ iconKey }: ServiceArtworkProps) {
  switch (iconKey) {
    case 'headset':
      return (
        <svg viewBox="0 0 80 80" className="h-24 w-24 text-white drop-shadow-md" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 44v-8a24 24 0 0 1 48 0v8" />
          <rect x="10" y="42" width="11" height="18" rx="4" fill="rgba(255,255,255,0.12)" />
          <rect x="59" y="42" width="11" height="18" rx="4" fill="rgba(255,255,255,0.12)" />
          <path d="M64 60c0 7-8 10-18 10h-6" />
          <circle cx="40" cy="70" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'code':
      return (
        <svg viewBox="0 0 80 80" className="h-24 w-24 text-white drop-shadow-md" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="10" y="14" width="60" height="44" rx="6" fill="rgba(255,255,255,0.08)" />
          <path d="M10 24h60" />
          <path d="M29 36 21 43l8 7M51 36l8 7-8 7M43 34l-6 18" />
          <path d="M28 66h24" />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 80 80" className="h-24 w-24 text-white drop-shadow-md" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path
            d="M23 56a14 14 0 0 1-1.5-27.9A19 19 0 0 1 58.5 31a12 12 0 0 1-.5 25H23Z"
            fill="rgba(255,255,255,0.1)"
          />
          <path d="m31 44 6 6 13-14" />
        </svg>
      );
    case 'data':
      return (
        <svg viewBox="0 0 80 80" className="h-24 w-24 text-white drop-shadow-md" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 64V16M14 64h52" />
          <rect x="22" y="42" width="9" height="16" rx="1.5" fill="rgba(255,255,255,0.12)" />
          <rect x="37" y="30" width="9" height="28" rx="1.5" fill="rgba(255,255,255,0.16)" />
          <rect x="52" y="18" width="9" height="40" rx="1.5" fill="rgba(255,255,255,0.22)" />
          <path d="M24 32 41 20l15-6" strokeDasharray="3 3" />
        </svg>
      );
    case 'palette':
      return (
        <svg viewBox="0 0 80 80" className="h-24 w-24 text-white drop-shadow-md" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path
            d="M40 12C23.4 12 11 23.8 11 39.2 11 54.6 22.8 68 37.5 68c5.8 0 6.2-4.8 4-8.4-2.1-3.4-.8-7 5-7h10.2c7.2 0 12.3-4.7 12.3-11.6C69 23.6 56.8 12 40 12Z"
            fill="rgba(255,255,255,0.1)"
          />
          <circle cx="27" cy="35" r="3" fill="currentColor" />
          <circle cx="39" cy="25" r="3" fill="currentColor" />
          <circle cx="53" cy="30" r="3" fill="currentColor" />
        </svg>
      );
  }
}
