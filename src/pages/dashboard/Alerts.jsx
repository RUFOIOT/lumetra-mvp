import { useState, useEffect } from 'react'
import { Bell, AlertTriangle, Info, CheckCircle, X, Shield } from 'lucide-react'
import { generateThreat } from '../../data/threats'

export default function Alerts() {
  const [alerts, setAlerts] = useState([
    { id: 1, severity: 'CRITICAL', title: 'Ransomware detectado — Servidor DB Producción', desc: 'Variante LockBit 3.0 intentando cifrar /var/lib/postgresql. Proceso aislado. Backup limpio disponible.', time: '10:47:23', read: false, type: '🔒' },
    { id: 2, severity: 'CRITICAL', title: 'Zero-Day Exploit — CVE-2024-3400', desc: 'Intento de explotación en PAN-OS. Sin parche oficial disponible. Regla WAF temporal aplicada. Monitoreo intensificado.', time: '10:32:11', read: false, type: '⚠️' },
    { id: 3, severity: 'HIGH', title: 'DDoS masivo desde Corea del Norte', desc: '1.2M req/seg durante 8 minutos. Tráfico absorbido por CDN. Servicio 100% disponible. IPs en blacklist global.', time: '09:58:44', read: false, type: '💥' },
    { id: 4, severity: 'HIGH', title: 'Campaña de phishing dirigida — 47 empleados', desc: 'Emails fraudulentos suplantando SRI Ecuador. Todos interceptados antes de entrega. Dominio bloqueado.', time: '09:15:30', read: true, type: '🎣' },
    { id: 5, severity: 'MEDIUM', title: 'Brute force en VPN Gateway', desc: '1,247 intentos de login desde Rusia en 2 minutos. IP bloqueada. MFA forzado para todos los usuarios activos.', time: '08:44:12', read: true, type: '🔨' },
    { id: 6, severity: 'MEDIUM', title: 'Credenciales comprometidas detectadas', desc: '3 cuentas de empleados aparecen en fuga de datos de LinkedIn 2024. Passwords reseteados. Usuarios notificados.', time: '08:21:05', read: true, type: '🔑' },
    { id: 7, severity: 'LOW', title: 'Escaneo de puertos detectado', desc: 'Reconocimiento desde 185.220.101.47 (Tor exit node). Puerto 22, 80, 443, 3389 sondeados. Firewall bloqueó.', time: '07:55:33', read: true, type: '👁️' },
  ])

  const unread = alerts.filter(a => !a.read).length
  const markRead = (id) => setAlerts(prev => prev.map(a => a.id === id ? { ...a, read: true } : a))
  const dismiss = (id) => setAlerts(prev => prev.filter(a => a.id !== id))
  const markAllRead = () => setAlerts(prev => prev.map(a => ({ ...a, read: true })))

  const SEV_STYLE = {
    CRITICAL: { color: '#ff2d55', bg: 'rgba(255,45,85,0.1)', border: 'rgba(255,45,85,0.3)' },
    HIGH: { color: '#ff6b35', bg: 'rgba(255,107,53,0.1)', border: 'rgba(255,107,53,0.3)' },
    MEDIUM: { color: '#ffb800', bg: 'rgba(255,184,0,0.1)', border: 'rgba(255,184,0,0.3)' },
    LOW: { color: '#00d4ff', bg: 'rgba(0,212,255,0.08)', border: 'rgba(0,212,255,0.2)' },
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-3">
            Alertas de Seguridad
            {unread > 0 && (
              <span className="w-7 h-7 rounded-full text-sm font-bold flex items-center justify-center"
                style={{ background: '#ff2d55', color: '#fff' }}>{unread}</span>
            )}
          </h1>
          <p className="text-[#4a6a8a] text-sm">{unread} no leídas · {alerts.length} total</p>
        </div>
        {unread > 0 && (
          <button onClick={markAllRead}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-[#4a6a8a] hover:text-white transition-colors"
            style={{ border: '1px solid rgba(26,58,92,0.5)' }}>
            <CheckCircle className="w-4 h-4" />
            Marcar todas como leídas
          </button>
        )}
      </div>

      <div className="space-y-3">
        {alerts.map((alert) => {
          const style = SEV_STYLE[alert.severity]
          return (
            <div key={alert.id}
              className="glass-card p-4 flex gap-4 items-start transition-all"
              style={{
                border: `1px solid ${alert.read ? 'rgba(26,58,92,0.3)' : style.border}`,
                background: alert.read ? 'rgba(13,26,46,0.5)' : style.bg
              }}>
              <span className="text-2xl flex-shrink-0 mt-0.5">{alert.type}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-xs font-bold px-2 py-0.5 rounded-md"
                    style={{ background: `${style.color}20`, color: style.color }}>
                    {alert.severity}
                  </span>
                  {!alert.read && (
                    <span className="w-2 h-2 rounded-full pulse-dot" style={{ background: style.color }} />
                  )}
                  <span className="text-xs text-[#4a6a8a] font-mono ml-auto">{alert.time}</span>
                </div>
                <div className="font-semibold text-white text-sm mb-1">{alert.title}</div>
                <div className="text-xs text-[#4a6a8a] leading-relaxed">{alert.desc}</div>
              </div>
              <div className="flex flex-col gap-2 flex-shrink-0">
                {!alert.read && (
                  <button onClick={() => markRead(alert.id)}
                    className="text-xs px-3 py-1.5 rounded-lg transition-all"
                    style={{ background: 'rgba(0,212,255,0.1)', color: '#00d4ff' }}>
                    Marcar leída
                  </button>
                )}
                <button onClick={() => dismiss(alert.id)}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-[#4a6a8a] hover:text-[#ff2d55] transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {alerts.length === 0 && (
        <div className="glass-card p-12 text-center">
          <Shield className="w-16 h-16 mx-auto mb-4 text-[#00ff88]" />
          <div className="text-xl font-bold text-white mb-2">Sin alertas activas</div>
          <p className="text-[#4a6a8a]">Tu sistema está completamente protegido. LUMETRA IA vigila en tiempo real.</p>
        </div>
      )}
    </div>
  )
}
