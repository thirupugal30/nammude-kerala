// Original vector illustrations authored for Nammude Kerala — see HomeHeroArt.tsx
// for the authorship note. Each component below is a distinct scene matching
// the page it decorates, in the project's coconut/teal/gold/cream palette.

export function RequestsArt({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1200 360" xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="Calm illustration of a Kerala community lane with houses and palm trees" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="skyReq" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b6b4a" /><stop offset="100%" stopColor="#fff8ea" />
        </linearGradient>
      </defs>
      <rect width="1200" height="360" fill="url(#skyReq)" />
      <rect x="0" y="260" width="1200" height="100" fill="#e9dcbb" />
      {[120, 320, 560, 820, 1040].map((x, i) => (
        <g key={x} transform={`translate(${x},200)`}>
          <rect x="-40" y="0" width="80" height="60" rx="6" fill={i % 2 === 0 ? "#0b6b4a" : "#0d8b73"} />
          <path d={`M-48 0 L0 -35 L48 0 Z`} fill="#063b2c" />
          <rect x="-10" y="25" width="20" height="35" fill="#fff8ea" opacity="0.85" />
        </g>
      ))}
      <g transform="translate(950,120)">
        <path d="M20 0 C10 60 10 140 20 180" stroke="#063b2c" strokeWidth="8" fill="none" strokeLinecap="round" />
        {[-50, -20, 10, 40].map((dx) => (
          <path key={dx} d={`M20 10 Q ${20 + dx} -5 ${20 + dx * 1.5} 15`} stroke="#0b6b4a" strokeWidth="6" fill="none" strokeLinecap="round" />
        ))}
      </g>
    </svg>
  );
}

export function VolunteerArt({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1200 360" xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="Illustration of young volunteers helping in a Kerala neighbourhood" preserveAspectRatio="xMidYMid slice">
      <rect width="1200" height="360" fill="#fff8ea" />
      <rect y="280" width="1200" height="80" fill="#f6ecd6" />
      <circle cx="1080" cy="90" r="55" fill="#d9a441" opacity="0.5" />
      {[
        { x: 380, c: "#0b6b4a" },
        { x: 480, c: "#0d8b73" },
        { x: 600, c: "#a97c26" },
      ].map((p, i) => (
        <g key={p.x} transform={`translate(${p.x},${170 + (i % 2) * 10})`}>
          <circle cx="0" cy="0" r="24" fill="#063b2c" opacity="0.9" />
          <path d="M-28 40 Q0 10 28 40 L 24 110 Q0 130 -24 110 Z" fill={p.c} />
        </g>
      ))}
      <g transform="translate(480,150)">
        <path d="M-40 20 Q0 -20 40 20" stroke="#d9a441" strokeWidth="6" fill="none" strokeLinecap="round" />
      </g>
      <path d="M0 300 Q 300 260 600 300 T 1200 300" stroke="#0b6b4a" strokeWidth="3" opacity="0.3" fill="none" />
    </svg>
  );
}

export function CommunityArt({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1200 360" xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="Illustration of a Kerala community gathering with lanterns" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="glowComm" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#0d8b73" /><stop offset="100%" stopColor="#063b2c" />
        </radialGradient>
      </defs>
      <rect width="1200" height="360" fill="url(#glowComm)" />
      {[200, 400, 600, 800, 1000].map((x, i) => (
        <g key={x} transform={`translate(${x},${240 - (i % 2) * 20})`}>
          <line x1="0" y1="0" x2="0" y2="60" stroke="#d9a441" strokeWidth="2" />
          <circle cx="0" cy="0" r="14" fill="#d9a441" opacity="0.9" />
          <circle cx="0" cy="0" r="26" fill="#d9a441" opacity="0.15" />
        </g>
      ))}
      {[300, 500, 700, 900].map((x) => (
        <path key={x} d={`M${x - 20} 300 Q ${x} 250 ${x + 20} 300 L ${x + 16} 320 Q ${x} 340 ${x - 16} 320 Z`} fill="#fff8ea" opacity="0.85" />
      ))}
      <path d="M0 320 Q 300 290 600 320 T 1200 320" stroke="#d9a441" strokeOpacity="0.3" strokeWidth="2" fill="none" />
    </svg>
  );
}

export function MapArt({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1200 360" xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="Stylised map atmosphere of the Kerala coastline" preserveAspectRatio="xMidYMid slice">
      <rect width="1200" height="360" fill="#eef6f2" />
      <path d="M420 0 C 480 60 460 140 520 200 C 580 260 560 320 620 360 L 1200 360 L 1200 0 Z" fill="#d3e9de" />
      <path d="M420 0 C 480 60 460 140 520 200 C 580 260 560 320 620 360" fill="none" stroke="#0b6b4a" strokeWidth="4" />
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={i} x1={i * 150} y1="0" x2={i * 150} y2="360" stroke="#0b6b4a" strokeOpacity="0.08" strokeWidth="1" />
      ))}
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1="0" y1={i * 90} x2="1200" y2={i * 90} stroke="#0b6b4a" strokeOpacity="0.08" strokeWidth="1" />
      ))}
      {[[500, 120], [560, 220], [700, 90], [780, 260]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x},${y})`}>
          <circle r="8" fill="#b63a3a" />
          <circle r="16" fill="#b63a3a" opacity="0.15" />
        </g>
      ))}
    </svg>
  );
}

export function ProfileArt({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="Subtle botanical palm-leaf pattern" preserveAspectRatio="xMidYMid slice">
      <rect width="800" height="400" fill="#fff8ea" />
      {Array.from({ length: 6 }).map((_, i) => (
        <g key={i} transform={`translate(${i * 150 - 40}, ${(i % 2) * 60 - 30}) rotate(${i * 12})`} opacity="0.12">
          <path d="M0 0 C 40 -60 120 -60 160 0 C 120 20 40 20 0 0 Z" fill="#0b6b4a" />
        </g>
      ))}
    </svg>
  );
}

export function AdminHeroArt({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1200 500" xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="Premium dark illustration of the Kerala backwaters at night" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="nightAdmin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#031f17" /><stop offset="100%" stopColor="#063b2c" />
        </linearGradient>
      </defs>
      <rect width="1200" height="500" fill="url(#nightAdmin)" />
      <circle cx="1000" cy="110" r="46" fill="#f6ecd6" opacity="0.9" />
      {Array.from({ length: 40 }).map((_, i) => (
        <circle key={i} cx={(i * 71) % 1200} cy={(i * 53) % 260} r="1.4" fill="#fff8ea" opacity="0.5" />
      ))}
      <path d="M0 380 Q 300 340 600 380 T 1200 380 V500 H0 Z" fill="#0b6b4a" opacity="0.25" />
      <g transform="translate(560,340)" opacity="0.8">
        <path d="M0 60 Q 200 90 400 60 L 380 90 Q 200 115 20 90 Z" fill="#0d8b73" opacity="0.6" />
      </g>
    </svg>
  );
}

export function ErrorMonsoonArt({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="Artistic illustration of a Kerala monsoon scene" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="monsoon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b6b4a" /><stop offset="100%" stopColor="#0d8b73" />
        </linearGradient>
      </defs>
      <rect width="800" height="400" fill="url(#monsoon)" />
      {Array.from({ length: 26 }).map((_, i) => (
        <line key={i} x1={(i * 37) % 800} y1={(i * 19) % 200} x2={(i * 37) % 800 - 14} y2={((i * 19) % 200) + 30}
          stroke="#fff8ea" strokeOpacity="0.35" strokeWidth="2" />
      ))}
      <path d="M0 300 Q 200 260 400 300 T 800 300 V400 H0 Z" fill="#063b2c" opacity="0.6" />
    </svg>
  );
}

export function AuthArt({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 800 900" xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="Subtle backwater and coconut silhouette artwork" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="authGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b6b4a" /><stop offset="100%" stopColor="#063b2c" />
        </linearGradient>
      </defs>
      <rect width="800" height="900" fill="url(#authGrad)" />
      <circle cx="600" cy="200" r="90" fill="#d9a441" opacity="0.5" />
      <g transform="translate(150,300)" opacity="0.85">
        <path d="M30 0 C15 100 15 260 30 340" stroke="#031f17" strokeWidth="14" fill="none" strokeLinecap="round" />
        {[-90, -50, -10, 30, 70].map((dx) => (
          <path key={dx} d={`M30 20 Q ${30 + dx} -10 ${30 + dx * 1.5} 30`} stroke="#0d8b73" strokeWidth="10" fill="none" strokeLinecap="round" />
        ))}
      </g>
      <path d="M0 620 Q 200 580 400 620 T 800 620 V900 H0 Z" fill="#031f17" opacity="0.55" />
      {[660, 700, 740].map((y, i) => (
        <path key={y} d={`M0 ${y} Q 200 ${y - 10} 400 ${y} T 800 ${y}`} stroke="#d9a441" strokeOpacity={0.2 - i * 0.05} strokeWidth="2" fill="none" />
      ))}
    </svg>
  );
}

export function EmptyStateArt({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <ellipse cx="150" cy="190" rx="110" ry="14" fill="#f6ecd6" />
      <path d="M150 40 C 130 90 130 140 150 170 C 170 140 170 90 150 40 Z" fill="#d3e9de" stroke="#0b6b4a" strokeWidth="3" />
      <path d="M150 60 C 140 95 140 130 150 150" stroke="#0b6b4a" strokeWidth="2" fill="none" opacity="0.5" />
      <circle cx="150" cy="105" r="4" fill="#d9a441" />
    </svg>
  );
}
