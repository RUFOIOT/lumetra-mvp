import { useState, useEffect, useRef } from 'react'
import { Shield, AlertTriangle, Activity, Wifi, Server, TrendingUp, Eye, Clock, ChevronRight, Zap } from 'lucide-react'
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'
import { generateThreat, generateNetworkData, SECURITY_METRICS, TOP_THREATS_BY_TYPE, WEEKLY_THREATS } from '../../data/threats'
import ThreatMapSVG from '../../components/dashboard/ThreatMapSVG'
import AIAssistant from '../../components/dashboard/AIAssistant'

function StatCard({ icon, label, value, sub, color, trend }) {
  return (
    <div className="glass-card p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: `${color}20`, color }}>
          {icon}
        </div>
        {trend !== undefined && (
          <span className="text-xs font-mono px-2 py-1 rounded-full"
            style={{ background: trend >= 0 ? 'rgba(255,45,85,0.1)' : 'rgba(0,255,136,0.1)', color: trend >= 0 ? '#ff2d55' : '#00ff88' }}>
            {trend >= 0 ? '▲' : '▼'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div>
        <div className="text-2xl font-black font-mono" style={{ color }}>{value}</div>
        <div className="text-sm text-white font-medium mt-0.5">{label}</div>
        {sub && <div className="text-xs text-[#4a6a8a] mt-1">{sub}</div>}
      </div>
    </div>
  )
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="glass-card p-3 text-xs">
      <p className="text-[#4a6a8a] mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>{p.name}: <strong>{p.value?.toLocaleString?.() ?? p.value}</strong></p>
      ))}
    </div>
  )
}

export default function Overview() {
  const [threats, setThreats] = useState([])
  const [networkData, setNetworkData] = useState(generateNetworkData())
  const [counters, setCounters] = useState({ blocked: SECURITY_METRICS.threatsToday, score: SECURITY_METRICS.score })
  const [liveCount, setLiveCount] = useState(SECURITY_METRICS.threatsToday)
  const [showAI, setShowAI] = useState(false)

  useEffect(() => {
    // Initial threats
    const initial = Array.from({ length: 8 }, () => generateThreat())
    setThreats(initial)
    
    const threatInterval = setInterval(() => {
      const newThreat = generateThreat()
      setThreats(prev => [newThreat, ...prev.slice(0, 14)])
      setLiveCount(c => c + Math.floor(Math.random() * 3 + 1))
    }, 1800)
    
    const networkInterval = setInterval(() => {
      setNetworkData(prev => {
        const newPoint = {
          time: new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          inbound: Math.floor(Math.random() * 800 + 200),
          outbound: Math.floor(Math.random() * 400 + 100),
          blocked: Math.floor(Math.random() * 50 + 5),
          safe: Math.floor(Math.random() * 700 + 200),
        }
        return [...prev.slice(1), newPoint]
      })
    }, 2000)
    
    return () => { clearInterval(threatInterval); clearInterval(networkInterval) }
  }, [])

  const secScore = counters.score
  const scoreColor = secScore >= 90 ? '#00ff88' : secScore >= 70 ? '#ffb800' : '#ff2d55'

  return (
    <div className="p-6 space-y-6 cyber-grid min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Centro de Seguridad</h1>
          <p className="text-[#4a6a8a] text-sm mt-1">
            Monitoreo en tiempo real • <span className="text-[#00d4ff]">{new Date().toLocaleString('es', { dateStyle: 'full', timeStyle: 'short' })}</span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full"
            style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.3)' }}>
            <span className="w-2 h-2 rounded-full bg-[#00ff88] pulse-dot" />
            <span className="text-xs font-mono text-[#00ff88]">TODOS LOS ESCUDOS ACTIVOS</span>
          </div>
          <button onClick={() => setShowAI(!showAI)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm btn-cyber"
            style={{ background: showAI ? 'rgba(124,58,237,0.3)' : 'rgba(0,212,255,0.1)', color: showAI ? '#a78bfa' : '#00d4ff', border: `1px solid ${showAI ? '#7c3aed' : 'rgba(0,212,255,0.3)'}` }}>
            <Zap className="w-4 h-4" />
            AI Assistant
          </button>
        </div>
      </div>

      <div className="grid xl:grid-cols-[1fr_360px] gap-6">
        <div className="space-y-6">
          {/* KPI row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard icon={<Shield className="w-5 h-5" />} label="Score de Seguridad"
              value={`${secScore}/100`} sub="Estado: Excelente" color={scoreColor} />
            <StatCard icon={<AlertTriangle className="w-5 h-5" />} label="Amenazas Hoy"
              value={liveCount.toLocaleString('es')} sub={`${SECURITY_METRICS.criticalAlerts} críticas activas`} color="#ff2d55" trend={12} />
            <StatCard icon={<Shield className="w-5 h-5" />} label="Bloqueadas"
              value={`${((liveCount - 3) / liveCount * 100).toFixed(1)}%`} sub={`${(liveCount - 3).toLocaleString('es')} neutralizadas`} color="#00ff88" trend={-3} />
            <StatCard icon={<Server className="w-5 h-5" />} label="Endpoints"
              value={SECURITY_METRICS.endpoints} sub={`${SECURITY_METRICS.vulnerabilities} vulnerabilidades`} color="#00d4ff" />
          </div>

          {/* Threat Map */}
          <div className="glass-card p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-bold text-white">Mapa de Amenazas Global</h2>
                <p className="text-xs text-[#4a6a8a]">Ataques en tiempo real por origen geográfico</p>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#ff2d55]">
                <span className="w-2 h-2 rounded-full bg-[#ff2d55] pulse-dot" />
                LIVE
              </div>
            </div>
            <ThreatMapSVG threats={threats} />
          </div>

          {/* Charts row */}
          <div className="grid lg:grid-cols-2 gap-4">
            {/* Network traffic */}
            <div className="glass-card p-5">
              <h3 className="font-bold text-white mb-1">Tráfico de Red</h3>
              <p className="text-xs text-[#4a6a8a] mb-4">MB/s — últimos 60 segundos</p>
              <ResponsiveContainer width="100%" height={160}>
                <AreaChart data={networkData.slice(-12)}>
                  <defs>
                    <linearGradient id="safeGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="blockGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ff2d55" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#ff2d55" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" tick={{ fill: '#4a6a8a', fontSize: 9 }} axisLine={false} tickLine={false} interval={3} />
                  <YAxis tick={{ fill: '#4a6a8a', fontSize: 9 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="safe" name="Seguro" stroke="#00d4ff" fill="url(#safeGrad)" strokeWidth={2} dot={false} />
                  <Area type="monotone" dataKey="blocked" name="Bloqueado" stroke="#ff2d55" fill="url(#blockGrad)" strokeWidth={2} dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Weekly bar chart */}
            <div className="glass-card p-5">
              <h3 className="font-bold text-white mb-1">Amenazas por Día</h3>
              <p className="text-xs text-[#4a6a8a] mb-4">Esta semana</p>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={WEEKLY_THREATS} barGap={2}>
                  <XAxis dataKey="day" tick={{ fill: '#4a6a8a', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#4a6a8a', fontSize: 9 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="blocked" name="Bloqueadas" fill="#00d4ff" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="critical" name="Críticas" fill="#ff2d55" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Threat type distribution */}
          <div className="grid lg:grid-cols-2 gap-4">
            <div className="glass-card p-5">
              <h3 className="font-bold text-white mb-4">Distribución por Tipo</h3>
              <div className="flex items-center gap-4">
                <ResponsiveContainer width={140} height={140}>
                  <PieChart>
                    <Pie data={TOP_THREATS_BY_TYPE} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value" paddingAngle={3}>
                      {TOP_THREATS_BY_TYPE.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2 flex-1">
                  {TOP_THREATS_BY_TYPE.map((t, i) => (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ background: t.color }} />
                        <span className="text-[#e2f0ff]">{t.name}</span>
                      </div>
                      <span className="font-mono text-[#4a6a8a]">{t.value.toLocaleString('es')}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Live feed */}
            <div className="glass-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-white">Feed en Vivo</h3>
                <span className="text-xs font-mono text-[#00ff88] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] pulse-dot" />LIVE
                </span>
              </div>
              <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                {threats.slice(0, 8).map((t) => (
                  <div key={t.id} className="flex items-center gap-3 p-2 rounded-lg text-xs threat-new"
                    style={{ background: t.blocked ? 'rgba(0,212,255,0.03)' : 'rgba(255,45,85,0.08)' }}>
                    <span className="text-base">{t.typeIcon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white">{t.typeLabel}</span>
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-mono"
                          style={{ background: t.severityBg, color: t.severityColor }}>
                          {t.severityLabel}
                        </span>
                      </div>
                      <div className="text-[#4a6a8a] truncate">{t.originFlag} {t.origin} → {t.targetName}</div>
                    </div>
                    <span className={`text-[10px] font-bold ${t.blocked ? 'text-[#00ff88]' : 'text-[#ff2d55]'}`}>
                      {t.blocked ? '✓ BLOQ' : '⚠ ACTIVO'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* AI Assistant panel */}
        {showAI && (
          <div className="xl:sticky xl:top-6 xl:h-[calc(100vh-3rem)]">
            <AIAssistant />
          </div>
        )}
      </div>
    </div>
  )
}
