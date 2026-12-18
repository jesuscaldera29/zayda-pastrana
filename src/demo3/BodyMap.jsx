import { ZONES } from './demo3Data'

const SHAPES = {
  cabeza: <circle cx="120" cy="56" r="42" />,
  hombros: (
    <>
      <ellipse cx="80" cy="134" rx="26" ry="16" />
      <ellipse cx="160" cy="134" rx="26" ry="16" />
    </>
  ),
  garganta: <ellipse cx="120" cy="106" rx="20" ry="14" />,
  pecho: <ellipse cx="120" cy="168" rx="32" ry="28" />,
  estomago: <ellipse cx="120" cy="228" rx="34" ry="30" />,
}

export default function BodyMap({ selected, onToggle }) {
  return (
    <svg
      viewBox="0 0 240 420"
      role="group"
      aria-label="Mapa del cuerpo. Toca las zonas donde sientes tensión o molestia."
      className="w-full h-full max-h-[48dvh] lg:max-h-[60dvh]"
    >
      {/* Silhouette */}
      <g
        fill="rgba(255,255,255,0.05)"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.5"
      >
        <circle cx="120" cy="56" r="32" />
        <rect x="108" y="86" width="24" height="28" rx="10" />
        <path d="M78 126 C78 116 92 112 106 112 L134 112 C148 112 162 116 162 126 L168 252 C168 264 160 270 150 270 L90 270 C80 270 72 264 72 252 Z" />
      </g>
      <g
        fill="none"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="16"
        strokeLinecap="round"
      >
        <path d="M74 134 C56 156 50 200 48 244" />
        <path d="M166 134 C184 156 190 200 192 244" />
        <path d="M104 272 L100 404" />
        <path d="M136 272 L140 404" />
      </g>

      {/* Tappable zones */}
      {ZONES.map((zone) => {
        const isSelected = selected.includes(zone.id)
        return (
          <g
            key={zone.id}
            role="button"
            tabIndex={0}
            aria-pressed={isSelected}
            aria-label={zone.label}
            onClick={() => onToggle(zone.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onToggle(zone.id)
              }
            }}
            className="cursor-pointer outline-none"
            style={{
              fill: isSelected ? 'rgba(233,183,124,0.42)' : 'rgba(233,183,124,0.06)',
              stroke: isSelected ? '#E9B77C' : 'rgba(233,183,124,0.55)',
              strokeWidth: isSelected ? 2 : 1.4,
              strokeDasharray: isSelected ? '0' : '3 4',
              transition: 'fill 300ms ease, stroke 300ms ease',
            }}
          >
            {SHAPES[zone.id]}
          </g>
        )
      })}
    </svg>
  )
}
