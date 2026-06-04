import { useState } from 'react'
import { Settings, Bell, Shield, Mail, Smartphone, Globe, Save, CheckCircle } from 'lucide-react'

function Toggle({ checked, onChange }) {
  return (
    <button onClick={() => onChange(!checked)}
      className="w-11 h-6 rounded-full transition-all relative flex-shrink-0"
      style={{ background: checked ? 'linear-gradient(135deg, #00d4ff, #0080ff)' : 'rgba(26,58,92,0.8)' }}>
      <span className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all"
        style={{ left: checked ? '22px' : '2px' }} />
    </button>
  )
}

export default function DashSettings() {
  const [saved, setSaved] = useState(false)
  const [settings, setSettings] = useState({
    emailAlerts: true, smsAlerts: false, slackAlerts: true,
    autoBlock: true, threatIntel: true, mlAnalysis: true,
    reportWeekly: true, reportMonthly: true, reportCompliance: false,
    sensitivityLevel: 'HIGH', retentionDays: '90',
    blockThreshold: '75',
  })

  const update = (key, val) => setSettings(prev => ({ ...prev, [key]: val }))
  const handleSave = async () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white">Configuración</h1>
        <p className="text-[#4a6a8a] text-sm">Personaliza tu plataforma de seguridad</p>
      </div>

      {saved && (
        <div className="p-4 rounded-xl flex items-center gap-3" style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.3)' }}>
          <CheckCircle className="w-5 h-5 text-[#00ff88]" />
          <span className="text-[#00ff88] font-semibold">Configuración guardada exitosamente</span>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Notifications */}
        <div className="glass-card p-6">
          <h3 className="font-bold text-white mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#00d4ff]" />Notificaciones
          </h3>
          <div className="space-y-4">
            {[
              { key: 'emailAlerts', label: 'Alertas por Email', sub: 'Recibe alertas críticas en tu correo', icon: <Mail className="w-4 h-4" /> },
              { key: 'smsAlerts', label: 'Alertas por SMS', sub: 'Notificaciones SMS para amenazas críticas', icon: <Smartphone className="w-4 h-4" /> },
              { key: 'slackAlerts', label: 'Integración Slack', sub: 'Enviar alertas al canal #security', icon: <Globe className="w-4 h-4" /> },
            ].map(item => (
              <div key={item.key} className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(0,212,255,0.1)', color: '#00d4ff' }}>
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">{item.label}</div>
                    <div className="text-xs text-[#4a6a8a]">{item.sub}</div>
                  </div>
                </div>
                <Toggle checked={settings[item.key]} onChange={v => update(item.key, v)} />
              </div>
            ))}
          </div>
        </div>

        {/* AI Shield */}
        <div className="glass-card p-6">
          <h3 className="font-bold text-white mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#00d4ff]" />IA Shield
          </h3>
          <div className="space-y-4">
            {[
              { key: 'autoBlock', label: 'Bloqueo Automático', sub: 'La IA bloquea amenazas sin intervención humana' },
              { key: 'threatIntel', label: 'Threat Intelligence', sub: 'Feeds globales de inteligencia de amenazas' },
              { key: 'mlAnalysis', label: 'Análisis ML Avanzado', sub: 'Modelos de machine learning para detección' },
            ].map(item => (
              <div key={item.key} className="flex items-center justify-between py-2">
                <div>
                  <div className="text-sm font-medium text-white">{item.label}</div>
                  <div className="text-xs text-[#4a6a8a]">{item.sub}</div>
                </div>
                <Toggle checked={settings[item.key]} onChange={v => update(item.key, v)} />
              </div>
            ))}
            <div>
              <div className="text-sm font-medium text-white mb-2">Sensibilidad de Detección</div>
              <select value={settings.sensitivityLevel} onChange={e => update('sensitivityLevel', e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#050b14] text-white text-sm outline-none"
                style={{ border: '1px solid rgba(0,212,255,0.2)' }}>
                <option value="LOW">Baja — menos falsos positivos</option>
                <option value="MEDIUM">Media — balanceado</option>
                <option value="HIGH">Alta — máxima seguridad (recomendado)</option>
                <option value="PARANOID">Paranoia — todo se verifica</option>
              </select>
            </div>
          </div>
        </div>

        {/* Reports */}
        <div className="glass-card p-6">
          <h3 className="font-bold text-white mb-4 flex items-center gap-2">
            <Settings className="w-5 h-5 text-[#00d4ff]" />Reportes Automáticos
          </h3>
          <div className="space-y-4">
            {[
              { key: 'reportWeekly', label: 'Reporte Semanal', sub: 'Resumen ejecutivo todos los lunes' },
              { key: 'reportMonthly', label: 'Reporte Mensual', sub: 'Análisis detallado el 1 de cada mes' },
              { key: 'reportCompliance', label: 'Reporte Compliance', sub: 'Auditoría de cumplimiento normativo' },
            ].map(item => (
              <div key={item.key} className="flex items-center justify-between py-2">
                <div>
                  <div className="text-sm font-medium text-white">{item.label}</div>
                  <div className="text-xs text-[#4a6a8a]">{item.sub}</div>
                </div>
                <Toggle checked={settings[item.key]} onChange={v => update(item.key, v)} />
              </div>
            ))}
          </div>
        </div>

        {/* Advanced */}
        <div className="glass-card p-6">
          <h3 className="font-bold text-white mb-4">Configuración Avanzada</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs text-[#4a6a8a] mb-2 uppercase tracking-wider">Retención de Logs (días)</label>
              <input type="number" value={settings.retentionDays} onChange={e => update('retentionDays', e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#050b14] text-white text-sm outline-none font-mono"
                style={{ border: '1px solid rgba(0,212,255,0.2)' }} />
            </div>
            <div>
              <label className="block text-xs text-[#4a6a8a] mb-2 uppercase tracking-wider">Umbral de Bloqueo Automático (%)</label>
              <input type="range" min="50" max="100" value={settings.blockThreshold}
                onChange={e => update('blockThreshold', e.target.value)}
                className="w-full accent-cyan-400" />
              <div className="flex justify-between text-xs text-[#4a6a8a] mt-1">
                <span>50% (permisivo)</span>
                <span className="text-[#00d4ff] font-mono">{settings.blockThreshold}%</span>
                <span>100% (estricto)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button onClick={handleSave}
          className="btn-cyber flex items-center gap-2 px-6 py-3 rounded-xl font-bold"
          style={{ background: 'linear-gradient(135deg, #00d4ff, #0080ff)', color: '#000' }}>
          <Save className="w-4 h-4" />
          Guardar Configuración
        </button>
      </div>
    </div>
  )
}
