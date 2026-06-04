import { useState, useEffect } from 'react'
import { ATTACK_ORIGINS } from '../../data/threats'

// Ecuador target coordinates on SVG map
const ECUADOR = { x: 22, y: 56 }

// Map dots for major cities/targets
const MAP_NODES = [
  { x: 22, y: 56, label: 'Ecuador', isTarget: true },
  { x: 25, y: 46, label: 'Colombia', isTarget: false },
  { x: 20, y: 52, label: 'Perú', isTarget: false },
  { x: 45, y: 30, label: 'USA', isTarget: false },
  { x: 50, y: 45, label: 'Brasil', isTarget: false },
]

function AttackLine({ from, to, color, duration = 2, id }) {
  return (
    <g>
      <line
        x1={`${from.x}%`} y1={`${from.y}%`}
        x2={`${to.x}%`} y2={`${to.y}%`}
        stroke={color} strokeWidth="1" strokeOpacity="0.4"
        strokeDasharray="4 2"
      />
      <circle r="3" fill={color} opacity="0.9">
        <animateMotion
          dur={`${duration}s`}
          repeatCount="indefinite"
          path={`M ${from.x * 4},${from.y * 2.8} L ${to.x * 4},${to.y * 2.8}`}
        />
      </circle>
    </g>
  )
}

export default function ThreatMapSVG({ threats }) {
  const [activeAttacks, setActiveAttacks] = useState([])
  const [pulseScale, setPulseScale] = useState(1)

  useEffect(() => {
    if (threats.length === 0) return
    // Map recent threats to attack lines
    const recent = threats.slice(0, 6).map((t, i) => {
      const origin = ATTACK_ORIGINS.find(a => a.country === t.origin) || ATTACK_ORIGINS[i % ATTACK_ORIGINS.length]
      return {
        id: t.id,
        from: { x: origin.x, y: origin.y },
        to: ECUADOR,
        color: t.blocked ? '#00d4ff' : '#ff2d55',
        duration: 1.5 + Math.random() * 2,
        typeIcon: t.typeIcon,
        country: t.origin,
      }
    })
    setActiveAttacks(recent)
  }, [threats])

  return (
    <div className="relative w-full" style={{ height: '280px' }}>
      {/* World map background using CSS grid pattern */}
      <svg
        viewBox="0 0 400 280"
        className="w-full h-full"
        style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}
      >
        {/* Grid */}
        <defs>
          <pattern id="grid" width="20" height="14" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 14" fill="none" stroke="rgba(0,212,255,0.05)" strokeWidth="0.5"/>
          </pattern>
          <radialGradient id="targetGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.4"/>
            <stop offset="100%" stopColor="#00d4ff" stopOpacity="0"/>
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <rect width="400" height="280" fill="url(#grid)"/>
        
        {/* Continents - simplified shapes */}
        {/* North America */}
        <path d="M 40,40 Q 100,30 120,60 Q 130,90 110,110 Q 80,130 50,120 Q 20,110 30,70 Z" fill="rgba(0,212,255,0.06)" stroke="rgba(0,212,255,0.15)" strokeWidth="0.5"/>
        {/* South America */}
        <path d="M 60,140 Q 100,135 110,160 Q 115,200 100,230 Q 80,250 60,240 Q 40,220 45,190 Q 40,165 60,140 Z" fill="rgba(0,212,255,0.06)" stroke="rgba(0,212,255,0.15)" strokeWidth="0.5"/>
        {/* Europe */}
        <path d="M 185,40 Q 230,35 240,55 Q 240,75 220,80 Q 200,78 190,65 Q 182,55 185,40 Z" fill="rgba(0,212,255,0.06)" stroke="rgba(0,212,255,0.15)" strokeWidth="0.5"/>
        {/* Africa */}
        <path d="M 190,90 Q 230,85 240,120 Q 245,160 220,190 Q 195,200 185,175 Q 175,145 180,115 Q 182,95 190,90 Z" fill="rgba(0,212,255,0.06)" stroke="rgba(0,212,255,0.15)" strokeWidth="0.5"/>
        {/* Asia */}
        <path d="M 250,30 Q 360,25 380,55 Q 390,90 370,110 Q 340,125 300,120 Q 260,110 250,85 Q 243,60 250,30 Z" fill="rgba(0,212,255,0.06)" stroke="rgba(0,212,255,0.15)" strokeWidth="0.5"/>
        {/* Australia */}
        <path d="M 320,170 Q 370,165 380,195 Q 380,220 355,225 Q 325,225 315,200 Q 310,180 320,170 Z" fill="rgba(0,212,255,0.06)" stroke="rgba(0,212,255,0.15)" strokeWidth="0.5"/>

        {/* Attack lines */}
        {activeAttacks.map((attack) => (
          <g key={attack.id}>
            <line
              x1={`${attack.from.x * 4}`} y1={`${attack.from.y * 2.8}`}
              x2={`${ECUADOR.x * 4}`} y2={`${ECUADOR.y * 2.8}`}
              stroke={attack.color} strokeWidth="1" strokeOpacity="0.5"
              strokeDasharray="6 3"
            />
            <circle cx={attack.from.x * 4} cy={attack.from.y * 2.8} r="3" fill={attack.color} opacity="0.8" filter="url(#glow)">
              <animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="0.8;0.4;0.8" dur="2s" repeatCount="indefinite"/>
            </circle>
            {/* Moving dot */}
            <circle r="2.5" fill={attack.color} filter="url(#glow)">
              <animateMotion
                dur={`${attack.duration}s`}
                repeatCount="indefinite"
                path={`M ${attack.from.x * 4},${attack.from.y * 2.8} C ${(attack.from.x + ECUADOR.x) * 2},${(attack.from.y) * 2.8} ${(attack.from.x + ECUADOR.x) * 2},${(ECUADOR.y) * 2.8} ${ECUADOR.x * 4},${ECUADOR.y * 2.8}`}
              />
            </circle>
          </g>
        ))}

        {/* Ecuador target */}
        <circle cx={ECUADOR.x * 4} cy={ECUADOR.y * 2.8} r="20" fill="url(#targetGlow)">
          <animate attributeName="r" values="15;25;15" dur="3s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.6;0.2;0.6" dur="3s" repeatCount="indefinite"/>
        </circle>
        <circle cx={ECUADOR.x * 4} cy={ECUADOR.y * 2.8} r="6" fill="#00d4ff" opacity="0.9" filter="url(#glow)"/>
        <circle cx={ECUADOR.x * 4} cy={ECUADOR.y * 2.8} r="3" fill="#fff"/>
        
        {/* Ecuador label */}
        <text x={ECUADOR.x * 4 + 10} y={ECUADOR.y * 2.8 + 4} fill="#00d4ff" fontSize="9" fontFamily="monospace">
          🛡 Ecuador
        </text>

        {/* Origin labels */}
        {activeAttacks.slice(0, 5).map((attack, i) => (
          <text key={i} x={attack.from.x * 4 - 10} y={attack.from.y * 2.8 - 8} fill="#ff2d55" fontSize="8" fontFamily="monospace" opacity="0.8">
            {attack.country}
          </text>
        ))}
      </svg>

      {/* Stats overlay */}
      <div className="absolute bottom-3 left-3 flex gap-3">
        <div className="px-3 py-1.5 rounded-lg text-xs font-mono" style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(0,212,255,0.2)' }}>
          <span className="text-[#4a6a8a]">Ataques activos: </span>
          <span className="text-[#ff2d55] font-bold">{activeAttacks.length}</span>
        </div>
        <div className="px-3 py-1.5 rounded-lg text-xs font-mono" style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(0,212,255,0.2)' }}>
          <span className="text-[#4a6a8a]">Bloqueados: </span>
          <span className="text-[#00ff88] font-bold">{activeAttacks.filter(a => a.color === '#00d4ff').length}</span>
        </div>
      </div>
    </div>
  )
}
