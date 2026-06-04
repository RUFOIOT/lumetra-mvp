import { useState, useRef, useEffect } from 'react'
import { Zap, Send, Bot, User, Loader } from 'lucide-react'
import { getAIResponse } from '../../data/threats'

const QUICK_QUESTIONS = [
  '¿Cuál es mi score de seguridad?',
  'Analizar vulnerabilidades activas',
  'Reporte de ataques DDoS',
  'Estado del antiphishing',
]

function MessageContent({ text }) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  return (
    <div className="text-sm leading-relaxed whitespace-pre-wrap">
      {parts.map((part, i) =>
        i % 2 === 1 ? <strong key={i} className="text-white">{part}</strong> : part
      )}
    </div>
  )
}

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hola, soy **LUMETRA AI**. Analizo tu postura de seguridad en tiempo real.\n\n¿En qué puedo ayudarte hoy? Puedo analizar amenazas, vulnerabilidades, reportes de ataques, y recomendarte acciones de mitigación.',
      timestamp: new Date(),
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async (text) => {
    const msg = text || input.trim()
    if (!msg) return
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: msg, timestamp: new Date() }])
    setLoading(true)
    await new Promise(r => setTimeout(r, 800 + Math.random() * 600))
    const response = getAIResponse(msg)
    setMessages(prev => [...prev, { role: 'assistant', content: response, timestamp: new Date() }])
    setLoading(false)
  }

  return (
    <div className="glass-card h-full flex flex-col" style={{ minHeight: '500px' }}>
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-[#1a3a5c]">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #7c3aed, #00d4ff)' }}>
          <Zap className="w-5 h-5 text-white" />
        </div>
        <div>
          <div className="text-sm font-bold text-white">LUMETRA AI</div>
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] pulse-dot" />
            <span className="text-[10px] text-[#00ff88] font-mono">Analizando sistema</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs`}
              style={msg.role === 'assistant'
                ? { background: 'linear-gradient(135deg, #7c3aed, #00d4ff)' }
                : { background: 'rgba(0,212,255,0.2)', color: '#00d4ff' }
              }>
              {msg.role === 'assistant' ? <Bot className="w-4 h-4 text-white" /> : <User className="w-4 h-4" />}
            </div>
            <div className={`max-w-[85%] rounded-2xl p-3 text-sm ${
              msg.role === 'user'
                ? 'text-white'
                : 'text-[#e2f0ff]'
            }`}
              style={msg.role === 'user'
                ? { background: 'rgba(0,212,255,0.15)', border: '1px solid rgba(0,212,255,0.2)' }
                : { background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)' }
              }>
              <MessageContent text={msg.content} />
              <div className="text-[10px] mt-2 opacity-50">
                {msg.timestamp.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #00d4ff)' }}>
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="p-3 rounded-2xl" style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)' }}>
              <div className="flex gap-1 items-center h-5">
                {[0, 1, 2].map(i => (
                  <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#7c3aed]"
                    style={{ animation: `pulse 1s ${i * 0.2}s ease-in-out infinite` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick questions */}
      <div className="px-4 pb-2 flex gap-2 overflow-x-auto">
        {QUICK_QUESTIONS.map((q, i) => (
          <button key={i} onClick={() => sendMessage(q)}
            className="flex-shrink-0 text-[10px] px-3 py-1.5 rounded-full transition-all hover:border-[#00d4ff] hover:text-[#00d4ff]"
            style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.15)', color: '#4a6a8a', whiteSpace: 'nowrap' }}>
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 pt-2 border-t border-[#1a3a5c]">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
            placeholder="Pregunta sobre tu seguridad..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-[#050b14] text-white text-sm outline-none"
            style={{ border: '1px solid rgba(0,212,255,0.2)' }}
            disabled={loading}
          />
          <button onClick={() => sendMessage()} disabled={loading || !input.trim()}
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all disabled:opacity-40"
            style={{ background: 'linear-gradient(135deg, #00d4ff, #0080ff)', color: '#000' }}>
            {loading ? <Loader className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  )
}
