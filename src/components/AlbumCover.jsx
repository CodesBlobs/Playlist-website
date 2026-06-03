export default function AlbumCover() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-900 to-black rounded-lg overflow-hidden shadow-2xl">
      <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor: '#1a1a2e', stopOpacity: 1}} />
            <stop offset="50%" style={{stopColor: '#16213e', stopOpacity: 1}} />
            <stop offset="100%" style={{stopColor: '#0f3460', stopOpacity: 1}} />
          </linearGradient>

          <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor: '#e94560', stopOpacity: 1}} />
            <stop offset="50%" style={{stopColor: '#ff6b6b', stopOpacity: 1}} />
            <stop offset="100%" style={{stopColor: '#feca57', stopOpacity: 1}} />
          </linearGradient>

          <radialGradient id="glowGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style={{stopColor: '#ff6b6b', stopOpacity: 0.3}} />
            <stop offset="100%" style={{stopColor: '#ff6b6b', stopOpacity: 0}} />
          </radialGradient>
        </defs>

        <rect width="500" height="500" fill="url(#bgGradient)" />

        <circle cx="100" cy="100" r="80" fill="url(#glowGradient)" />
        <circle cx="400" cy="400" r="100" fill="url(#glowGradient)" />

        <g opacity="0.1">
          <rect x="50" y="50" width="400" height="400" fill="none" stroke="white" strokeWidth="2" />
          <rect x="80" y="80" width="340" height="340" fill="none" stroke="white" strokeWidth="1" />
          <rect x="110" y="110" width="280" height="280" fill="none" stroke="white" strokeWidth="1" />
        </g>

        <circle cx="250" cy="250" r="140" fill="url(#accentGradient)" opacity="0.15" />
        <circle cx="250" cy="250" r="130" fill="none" stroke="url(#accentGradient)" strokeWidth="3" opacity="0.5" />

        <circle cx="250" cy="250" r="110" fill="none" stroke="url(#accentGradient)" strokeWidth="1" opacity="0.3" />
        <circle cx="250" cy="250" r="90" fill="none" stroke="url(#accentGradient)" strokeWidth="1" opacity="0.3" />
        <circle cx="250" cy="250" r="70" fill="none" stroke="url(#accentGradient)" strokeWidth="1" opacity="0.3" />

        <circle cx="250" cy="250" r="45" fill="url(#accentGradient)" opacity="0.8" />
        <circle cx="250" cy="250" r="35" fill="#1a1a2e" />

        <g fill="url(#accentGradient)" opacity="0.6">
          <ellipse cx="120" cy="100" rx="8" ry="12" />
          <line x1="128" y1="88" x2="128" y2="60" stroke="url(#accentGradient)" strokeWidth="2" />

          <ellipse cx="380" cy="110" rx="8" ry="12" />
          <line x1="388" y1="98" x2="388" y2="70" stroke="url(#accentGradient)" strokeWidth="2" />

          <ellipse cx="100" cy="420" rx="8" ry="12" />
          <line x1="108" y1="408" x2="108" y2="440" stroke="url(#accentGradient)" strokeWidth="2" />

          <ellipse cx="400" cy="380" rx="8" ry="12" />
          <line x1="408" y1="368" x2="408" y2="400" stroke="url(#accentGradient)" strokeWidth="2" />
        </g>

        <g stroke="url(#accentGradient)" strokeWidth="2" fill="none" opacity="0.4">
          <path d="M 80 250 Q 90 240 100 250 T 120 250" />
          <path d="M 75 280 Q 85 270 95 280 T 115 280" />
          <path d="M 80 220 Q 90 210 100 220 T 120 220" />

          <path d="M 420 250 Q 410 240 400 250 T 380 250" />
          <path d="M 425 280 Q 415 270 405 280 T 385 280" />
          <path d="M 420 220 Q 410 210 400 220 T 380 220" />
        </g>

        <g fill="url(#accentGradient)" opacity="0.3">
          <polygon points="50,50 80,50 50,80" />
          <polygon points="450,50 420,50 450,80" />
          <polygon points="50,450 80,470 50,470" />
          <polygon points="450,450 420,450 450,480" />
        </g>

        <text x="250" y="460" fontFamily="Arial, sans-serif" fontSize="24" fontWeight="bold" fill="white" textAnchor="middle" opacity="0.9">
          MY PLAYLIST
        </text>

        <text x="250" y="485" fontFamily="Arial, sans-serif" fontSize="12" fill="url(#accentGradient)" textAnchor="middle" opacity="0.7">
          17 AMAZING TRACKS
        </text>
      </svg>
    </div>
  )
}
