import type { ServiceArt } from '@/data/services'

/**
 * Иллюстрации нарисованы векторно и не являются фотографиями компании.
 * Когда владелец пришлёт собственные фото — замените их в Hero и ServiceCard.
 */

const AMBER = 'var(--color-amber)'

function gearPath(cx: number, cy: number, rOut: number, rIn: number, teeth: number): string {
  const pts: string[] = []
  const step = (Math.PI * 2) / teeth
  for (let i = 0; i < teeth; i++) {
    const a = i * step
    const f = [
      [rIn, a - step * 0.28],
      [rOut, a - step * 0.16],
      [rOut, a + step * 0.16],
      [rIn, a + step * 0.28],
    ]
    for (const [r, ang] of f) {
      pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`)
    }
  }
  return `M${pts.join('L')}Z`
}

function Wheel({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="58" fill="#0d0d0f" stroke="#4a4c53" strokeWidth="2" />
      <circle cx={cx} cy={cy} r="40" fill="none" stroke={AMBER} strokeWidth="2.5" />
      <g style={{ transformOrigin: `${cx}px ${cy}px`, animation: 'spin-slow 14s linear infinite' }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={cx + 36 * Math.cos((i * Math.PI * 2) / 5)}
            y2={cy + 36 * Math.sin((i * Math.PI * 2) / 5)}
            stroke="#8b8d95"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ))}
      </g>
      <circle cx={cx} cy={cy} r="9" fill={AMBER} />
    </g>
  )
}

/** Техническая иллюстрация автомобиля (обобщённый силуэт, не конкретная модель). */
export function HeroCar({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 420"
      role="img"
      aria-label="Иллюстрация: чертёж автомобиля"
      className={className}
    >
      <defs>
        <linearGradient id="hc-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a2b30" />
          <stop offset="1" stopColor="#131315" />
        </linearGradient>
        <radialGradient id="hc-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor={AMBER} stopOpacity="0.5" />
          <stop offset="1" stopColor={AMBER} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hc-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a3c44" />
          <stop offset="1" stopColor="#15161a" />
        </linearGradient>
      </defs>

      <ellipse cx="400" cy="362" rx="360" ry="22" fill="url(#hc-glow)" />
      <line x1="20" y1="350" x2="780" y2="350" stroke="#3a3b40" strokeWidth="1.5" strokeDasharray="6 8" />

      {/* кузов */}
      <path
        d="M55 292 L58 248 Q62 232 90 226 L230 205 L290 150 Q310 135 345 135 L505 135 Q540 137 565 160 L620 205 L700 218 Q740 228 745 262 L748 292 L656 292 A66 66 0 0 0 524 292 L276 292 A66 66 0 0 0 144 292 Z"
        fill="url(#hc-body)"
        stroke="#7b7d85"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* стёкла */}
      <path d="M303 156 L274 203 L424 203 L424 148 Q330 146 303 156Z" fill="url(#hc-glass)" stroke="#6b6d75" strokeWidth="2" />
      <path d="M442 148 L442 203 L592 203 L551 161 Q540 150 520 148Z" fill="url(#hc-glass)" stroke="#6b6d75" strokeWidth="2" />
      {/* линии кузова */}
      <path d="M430 150 L430 292" stroke="#4a4c53" strokeWidth="2" />
      <path d="M90 250 L700 250" stroke={AMBER} strokeWidth="2" strokeOpacity="0.85" strokeDasharray="14 10" style={{ animation: 'dash-flow 9s linear infinite' }} />
      <rect x="448" y="222" width="42" height="7" rx="3.5" fill="#5a5c64" />
      <rect x="352" y="222" width="42" height="7" rx="3.5" fill="#5a5c64" />
      {/* фары */}
      <path d="M706 232 L742 240 L742 256 L712 252Z" fill={AMBER} />
      <circle cx="728" cy="246" r="26" fill="url(#hc-glow)" />
      <path d="M58 244 L88 240 L88 258 L58 262Z" fill="#c0392b" opacity="0.85" />

      <Wheel cx={210} cy={292} />
      <Wheel cx={590} cy={292} />

      {/* размерные линии */}
      <g stroke="#6b6d75" strokeWidth="1.2" fill="none">
        <path d="M55 388 H748" />
        <path d="M55 380 V396 M748 380 V396" />
        <path d="M210 372 V396 M590 372 V396" />
      </g>
      <g fontFamily="var(--font-display)" fontSize="11" fill="#8b8d95" letterSpacing="2">
        <text x="400" y="408" textAnchor="middle">
          ИЛЛЮСТРАЦИЯ
        </text>
      </g>
      {/* метки-узлы */}
      <g>
        {[
          [345, 100, 'A'],
          [210, 214, 'B'],
          [650, 176, 'C'],
        ].map(([x, y, t]) => (
          <g key={t as string}>
            <circle cx={x as number} cy={y as number} r="5" fill={AMBER} />
            <circle
              cx={x as number}
              cy={y as number}
              r="5"
              fill="none"
              stroke={AMBER}
              style={{
                transformOrigin: `${x}px ${y}px`,
                animation: 'pulse-ring 2.8s ease-out infinite',
              }}
            />
            <line x1={x as number} y1={(y as number) + 6} x2={x as number} y2={(y as number) + 28} stroke={AMBER} strokeOpacity="0.5" />
          </g>
        ))}
      </g>
    </svg>
  )
}

/** Иллюстрации для карточек услуг. */
export function ServiceArtwork({ art, className = '' }: { art: ServiceArt; className?: string }) {
  return (
    <svg viewBox="0 0 400 280" aria-hidden="true" className={className} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`sa-bg-${art}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#202125" />
          <stop offset="1" stopColor="#0f0f11" />
        </linearGradient>
        <radialGradient id={`sa-glow-${art}`} cx="50%" cy="50%" r="55%">
          <stop offset="0" stopColor={AMBER} stopOpacity="0.28" />
          <stop offset="1" stopColor={AMBER} stopOpacity="0" />
        </radialGradient>
        <pattern id={`sa-grid-${art}`} width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="#fff" strokeOpacity="0.045" />
        </pattern>
      </defs>
      <rect width="400" height="280" fill={`url(#sa-bg-${art})`} />
      <rect width="400" height="280" fill={`url(#sa-grid-${art})`} />
      <circle cx="200" cy="140" r="150" fill={`url(#sa-glow-${art})`} />

      {art === 'service' && (
        <g>
          <path d={gearPath(170, 140, 92, 74, 12)} fill="#17181b" stroke="#7b7d85" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="170" cy="140" r="46" fill="none" stroke={AMBER} strokeWidth="3" />
          <circle cx="170" cy="140" r="14" fill={AMBER} />
          <path d={gearPath(288, 84, 46, 36, 9)} fill="#17181b" stroke="#7b7d85" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="288" cy="84" r="14" fill="none" stroke="#7b7d85" strokeWidth="2" />
          <g transform="rotate(-38 300 200)">
            <rect x="248" y="192" width="112" height="16" rx="8" fill="#2c2d32" stroke="#8b8d95" strokeWidth="2" />
            <circle cx="248" cy="200" r="20" fill="none" stroke={AMBER} strokeWidth="5" strokeDasharray="90 40" />
          </g>
        </g>
      )}

      {art === 'equipment' && (
        <g>
          <rect x="130" y="80" width="140" height="120" rx="12" fill="#17181b" stroke="#7b7d85" strokeWidth="2.5" />
          <rect x="158" y="106" width="84" height="68" rx="6" fill="none" stroke={AMBER} strokeWidth="3" />
          <circle cx="200" cy="140" r="12" fill={AMBER} />
          {[100, 140, 180].map((y) => (
            <g key={y} stroke="#7b7d85" strokeWidth="2.2" fill="none">
              <path d={`M130 ${y} H90 L72 ${y - 16} H40`} />
              <path d={`M270 ${y} H310 L328 ${y + 16} H360`} />
            </g>
          ))}
          {[[40, 84], [40, 120], [360, 124], [360, 164]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill={AMBER} />
          ))}
          <path d="M150 222 Q200 250 250 222" fill="none" stroke={AMBER} strokeWidth="3" strokeLinecap="round" />
          <path d="M126 214 Q200 270 274 214" fill="none" stroke={AMBER} strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {art === 'parts' && (
        <g>
          <circle cx="200" cy="140" r="104" fill="#17181b" stroke="#7b7d85" strokeWidth="2.5" />
          <circle cx="200" cy="140" r="80" fill="none" stroke="#3a3b40" strokeWidth="1.5" />
          <circle cx="200" cy="140" r="38" fill="#0f0f11" stroke="#7b7d85" strokeWidth="2.5" />
          {Array.from({ length: 5 }).map((_, i) => {
            const a = (i * Math.PI * 2) / 5 - Math.PI / 2
            return <circle key={i} cx={200 + 22 * Math.cos(a)} cy={140 + 22 * Math.sin(a)} r="5" fill="none" stroke={AMBER} strokeWidth="2.5" />
          })}
          {Array.from({ length: 16 }).map((_, i) => {
            const a = (i * Math.PI * 2) / 16
            return <circle key={i} cx={200 + 62 * Math.cos(a)} cy={140 + 62 * Math.sin(a)} r="4.5" fill="#0f0f11" stroke="#555760" strokeWidth="1.5" />
          })}
          <path d="M268 62 A104 104 0 0 1 304 140" fill="none" stroke={AMBER} strokeWidth="16" strokeLinecap="butt" opacity="0.95" />
          <path d="M268 62 A104 104 0 0 1 304 140" fill="none" stroke="#0a0a0b" strokeWidth="3" strokeDasharray="4 10" />
        </g>
      )}
    </svg>
  )
}
