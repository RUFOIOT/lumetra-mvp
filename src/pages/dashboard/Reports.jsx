import { useState } from 'react'
import { FileText, Download, Calendar, Shield, TrendingUp, CheckCircle, AlertTriangle, BarChart2 } from 'lucide-react'

const REPORTS = [
  { id: 'RPT-2024-06', title: 'Reporte Mensual - Junio 2024', date: '2024-06-01', type: 'Mensual', status: 'Listo', threats: 52847, blocked: 52301, critical: 47, score: 94 },
  { id: 'RPT-2024-05', title: 'Reporte Mensual - Mayo 2024', date: '2024-05-01', type: 'Mensual', status: 'Listo', threats: 48293, blocked: 47891, critical: 38, score: 93 },
  { id: 'RPT-2024-Q2', title: 'Reporte Trimestral Q2 2024', date: '2024-04-01', type: 'Trimestral', status: 'Listo', threats: 142891, blocked: 141023, critical: 124, score: 92 },
  { id: 'RPT-ISO-2024', title: 'Cumplimiento ISO 27001', date: '2024-03-15', type: 'Compliance', status: 'Listo', threats: null, blocked: null, critical: null, score: 91 },
  { id: 'RPT-GDPR-2024', title: 'Auditoría GDPR/Protección de Datos', date: '2024-02-28', type: 'Compliance', status: 'Listo', threats: null, blocked: null, critical: null, score: 88 },
]

const COMPLIANCE = [
  { name: 'ISO 27001', score: 91, status: 'Certificado', color: '#00ff88' },
  { name: 'NIST Framework', score: 88, status: 'Conforme', color: '#00ff88' },
  { name: 'GDPR', score: 85, status: 'Conforme', color: '#00ff88' },
  { name: 'SOC 2 Type II', score: 79, status: 'En progreso', color: '#ffb800' },
  { name: 'PCI DSS', score: 94, status: 'Certificado', color: '#00ff88' },
]

export default function Reports() {
  const [generating, setGenerating] = useState(false)
  const [generated, setGenerated] = useState(false)

  const handleGenerate = async () => {
    setGenerating(true)
    await new Promise(r => setTimeout(r, 2500))
    setGenerating(false)
    setGenerated(true)
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Reportes & Compliance</h1>
          <p className="text-[#4a6a8a] text-sm">Documentación automática y cumplimiento normativo</p>
        </div>
        <button onClick={handleGenerate} disabled={generating}
          className="btn-cyber flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm disabled:opacity-60"
          style={{ background: 'linear-gradient(135deg, #00d4ff, #0080ff)', color: '#000' }}>
          {generating ? (
            <><span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />Generando...</>
          ) : (
            <><FileText className="w-4 h-4" />Generar Reporte</>
          )}
        </button>
      </div>

      {generated && (
        <div className="p-4 rounded-xl flex items-center gap-3" style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.3)' }}>
          <CheckCircle className="w-5 h-5 text-[#00ff88]" />
          <span className="text-[#00ff88] font-semibold">Reporte generado exitosamente — Julio 2024</span>
          <button className="ml-auto flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs" style={{ background: 'rgba(0,255,136,0.2)', color: '#00ff88' }}>
            <Download className="w-3 h-3" />Descargar PDF
          </button>
        </div>
      )}

      {/* Compliance grid */}
      <div className="grid lg:grid-cols-5 gap-4">
        {COMPLIANCE.map((c, i) => (
          <div key={i} className="glass-card p-4 text-center">
            <div className="relative w-16 h-16 mx-auto mb-3">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(0,212,255,0.1)" strokeWidth="3" />
                <circle cx="18" cy="18" r="15" fill="none" stroke={c.color} strokeWidth="3"
                  strokeDasharray={`${c.score * 94.2 / 100} 94.2`} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-black" style={{ color: c.color }}>{c.score}</span>
              </div>
            </div>
            <div className="text-xs font-bold text-white">{c.name}</div>
            <div className="text-[10px] mt-1" style={{ color: c.color }}>{c.status}</div>
          </div>
        ))}
      </div>

      {/* Reports list */}
      <div className="glass-card overflow-hidden">
        <div className="p-4 border-b border-[#1a3a5c]">
          <h3 className="font-bold text-white">Historial de Reportes</h3>
        </div>
        <div className="divide-y divide-[#1a3a5c]">
          {REPORTS.map((r) => (
            <div key={r.id} className="flex items-center gap-4 px-4 py-4 hover:bg-[#0d1a2e] transition-colors">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(0,212,255,0.1)', color: '#00d4ff' }}>
                <FileText className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-white">{r.title}</div>
                <div className="text-xs text-[#4a6a8a] mt-0.5">{r.date} · {r.type}</div>
              </div>
              {r.threats && (
                <div className="hidden lg:flex gap-6 text-center">
                  <div>
                    <div className="text-sm font-mono text-[#ff2d55]">{r.threats.toLocaleString('es')}</div>
                    <div className="text-[10px] text-[#4a6a8a]">Amenazas</div>
                  </div>
                  <div>
                    <div className="text-sm font-mono text-[#00ff88]">{((r.blocked/r.threats)*100).toFixed(1)}%</div>
                    <div className="text-[10px] text-[#4a6a8a]">Bloqueadas</div>
                  </div>
                  <div>
                    <div className="text-sm font-mono text-[#00d4ff]">{r.score}/100</div>
                    <div className="text-[10px] text-[#4a6a8a]">Score</div>
                  </div>
                </div>
              )}
              <span className="text-xs px-2 py-1 rounded-md font-semibold" style={{ background: 'rgba(0,255,136,0.1)', color: '#00ff88' }}>
                {r.status}
              </span>
              <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs transition-all hover:bg-[#1a3a5c]"
                style={{ color: '#00d4ff' }}>
                <Download className="w-3 h-3" />PDF
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
