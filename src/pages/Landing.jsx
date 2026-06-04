import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Shield, Zap, Eye, Lock, Globe, TrendingUp, CheckCircle, ArrowRight, Terminal, Activity, AlertTriangle, Users, Building2, GraduationCap, ChevronRight } from 'lucide-react'

const COUNTER_TARGET = { threats: 18472931, blocked: 18429847, clients: 847, uptime: 99.97 }

function ParticleCanvas() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    const particles = []
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      })
    }
    let animId
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0,212,255,${p.opacity})`
        ctx.fill()
      })
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dx = p1.x - p2.x, dy = p1.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(0,212,255,${0.06 * (1 - dist / 120)})`
            ctx.stroke()
          }
        })
      })
      animId = requestAnimationFrame(draw)
    }
    draw()
    const handleResize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    window.addEventListener('resize', handleResize)
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', handleResize) }
  }, [])
  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
}

function AnimatedCounter({ target, duration = 2000, prefix = '', suffix = '', decimals = 0 }) {
  const [value, setValue] = useState(0)
  const startRef = useRef(null)
  useEffect(() => {
    const start = performance.now()
    startRef.current = start
    function update(now) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(target * eased)
      if (progress < 1) requestAnimationFrame(update)
    }
    requestAnimationFrame(update)
  }, [target, duration])
  const display = decimals > 0 ? value.toFixed(decimals) : Math.floor(value).toLocaleString('es')
  return <span>{prefix}{display}{suffix}</span>
}

const FEATURES = [
  {
    icon: <Shield className="w-7 h-7" />,
    title: 'Escudo IA 24/7',
    desc: 'Detección y bloqueo automático de amenazas en tiempo real con modelos de machine learning entrenados en 50M+ ataques globales.',
    color: '#00d4ff',
  },
  {
    icon: <Eye className="w-7 h-7" />,
    title: 'Visibilidad Total',
    desc: 'Dashboard unificado con mapa de amenazas global, flujo de red en tiempo real e inteligencia de riesgo por endpoint.',
    color: '#00ff88',
  },
  {
    icon: <Zap className="w-7 h-7" />,
    title: 'Respuesta en <50ms',
    desc: 'Motor de respuesta automática que neutraliza amenazas antes de que causen daño. 94% de amenazas bloqueadas en la primera fase.',
    color: '#ffb800',
  },
  {
    icon: <Lock className="w-7 h-7" />,
    title: 'Zero Trust Architecture',
    desc: 'Modelo de confianza cero con MFA, microsegmentación de red y cifrado end-to-end. Ningún actor interno o externo tiene acceso implícito.',
    color: '#7c3aed',
  },
  {
    icon: <Globe className="w-7 h-7" />,
    title: 'Threat Intelligence Global',
    desc: 'Base de datos de más de 200M de IOCs actualizados en tiempo real. Red colaborativa de inteligencia compartida entre todos los clientes.',
    color: '#f97316',
  },
  {
    icon: <TrendingUp className="w-7 h-7" />,
    title: 'Reportes & Compliance',
    desc: 'Generación automática de reportes para cumplimiento normativo: ISO 27001, GDPR, NIST, SOC2. Auditoría completa de eventos.',
    color: '#ec4899',
  },
]

const PLANS = [
  {
    name: 'Starter',
    price: '$49',
    period: '/mes',
    desc: 'Para emprendedores y startups',
    color: '#00d4ff',
    features: [
      'Hasta 10 endpoints',
      'Monitoreo 24/7',
      'Dashboard básico',
      'Alertas por email',
      'Soporte 8x5',
    ],
    cta: 'Comenzar gratis',
    highlighted: false,
  },
  {
    name: 'Business',
    price: '$199',
    period: '/mes',
    desc: 'Para PYMEs en crecimiento',
    color: '#00ff88',
    badge: 'MÁS POPULAR',
    features: [
      'Hasta 100 endpoints',
      'IA Shield avanzado',
      'Threat Intelligence',
      'Scanner de vulnerabilidades',
      'Reportes automáticos',
      'Soporte 24/7',
      'AI Assistant',
    ],
    cta: 'Empezar ahora',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    desc: 'Para corporaciones e instituciones',
    color: '#7c3aed',
    features: [
      'Endpoints ilimitados',
      'Zero Trust completo',
      'API personalizada',
      'SOC dedicado',
      'Cumplimiento normativo',
      'SLA garantizado 99.9%',
      'Implementación on-premise',
    ],
    cta: 'Contactar ventas',
    highlighted: false,
  },
]

const SECTORS = [
  { icon: <Building2 className="w-6 h-6" />, label: 'PYMEs' },
  { icon: <GraduationCap className="w-6 h-6" />, label: 'Educación' },
  { icon: <Activity className="w-6 h-6" />, label: 'Salud' },
  { icon: <Users className="w-6 h-6" />, label: 'Comercio' },
  { icon: <Globe className="w-6 h-6" />, label: 'Gobierno' },
  { icon: <TrendingUp className="w-6 h-6" />, label: 'Fintech' },
]

export default function Landing() {
  const navigate = useNavigate()
  const [threatTick, setThreatTick] = useState(18472931)
  const [liveLogs, setLiveLogs] = useState([
    '✅ [10:47:23] Malware bloqueado → Origen: 45.76.23.119 (CN)',
    '✅ [10:47:21] Brute Force detenido → 847 intentos/min',
    '✅ [10:47:19] Phishing interceptado → dominio: fake-banco.com',
    '🔴 [10:47:15] ALERTA: SQL Injection → WAF activado',
    '✅ [10:47:12] Ransomware aislado → variante LockBit 3.0',
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setThreatTick(t => t + Math.floor(Math.random() * 3 + 1))
      const newLogs = [
        `✅ [${new Date().toLocaleTimeString('es')}] ${['Malware', 'DDoS', 'Phishing', 'Brute Force'][Math.floor(Math.random()*4)]} bloqueado → ${['CN','RU','KP','NG'][Math.floor(Math.random()*4)]}`,
        `✅ [${new Date().toLocaleTimeString('es')}] Conexión sospechosa cortada → ${Math.floor(Math.random()*250)}.${Math.floor(Math.random()*250)}.${Math.floor(Math.random()*250)}.${Math.floor(Math.random()*250)}`,
        `🔴 [${new Date().toLocaleTimeString('es')}] ALERTA detectada → neutralizada en ${Math.floor(Math.random()*40+10)}ms`,
      ]
      setLiveLogs(prev => [newLogs[Math.floor(Math.random()*newLogs.length)], ...prev.slice(0, 6)])
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-[#050b14] cyber-grid text-white overflow-x-hidden">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
        style={{ background: 'rgba(5,11,20,0.9)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(0,212,255,0.1)' }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}>
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-wider text-white">LUMETRA</span>
          <span className="text-xs px-2 py-0.5 rounded-full font-mono" style={{ background: 'rgba(0,212,255,0.15)', color: '#00d4ff', border: '1px solid rgba(0,212,255,0.3)' }}>IA</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-[#4a6a8a]">
          {['Plataforma', 'Precios', 'Empresa', 'Blog'].map(item => (
            <a key={item} href="#" className="hover:text-[#00d4ff] transition-colors">{item}</a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/login')} className="text-sm text-[#4a6a8a] hover:text-white transition-colors px-4 py-2">
            Iniciar sesión
          </button>
          <button onClick={() => navigate('/login')} className="btn-cyber text-sm font-semibold px-5 py-2 rounded-lg"
            style={{ background: 'linear-gradient(135deg, #00d4ff, #0080ff)', color: '#000' }}>
            Demo Gratis
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 overflow-hidden">
        <ParticleCanvas />
        
        {/* Glow orbs */}
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full opacity-5" style={{ background: 'radial-gradient(circle, #00d4ff, transparent)', filter: 'blur(60px)' }} />
        <div className="absolute top-1/2 right-1/4 w-72 h-72 rounded-full opacity-5" style={{ background: 'radial-gradient(circle, #7c3aed, transparent)', filter: 'blur(60px)' }} />

        <div className="relative z-10 text-center max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.3)' }}>
            <span className="w-2 h-2 rounded-full bg-[#00ff88] pulse-dot" />
            <span className="text-xs font-mono text-[#00d4ff]">LUMETRA IA SHIELD ACTIVO — {threatTick.toLocaleString('es')} amenazas bloqueadas</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            <span className="block text-white">Ciberseguridad</span>
            <span className="block" style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed, #00ff88)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Inteligente 24/7
            </span>
          </h1>
          
          <p className="text-xl text-[#4a6a8a] max-w-2xl mx-auto mb-10 leading-relaxed">
            Detecta, bloquea y neutraliza ciberataques <strong className="text-white">antes de que ocurran</strong>. 
            La IA de LUMETRA protege tu empresa en tiempo real, sin intervención humana.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button onClick={() => navigate('/login')} className="btn-cyber group flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-lg"
              style={{ background: 'linear-gradient(135deg, #00d4ff, #0080ff)', color: '#000' }}>
              <Shield className="w-5 h-5" />
              Ver Demo en Vivo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="btn-cyber flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-[#00d4ff]"
              style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.3)' }}>
              <Terminal className="w-5 h-5" />
              Ver Documentación
            </button>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: threatTick, label: 'Amenazas bloqueadas', suffix: '', color: '#00d4ff' },
              { value: 847, label: 'Empresas protegidas', suffix: '+', color: '#00ff88' },
              { value: 99.97, label: 'Uptime garantizado', suffix: '%', color: '#ffb800', decimals: 2 },
              { value: 50, label: 'Respuesta en ms', suffix: 'ms', color: '#7c3aed' },
            ].map((stat, i) => (
              <div key={i} className="glass-card p-5 text-center">
                <div className="text-3xl font-black font-mono mb-1" style={{ color: stat.color }}>
                  {stat.decimals 
                    ? stat.value.toFixed(stat.decimals) + stat.suffix
                    : Math.floor(stat.value).toLocaleString('es') + stat.suffix
                  }
                </div>
                <div className="text-xs text-[#4a6a8a]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE TERMINAL */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card overflow-hidden">
            <div className="flex items-center gap-3 px-5 py-3" style={{ borderBottom: '1px solid rgba(0,212,255,0.1)', background: 'rgba(0,0,0,0.3)' }}>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-[#ff2d55]" />
                <div className="w-3 h-3 rounded-full bg-[#ffb800]" />
                <div className="w-3 h-3 rounded-full bg-[#00ff88]" />
              </div>
              <span className="text-xs font-mono text-[#4a6a8a]">lumetra-ai-shield — threat-monitor</span>
              <div className="ml-auto flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00ff88] pulse-dot" />
                <span className="text-xs font-mono text-[#00ff88]">LIVE</span>
              </div>
            </div>
            <div className="p-5 font-mono text-sm space-y-2 min-h-[180px]"
              style={{ background: 'rgba(0,0,0,0.4)' }}>
              {liveLogs.map((log, i) => (
                <div key={i} className="transition-all duration-300"
                  style={{ opacity: 1 - i * 0.1, color: log.startsWith('🔴') ? '#ff2d55' : '#00ff88' }}>
                  {log}
                </div>
              ))}
              <div className="text-[#4a6a8a] cursor-blink">lumetra@shield:~$</div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4 text-xs font-mono"
              style={{ background: 'rgba(0,212,255,0.1)', color: '#00d4ff', border: '1px solid rgba(0,212,255,0.2)' }}>
              CAPACIDADES IA
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Tecnología que protege <span style={{ color: '#00d4ff' }}>de forma inteligente</span>
            </h2>
            <p className="text-[#4a6a8a] text-lg max-w-2xl mx-auto">
              Combinamos Machine Learning, Threat Intelligence global y Zero Trust para crear la defensa más avanzada disponible para empresas ecuatorianas.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <div key={i} className="glass-card p-6 group hover:scale-[1.02] transition-all duration-300 cursor-default"
                style={{ '--feature-color': f.color }}>
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: `rgba(${parseInt(f.color.slice(1,3),16)},${parseInt(f.color.slice(3,5),16)},${parseInt(f.color.slice(5,7),16)},0.15)`, color: f.color }}>
                  {f.icon}
                </div>
                <h3 className="font-bold text-lg text-white mb-2">{f.title}</h3>
                <p className="text-[#4a6a8a] text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTORS */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#4a6a8a] text-sm mb-8 uppercase tracking-widest">Protegemos todos los sectores</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {SECTORS.map((s, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3 rounded-xl glass-card text-[#4a6a8a] hover:text-[#00d4ff] transition-colors">
                {s.icon}
                <span className="font-medium">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4 text-xs font-mono"
              style={{ background: 'rgba(0,255,136,0.1)', color: '#00ff88', border: '1px solid rgba(0,255,136,0.2)' }}>
              PRECIOS TRANSPARENTES
            </div>
            <h2 className="text-4xl font-black text-white mb-4">Protección accesible para todos</h2>
            <p className="text-[#4a6a8a] text-lg">Sin contratos anuales obligatorios. Sin costos ocultos. Cancela cuando quieras.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {PLANS.map((plan, i) => (
              <div key={i} className={`relative rounded-2xl p-8 ${plan.highlighted ? 'scale-105' : ''}`}
                style={{
                  background: plan.highlighted ? 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(0,128,255,0.05))' : 'rgba(13,26,46,0.8)',
                  border: `1px solid ${plan.highlighted ? plan.color : 'rgba(26,58,92,0.5)'}`,
                  boxShadow: plan.highlighted ? `0 0 40px rgba(0,255,136,0.2)` : 'none'
                }}>
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-black"
                    style={{ background: plan.color }}>
                    {plan.badge}
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                  <p className="text-[#4a6a8a] text-sm mb-4">{plan.desc}</p>
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-black" style={{ color: plan.color }}>{plan.price}</span>
                    <span className="text-[#4a6a8a] pb-1">{plan.period}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-[#e2f0ff]">
                      <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: plan.color }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <button onClick={() => navigate('/login')} className="btn-cyber w-full py-3 rounded-xl font-semibold text-sm transition-all"
                  style={plan.highlighted
                    ? { background: `linear-gradient(135deg, ${plan.color}, #0080ff)`, color: '#000' }
                    : { background: `rgba(${parseInt(plan.color.slice(1,3),16)},${parseInt(plan.color.slice(3,5),16)},${parseInt(plan.color.slice(5,7),16)},0.1)`, color: plan.color, border: `1px solid ${plan.color}40` }
                  }>
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glass-card p-12 relative overflow-hidden" style={{ border: '1px solid rgba(0,212,255,0.3)' }}>
            <div className="absolute inset-0 opacity-5" style={{ background: 'radial-gradient(circle at center, #00d4ff, transparent)' }} />
            <div className="relative z-10">
              <Shield className="w-16 h-16 mx-auto mb-6" style={{ color: '#00d4ff' }} />
              <h2 className="text-4xl font-black text-white mb-4">¿Listo para proteger tu empresa?</h2>
              <p className="text-[#4a6a8a] text-lg mb-8">
                Únete a <strong className="text-white">847+ empresas</strong> que ya confían en LUMETRA para su seguridad digital. 
                Implementación en menos de 24 horas.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button onClick={() => navigate('/login')} className="btn-cyber flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-lg"
                  style={{ background: 'linear-gradient(135deg, #00d4ff, #0080ff)', color: '#000' }}>
                  <Shield className="w-5 h-5" />
                  Activar Protección Ahora
                </button>
              </div>
              <p className="text-[#4a6a8a] text-sm mt-6">14 días gratis • Sin tarjeta de crédito • Setup en minutos</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 px-6 border-t border-[#1a3a5c]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}>
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-white">LUMETRA</span>
          </div>
          <p className="text-[#4a6a8a] text-sm">© 2024 LUMETRA Inc. Todos los derechos reservados. Hecho en Ecuador 🇪🇨</p>
          <div className="flex gap-6 text-sm text-[#4a6a8a]">
            <a href="#" className="hover:text-[#00d4ff] transition-colors">Privacidad</a>
            <a href="#" className="hover:text-[#00d4ff] transition-colors">Términos</a>
            <a href="#" className="hover:text-[#00d4ff] transition-colors">Contacto</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
