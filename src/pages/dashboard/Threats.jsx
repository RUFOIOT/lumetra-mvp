import { useState, useEffect } from 'react'
import { AlertTriangle, Filter, RefreshCw, ChevronDown, Shield, Clock } from 'lucide-react'
import { generateThreat, THREAT_TYPES, SEVERITY } from '../../data/threats'

export default function Threats() {
  const [threats, setThreats] = useState([])
  const [filter, setFilter] = useState('ALL')
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const initial = Array.from({ length: 20 }, () => generateThreat())
    setThreats(initial)
    const iv = setInterval(() => {
      if (!paused) setThreats(prev => [generateThreat(), ...prev.slice(0, 99)])
    }, 1500)
    return () => clearInterval(iv)
  }, [paused])

  const filtered = filter === 'ALL' ? threats : threats.filter(t => t.severity === filter)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Centro de Amenazas</h1>
          <p className="text-[#4a6a8a] text-sm">Feed en tiempo real · {threats.length} amenazas registradas</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setPaused(!paused)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-all"
            style={{ background: paused ? 'rgba(255,184,0,0.1)' : 'rgba(0,255,136,0.1)', color: paused ? '#ffb800' : '#00ff88', border: `1px solid ${paused ? '#ffb80040' : '#00ff8840'}` }}>
            {paused ? '▶ Reanudar' : '⏸ Pausar'}
          </button>
        </div>
      </div>

      {/* Filter pills */}
      <div className="flex gap-2 flex-wrap">
        {['ALL', ...Object.keys(SEVERITY)].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className="px-4 py-1.5 rounded-full text-xs font-semibold transition-all"
            style={filter === s
              ? { background: s === 'ALL' ? '#00d4ff' : SEVERITY[s]?.color || '#00d4ff', color: '#000' }
              : { background: 'rgba(13,26,46,0.8)', color: '#4a6a8a', border: '1px solid rgba(26,58,92,0.5)' }
            }>
            {s === 'ALL' ? 'Todas' : SEVERITY[s]?.label}
          </button>
        ))}
      </div>

      {/* Threats table */}
      <div className="glass-card overflow-hidden">
        <div className="grid grid-cols-[auto_1fr_1fr_1fr_auto_auto] gap-x-4 px-4 py-3 text-xs font-semibold text-[#4a6a8a] uppercase tracking-wider border-b border-[#1a3a5c]">
          <span>Severidad</span>
          <span>Tipo</span>
          <span>Origen → Destino</span>
          <span className="hidden lg:block">Detalles</span>
          <span>Confianza</span>
          <span>Estado</span>
        </div>
        <div className="divide-y divide-[#1a3a5c]">
          {filtered.slice(0, 30).map((t) => (
            <div key={t.id} className="grid grid-cols-[auto_1fr_1fr_1fr_auto_auto] gap-x-4 px-4 py-3 text-sm items-center hover:bg-[#0d1a2e] transition-colors">
              <span className="w-16 text-center text-[10px] font-bold py-0.5 rounded-md"
                style={{ background: t.severityBg, color: t.severityColor }}>
                {t.severityLabel}
              </span>
              <div className="flex items-center gap-2">
                <span>{t.typeIcon}</span>
                <span className="text-white font-medium text-xs">{t.typeLabel}</span>
              </div>
              <div className="text-xs">
                <div className="text-white">{t.originFlag} {t.origin}</div>
                <div className="text-[#4a6a8a] font-mono text-[10px]">{t.originIp}</div>
              </div>
              <div className="hidden lg:block text-[#4a6a8a] text-xs leading-relaxed line-clamp-2">{t.details}</div>
              <div className="font-mono text-xs" style={{ color: t.confidence > 90 ? '#00ff88' : '#ffb800' }}>
                {t.confidence}%
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${t.blocked ? 'text-[#00ff88]' : 'text-[#ff2d55]'}`}
                style={{ background: t.blocked ? 'rgba(0,255,136,0.1)' : 'rgba(255,45,85,0.1)' }}>
                {t.blocked ? '✓ BLOQ' : '⚠ VIVO'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
