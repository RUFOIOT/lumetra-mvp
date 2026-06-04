import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Shield, Eye, EyeOff, Lock, User, AlertCircle, CheckCircle } from 'lucide-react'

export default function Login({ onLogin }) {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [step, setStep] = useState('idle') // idle | scanning | success

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    setStep('scanning')
    
    // Simulate AI security scan
    await new Promise(r => setTimeout(r, 2000))
    
    // Accept demo credentials or any non-empty input
    if ((email === 'demo' || email === 'demo@lumetra.io' || email.length > 2) && 
        (password === 'lumetra2024' || password.length > 2)) {
      setStep('success')
      await new Promise(r => setTimeout(r, 1000))
      onLogin()
      navigate('/dashboard')
    } else {
      setStep('idle')
      setError('Credenciales inválidas. Usa demo / lumetra2024')
      setLoading(false)
    }
  }

  const SCAN_STEPS = [
    'Verificando identidad...',
    'Análisis de riesgo en progreso...',
    'Validando dispositivo seguro...',
    'Estableciendo sesión cifrada...',
  ]
  const [scanStep, setScanStep] = useState(0)
  
  useState(() => {
    if (step === 'scanning') {
      let i = 0
      const iv = setInterval(() => {
        i++
        setScanStep(i)
        if (i >= SCAN_STEPS.length - 1) clearInterval(iv)
      }, 500)
    }
  })

  return (
    <div className="min-h-screen bg-[#050b14] cyber-grid flex items-center justify-center px-4">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #00d4ff, transparent)', filter: 'blur(80px)' }} />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
            style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}>
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-black text-white tracking-wider">LUMETRA</h1>
          <p className="text-[#4a6a8a] text-sm mt-1">Panel de Control de Seguridad</p>
        </div>

        <div className="glass-card p-8">
          {step === 'scanning' ? (
            <div className="py-8 text-center">
              <div className="relative w-20 h-20 mx-auto mb-6">
                <div className="absolute inset-0 rounded-full border-2 border-[#00d4ff] opacity-20" />
                <div className="absolute inset-0 rounded-full border-t-2 border-[#00d4ff] animate-spin" />
                <div className="absolute inset-3 rounded-full border-t-2 border-[#7c3aed] animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.8s' }} />
                <Shield className="absolute inset-0 m-auto w-7 h-7 text-[#00d4ff]" />
              </div>
              <p className="text-[#00d4ff] font-mono text-sm mb-4">Verificando acceso seguro...</p>
              <div className="space-y-2">
                {SCAN_STEPS.slice(0, scanStep + 1).map((s, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <CheckCircle className="w-4 h-4 text-[#00ff88] flex-shrink-0" />
                    <span className="text-[#e2f0ff]">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : step === 'success' ? (
            <div className="py-8 text-center">
              <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center glow-green"
                style={{ background: 'rgba(0,255,136,0.1)', border: '2px solid #00ff88' }}>
                <CheckCircle className="w-10 h-10 text-[#00ff88]" />
              </div>
              <p className="text-[#00ff88] font-bold text-lg">Acceso Autorizado</p>
              <p className="text-[#4a6a8a] text-sm mt-1">Cargando dashboard...</p>
            </div>
          ) : (
            <>
              <h2 className="text-xl font-bold text-white mb-1">Iniciar Sesión</h2>
              <p className="text-[#4a6a8a] text-sm mb-6">Ingresa tus credenciales para acceder al panel</p>

              {error && (
                <div className="flex items-center gap-3 p-3 rounded-lg mb-4 text-sm"
                  style={{ background: 'rgba(255,45,85,0.1)', border: '1px solid rgba(255,45,85,0.3)', color: '#ff2d55' }}>
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-[#4a6a8a] mb-2 uppercase tracking-wider">Usuario / Email</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4a6a8a]" />
                    <input
                      type="text"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="demo"
                      className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#050b14] text-white text-sm outline-none transition-all"
                      style={{ border: '1px solid rgba(0,212,255,0.2)' }}
                      onFocus={e => e.target.style.borderColor = 'rgba(0,212,255,0.6)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(0,212,255,0.2)'}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#4a6a8a] mb-2 uppercase tracking-wider">Contraseña</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4a6a8a]" />
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="lumetra2024"
                      className="w-full pl-10 pr-12 py-3 rounded-lg bg-[#050b14] text-white text-sm outline-none transition-all"
                      style={{ border: '1px solid rgba(0,212,255,0.2)' }}
                      onFocus={e => e.target.style.borderColor = 'rgba(0,212,255,0.6)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(0,212,255,0.2)'}
                    />
                    <button type="button" onClick={() => setShowPass(!showPass)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4a6a8a] hover:text-[#00d4ff] transition-colors">
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button type="submit" disabled={loading}
                  className="btn-cyber w-full py-3 rounded-xl font-bold text-sm mt-2"
                  style={{ background: 'linear-gradient(135deg, #00d4ff, #0080ff)', color: '#000', opacity: loading ? 0.7 : 1 }}>
                  {loading ? 'Verificando...' : 'Acceder al Panel'}
                </button>
              </form>

              <div className="mt-6 p-4 rounded-lg" style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.1)' }}>
                <p className="text-xs text-[#4a6a8a] font-mono">
                  <span className="text-[#00d4ff]">DEMO:</span> usuario: <strong className="text-white">demo</strong> · contraseña: <strong className="text-white">lumetra2024</strong>
                </p>
              </div>
            </>
          )}
        </div>

        <button onClick={() => navigate('/')} className="mt-4 w-full text-center text-sm text-[#4a6a8a] hover:text-[#00d4ff] transition-colors py-2">
          ← Volver al inicio
        </button>
      </div>
    </div>
  )
}
