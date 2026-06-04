import { useState, useEffect } from 'react'
import { AreaChart, Area, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { Wifi, Server, Shield, Activity, TrendingUp } from 'lucide-react'

function generatePoint(prev) {
  return {
    time: new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    inbound: Math.floor(Math.random() * 600 + 200),
    outbound: Math.floor(Math.random() * 300 + 80),
    blocked: Math.floor(Math.random() * 40 + 5),
    latency: Math.floor(Math.random() * 30 + 5),
    packets: Math.floor(Math.random() * 5000 + 1000),
  }
}

const ENDPOINTS = [
  { name: 'Servidor Web Principal', ip: '10.0.1.1', status: 'online', traffic: '2.4 GB', threats: 12, os: 'Ubuntu 22.04' },
  { name: 'Base de Datos Producción', ip: '10.0.1.2', status: 'online', traffic: '890 MB', threats: 3, os: 'PostgreSQL 15' },
  { name: 'API Gateway', ip: '10.0.1.3', status: 'online', traffic: '5.1 GB', threats: 47, os: 'Node.js / Nginx' },
  { name: 'Servidor de Correo', ip: '10.0.1.4', status: 'warning', traffic: '340 MB', threats: 89, os: 'Postfix' },
  { name: 'VPN Gateway', ip: '10.0.1.5', status: 'online', traffic: '1.2 GB', threats: 5, os: 'OpenVPN' },
  { name: 'Backup Server', ip: '10.0.1.6', status: 'offline', traffic: '0 MB', threats: 0, os: 'FreeNAS' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="glass-card p-3 text-xs">
      <p className="text-[#4a6a8a] mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>{p.name}: <strong>{p.value}</strong></p>
      ))}
    </div>
  )
}

export default function Network() {
  const [history, setHistory] = useState(() => Array.from({ length: 30 }, (_, i) => generatePoint()))
  const [stats, setStats] = useState({ totalIn: 12.4, totalOut: 5.2, avgLatency: 12, packetsBlocked: 18472 })

  useEffect(() => {
    const iv = setInterval(() => {
      setHistory(prev => [...prev.slice(1), generatePoint()])
      setStats(prev => ({ ...prev, totalIn: prev.totalIn + 0.02, packetsBlocked: prev.packetsBlocked + Math.floor(Math.random() * 5 + 1) }))
    }, 1500)
    return () => clearInterval(iv)
  }, [])

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white">Monitor de Red</h1>
        <p className="text-[#4a6a8a] text-sm">Tráfico y conectividad en tiempo real</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Tráfico Entrante', value: `${stats.totalIn.toFixed(1)} GB`, color: '#00d4ff', icon: <TrendingUp className="w-5 h-5" /> },
          { label: 'Tráfico Saliente', value: `${stats.totalOut.toFixed(1)} GB`, color: '#00ff88', icon: <Activity className="w-5 h-5" /> },
          { label: 'Latencia Promedio', value: `${stats.avgLatency} ms`, color: '#ffb800', icon: <Wifi className="w-5 h-5" /> },
          { label: 'Paquetes Bloqueados', value: stats.packetsBlocked.toLocaleString('es'), color: '#ff2d55', icon: <Shield className="w-5 h-5" /> },
        ].map((s, i) => (
          <div key={i} className="glass-card p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${s.color}20`, color: s.color }}>
                {s.icon}
              </div>
            </div>
            <div className="text-2xl font-black font-mono" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-[#4a6a8a] mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Traffic chart */}
      <div className="glass-card p-5">
        <h3 className="font-bold text-white mb-1">Tráfico en Tiempo Real</h3>
        <p className="text-xs text-[#4a6a8a] mb-4">MB/s — actualización cada 1.5 segundos</p>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={history}>
            <defs>
              <linearGradient id="inGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} /><stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="outGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00ff88" stopOpacity={0.3} /><stop offset="95%" stopColor="#00ff88" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="blkGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ff2d55" stopOpacity={0.3} /><stop offset="95%" stopColor="#ff2d55" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,212,255,0.05)" />
            <XAxis dataKey="time" tick={{ fill: '#4a6a8a', fontSize: 9 }} axisLine={false} tickLine={false} interval={5} />
            <YAxis tick={{ fill: '#4a6a8a', fontSize: 9 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="inbound" name="Entrante (MB/s)" stroke="#00d4ff" fill="url(#inGrad)" strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="outbound" name="Saliente (MB/s)" stroke="#00ff88" fill="url(#outGrad)" strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="blocked" name="Bloqueado (MB/s)" stroke="#ff2d55" fill="url(#blkGrad)" strokeWidth={1.5} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Endpoints */}
      <div className="glass-card overflow-hidden">
        <div className="p-4 border-b border-[#1a3a5c]">
          <h3 className="font-bold text-white">Endpoints Monitoreados</h3>
          <p className="text-xs text-[#4a6a8a]">{ENDPOINTS.filter(e => e.status === 'online').length} en línea · {ENDPOINTS.filter(e => e.status === 'offline').length} fuera de línea</p>
        </div>
        <div className="divide-y divide-[#1a3a5c]">
          {ENDPOINTS.map((ep, i) => (
            <div key={i} className="flex items-center gap-4 px-4 py-3 hover:bg-[#0d1a2e] transition-colors">
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ background: ep.status === 'online' ? '#00ff88' : ep.status === 'warning' ? '#ffb800' : '#ff2d55',
                  boxShadow: `0 0 6px ${ep.status === 'online' ? '#00ff88' : ep.status === 'warning' ? '#ffb800' : '#ff2d55'}` }} />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-white">{ep.name}</div>
                <div className="text-xs text-[#4a6a8a] font-mono">{ep.ip} · {ep.os}</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-mono text-[#00d4ff]">{ep.traffic}</div>
                <div className="text-xs text-[#4a6a8a]">tráfico hoy</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-mono" style={{ color: ep.threats > 20 ? '#ff2d55' : ep.threats > 5 ? '#ffb800' : '#00ff88' }}>
                  {ep.threats}
                </div>
                <div className="text-xs text-[#4a6a8a]">amenazas</div>
              </div>
              <span className="text-xs font-semibold px-2 py-1 rounded-md"
                style={{
                  background: ep.status === 'online' ? 'rgba(0,255,136,0.1)' : ep.status === 'warning' ? 'rgba(255,184,0,0.1)' : 'rgba(255,45,85,0.1)',
                  color: ep.status === 'online' ? '#00ff88' : ep.status === 'warning' ? '#ffb800' : '#ff2d55'
                }}>
                {ep.status.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
