// Original vector illustration authored for Nammude Kerala. No third-party
// imagery is used anywhere in this app — every background is hand-built SVG
// in the project's own coconut/teal/gold palette (see docs/UI-DESIGN-SYSTEM.md
// and docs/IMAGE-GENERATION-PROMPTS.md for the art direction brief behind each).
export function HomeHeroArt({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 500"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration of Kerala backwaters at dusk with coconut palms and a traditional houseboat"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="skyHome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b3d2c" />
          <stop offset="55%" stopColor="#0d8b73" />
          <stop offset="100%" stopColor="#d9a441" />
        </linearGradient>
        <linearGradient id="waterHome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#063b2c" />
          <stop offset="100%" stopColor="#031f17" />
        </linearGradient>
      </defs>
      <rect width="1200" height="500" fill="url(#skyHome)" />
      <circle cx="980" cy="140" r="70" fill="#f6ecd6" opacity="0.85" />
      <rect x="0" y="320" width="1200" height="180" fill="url(#waterHome)" />
      {/* water ripples */}
      {[360, 400, 440, 470].map((y, i) => (
        <path
          key={y}
          d={`M0 ${y} Q 100 ${y - 8} 200 ${y} T 400 ${y} T 600 ${y} T 800 ${y} T 1000 ${y} T 1200 ${y}`}
          stroke="#0d8b73"
          strokeOpacity={0.25 - i * 0.04}
          strokeWidth="3"
          fill="none"
        />
      ))}
      {/* coconut palms, left */}
      <g transform="translate(60,150)">
        <path d="M20 0 C10 60 10 140 20 180" stroke="#063b2c" strokeWidth="10" fill="none" strokeLinecap="round" />
        {[-70, -40, -10, 20, 50].map((dx) => (
          <path
            key={dx}
            d={`M20 10 Q ${20 + dx} ${dx < 0 ? -10 : -5} ${20 + dx * 1.6} 20`}
            stroke="#0b6b4a"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
          />
        ))}
      </g>
      <g transform="translate(150,190) scale(0.8)">
        <path d="M20 0 C10 60 10 140 20 180" stroke="#063b2c" strokeWidth="9" fill="none" strokeLinecap="round" />
        {[-60, -30, 0, 30, 55].map((dx) => (
          <path
            key={dx}
            d={`M20 10 Q ${20 + dx} ${dx < 0 ? -8 : -3} ${20 + dx * 1.6} 18`}
            stroke="#0b6b4a"
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
          />
        ))}
      </g>
      {/* houseboat silhouette */}
      <g transform="translate(620,300)">
        <path d="M0 60 Q 200 90 400 60 L 380 90 Q 200 115 20 90 Z" fill="#063b2c" />
        <path d="M40 60 Q 60 -10 200 -10 Q 340 -10 360 60 Z" fill="#0b6b4a" opacity="0.9" />
        <g stroke="#d9a441" strokeWidth="2" opacity="0.6">
          <path d="M60 55 Q 200 30 340 55" fill="none" />
          <path d="M70 40 Q 200 15 330 40" fill="none" />
        </g>
      </g>
      {/* distant hills */}
      <path d="M0 330 Q 150 300 300 330 T 600 330 T 900 330 T 1200 330 V500 H0 Z" fill="#0b6b4a" opacity="0.15" />
    </svg>
  );
}
