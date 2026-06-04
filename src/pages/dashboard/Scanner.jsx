import { useState } from 'react'
import { Search, Shield, AlertTriangle, CheckCircle, Globe, Hash, File, Loader, Info, ExternalLink } from 'lucide-react'

const SCAN_RESULTS = {
  safe: { status: 'SEGURO', color: '#00ff88', icon: '✅', bg: 'rgba(0,255,136,0.1)', border: 'rgba(0,255,136,0.3)' },
  suspicious: { status: 'SOSPECHOSO', color: '#ffb800', icon: '⚠️', bg: 'rgba(255,184,0,0.1)', border: 'rgba(255,184,0,0.3)' },
  malicious: { status: 'MALICIOSO', color: '#ff2d55', icon: '🔴', bg: 'rgba(255,45,85,0.1)', border: 'rgba(255,45,85,0.3)' },
}

function generateScanResult(target, type) {
  const hash = target.split('').reduce((a, c) => a + c.charCodeAt(0), 0)
  const risk = hash % 10
  let verdict
  if (risk < 6) verdict = 'safe'
  else if (risk < 8) verdict = 'suspicious'
  else verdict = 'malicious'

  // Known bad list simulation
  const badPatterns = ['evil', 'hack', 'malware', '192.168.100.', 'phish', 'crack', 'fake', '0.0.0.0']
  if (badPatterns.some(p => target.toLowerCase().includes(p))) verdict = 'malicious'

  const engines = [
    'LUMETRA AI Engine', 'VirusTotal Feed', 'AbuseIPDB', 'URLhaus', 'PhishTank',
    'MalwareBazaar', 'OpenPhish', 'AlienVault OTX', 'Shodan Threat Intel', 'Cisco Talos'
  ]

  const detections = verdict === 'malicious' ? Math.floor(Math.random() * 6 + 4)
    : verdict === 'suspicious' ? Math.floor(Math.random() * 3 + 1) : 0

  return {
    target, type, verdict,
    ...SCAN_RESULTS[verdict],
    score: verdict === 'safe' ? Math.floor(Math.random() * 20) : verdict === 'suspicious' ? Math.floor(Math.random() * 30 + 30) : Math.floor(Math.random() * 30 + 65),
    engines: engines.map((name, i) => ({
      name,
      detected: i < detections,
      category: ['Malware', 'Phishing', 'Botnet', 'Ransomware', 'Trojan'][i % 5],
    })),
    info: type === 'ip' ? {
      'País': ['Ecuador', 'China', 'Rusia', 'Brasil', 'USA'][hash % 5],
      'ISP': ['CNT', 'Claro', 'Movistar', 'AS-Telmex'][hash % 4],
      'Tipo': ['Datacenter', 'Residencial', 'Móvil', 'VPN', 'Tor'][hash % 5],
      'Reportes abuso': verdict === 'malicious' ? `${Math.floor(Math.random()*500+50)} reportes` : '0 reportes',
    } : type === 'url' ? {
      'Dominio': target.replace(/https?:\/\//, '').split('/')[0],
      'IP': `${Math.floor(Math.random()*200+10)}.${Math.floor(Math.random()*250)}.${Math.floor(Math.random()*250)}.${Math.floor(Math.random()*250)}`,
      'SSL': verdict === 'safe' ? '✅ Válido' : '❌ Inválido / expirado',
      'Creación': verdict === 'malicious' ? 'Hace 3 días (reciente)' : 'Hace 4+ años',
    } : {
      'Tipo': 'SHA-256 Hash',
      'Tamaño': `${Math.floor(Math.random()*500+50)} KB`,
      'Extensión': ['.exe', '.dll', '.pdf', '.zip', '.doc'][hash % 5],
      'Empaquetado': verdict === 'malicious' ? 'UPX / Obfuscado' : 'Normal',
    },
    scanTime: `${(Math.random() * 2 + 0.5).toFixed(2)}s`,
    timestamp: new Date(),
  }
}

export default function Scanner() {
  const [mode, setMode] = useState('url')
  const [input, setInput] = useState('')
  const [scanning, setScanning] = useState(false)
  const [result, setResult] = useState(null)
  const [scanSteps, setScanSteps] = useState([])

  const MODES = [
    { id: 'url', icon: <Globe className="w-4 h-4" />, label: 'URL / Dominio', placeholder: 'https://ejemplo.com o dominio.com' },
    { id: 'ip', icon: <Shield className="w-4 h-4" />, label: 'Dirección IP', placeholder: '192.168.1.1 o 45.33.32.156' },
    { id: 'hash', icon: <Hash className="w-4 h-4" />, label: 'Hash de Archivo', placeholder: 'MD5, SHA-1 o SHA-256' },
  ]

  const STEPS_BY_MODE = {
    url: ['Resolviendo DNS...', 'Verificando SSL/TLS...', 'Consultando bases de datos de phishing...', 'Análisis de contenido IA...', 'Verificando reputación histórica...', 'Generando reporte...'],
    ip: ['Geolocalizando IP...', 'Consultando AbuseIPDB...', 'Verificando blacklists...', 'Análisis de tráfico histórico...', 'Evaluando riesgo con IA...', 'Generando reporte...'],
    hash: ['Calculando hashes derivados...', 'Consultando VirusTotal...', 'Verificando MalwareBazaar...', 'Análisis de comportamiento...', 'Clasificación por IA...', 'Generando reporte...'],
  }

  const handleScan = async () => {
    if (!input.trim()) return
    setScanning(true)
    setResult(null)
    setScanSteps([])
    const steps = STEPS_BY_MODE[mode]
    for (let i = 0; i < steps.length; i++) {
      await new Promise(r => setTimeout(r, 400 + Math.random() * 300))
      setScanSteps(prev => [...prev, steps[i]])
    }
    await new Promise(r => setTimeout(r, 300))
    setResult(generateScanResult(input.trim(), mode))
    setScanning(false)
  }

  const EXAMPLES = {
    url: ['https://google.com', 'http://fake-banco-ecuador.com', 'https://phishing-example.evil'],
    ip: ['8.8.8.8', '192.168.100.1', '185.220.101.47'],
    hash: ['d41d8cd98f00b204e9800998ecf8427e', '44d88612fea8a8f36de82e1278abb02f8ad39d'],
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white">Scanner de Amenazas</h1>
        <p className="text-[#4a6a8a] text-sm">Analiza URLs, IPs y archivos con inteligencia artificial y 10+ motores de detección</p>
      </div>

      {/* Mode selector */}
      <div className="flex gap-2">
        {MODES.map(m => (
          <button key={m.id} onClick={() => { setMode(m.id); setResult(null); setInput('') }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
            style={mode === m.id
              ? { background: 'rgba(0,212,255,0.15)', color: '#00d4ff', border: '1px solid rgba(0,212,255,0.4)' }
              : { background: 'rgba(13,26,46,0.8)', color: '#4a6a8a', border: '1px solid rgba(26,58,92,0.5)' }
            }>
            {m.icon}{m.label}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="glass-card p-6">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleScan()}
            placeholder={MODES.find(m => m.id === mode)?.placeholder}
            className="flex-1 px-4 py-3 rounded-xl bg-[#050b14] text-white text-sm outline-none font-mono"
            style={{ border: '1px solid rgba(0,212,255,0.2)' }}
            disabled={scanning}
          />
          <button onClick={handleScan} disabled={scanning || !input.trim()}
            className="btn-cyber flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm disabled:opacity-40"
            style={{ background: 'linear-gradient(135deg, #00d4ff, #0080ff)', color: '#000' }}>
            {scanning ? <Loader className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            {scanning ? 'Analizando...' : 'Escanear'}
          </button>
        </div>

        {/* Examples */}
        <div className="flex items-center gap-2 mt-3">
          <span className="text-xs text-[#4a6a8a]">Ejemplos:</span>
          {EXAMPLES[mode].map((ex, i) => (
            <button key={i} onClick={() => setInput(ex)}
              className="text-xs font-mono px-3 py-1 rounded-full hover:text-[#00d4ff] transition-colors"
              style={{ background: 'rgba(0,212,255,0.05)', color: '#4a6a8a', border: '1px solid rgba(0,212,255,0.1)' }}>
              {ex}
            </button>
          ))}
        </div>

        {/* Scanning progress */}
        {scanning && (
          <div className="mt-4 p-4 rounded-xl space-y-2" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(0,212,255,0.1)' }}>
            {scanSteps.map((step, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                <CheckCircle className="w-4 h-4 text-[#00ff88] flex-shrink-0" />
                <span className="text-[#e2f0ff]">{step}</span>
              </div>
            ))}
            <div className="flex items-center gap-3 text-sm text-[#4a6a8a]">
              <Loader className="w-4 h-4 animate-spin text-[#00d4ff]" />
              <span>Procesando...</span>
            </div>
          </div>
        )}
      </div>

      {/* Result */}
      {result && !scanning && (
        <div className="glass-card p-6 space-y-6" style={{ border: `1px solid ${result.border}` }}>
          {/* Verdict banner */}
          <div className="flex items-center gap-4 p-4 rounded-xl"
            style={{ background: result.bg, border: `1px solid ${result.border}` }}>
            <span className="text-4xl">{result.icon}</span>
            <div className="flex-1">
              <div className="text-xl font-black" style={{ color: result.color }}>{result.status}</div>
              <div className="text-sm text-[#e2f0ff] mt-1">
                Objetivo: <span className="font-mono">{result.target}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-black font-mono" style={{ color: result.color }}>{result.score}</div>
              <div className="text-xs text-[#4a6a8a]">Risk Score /100</div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Detection engines */}
            <div>
              <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#00d4ff]" />
                Motores de Detección ({result.engines.filter(e => e.detected).length}/{result.engines.length})
              </h3>
              <div className="space-y-2">
                {result.engines.map((engine, i) => (
                  <div key={i} className="flex items-center justify-between py-1.5 px-3 rounded-lg text-xs"
                    style={{ background: engine.detected ? 'rgba(255,45,85,0.05)' : 'rgba(0,212,255,0.03)' }}>
                    <span className="text-[#e2f0ff]">{engine.name}</span>
                    {engine.detected
                      ? <span className="font-mono text-[#ff2d55]">⚠ {engine.category}</span>
                      : <span className="text-[#00ff88]">✓ Limpio</span>
                    }
                  </div>
                ))}
              </div>
            </div>

            {/* Target info */}
            <div>
              <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                <Info className="w-4 h-4 text-[#00d4ff]" />
                Información del Objetivo
              </h3>
              <div className="space-y-3">
                {Object.entries(result.info).map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between py-2 border-b border-[#1a3a5c]">
                    <span className="text-[#4a6a8a] text-sm">{k}</span>
                    <span className="text-white text-sm font-mono">{v}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between py-2 border-b border-[#1a3a5c]">
                  <span className="text-[#4a6a8a] text-sm">Tiempo de análisis</span>
                  <span className="text-[#00d4ff] text-sm font-mono">{result.scanTime}</span>
                </div>
              </div>

              {/* Recommendation */}
              <div className="mt-4 p-3 rounded-xl text-sm"
                style={{ background: result.verdict === 'safe' ? 'rgba(0,255,136,0.05)' : 'rgba(255,45,85,0.05)', border: `1px solid ${result.border}` }}>
                <strong style={{ color: result.color }}>Recomendación IA:</strong>
                <p className="text-[#e2f0ff] mt-1">
                  {result.verdict === 'safe' ? '✅ El objetivo no presenta indicadores de compromiso. Acceso seguro permitido.' :
                   result.verdict === 'suspicious' ? '⚠️ Se detectaron señales de comportamiento anómalo. Monitorear y restringir acceso no esencial.' :
                   '🔴 Objetivo marcado como malicioso. Bloquear inmediatamente. No interactuar. Reportar al equipo de seguridad.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
