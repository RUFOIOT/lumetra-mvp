import { NavLink } from 'react-router-dom'
import { Shield, LayoutDashboard, Search, FileText, Settings, Activity, Bell, LogOut, Zap, Globe } from 'lucide-react'

const NAV_ITEMS = [
  { to: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Overview', end: true },
  { to: '/dashboard/threats', icon: <Activity className="w-5 h-5" />, label: 'Amenazas' },
  { to: '/dashboard/scanner', icon: <Search className="w-5 h-5" />, label: 'Scanner' },
  { to: '/dashboard/network', icon: <Globe className="w-5 h-5" />, label: 'Red' },
  { to: '/dashboard/reports', icon: <FileText className="w-5 h-5" />, label: 'Reportes' },
  { to: '/dashboard/alerts', icon: <Bell className="w-5 h-5" />, label: 'Alertas' },
  { to: '/dashboard/settings', icon: <Settings className="w-5 h-5" />, label: 'Config' },
]

export default function Sidebar({ onLogout, alertCount = 3 }) {
  return (
    <aside className="hidden md:flex flex-col w-16 lg:w-60 min-h-screen flex-shrink-0"
      style={{ background: 'rgba(5,11,20,0.95)', borderRight: '1px solid rgba(0,212,255,0.1)' }}>
      
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-[#1a3a5c]">
        <div className="w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}>
          <Shield className="w-5 h-5 text-white" />
        </div>
        <div className="hidden lg:block overflow-hidden">
          <div className="font-black text-white tracking-wider text-sm">LUMETRA</div>
          <div className="flex items-center gap-1 mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] pulse-dot" />
            <span className="text-[10px] font-mono text-[#00ff88]">SHIELD ACTIVO</span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group ${
                isActive
                  ? 'text-[#00d4ff]'
                  : 'text-[#4a6a8a] hover:text-white'
              }`
            }
            style={({ isActive }) => isActive ? {
              background: 'rgba(0,212,255,0.1)',
              border: '1px solid rgba(0,212,255,0.2)',
            } : {}}
          >
            {({ isActive }) => (
              <>
                <span className={`flex-shrink-0 ${isActive ? 'text-[#00d4ff]' : 'group-hover:text-white'}`}>
                  {item.icon}
                </span>
                <span className="hidden lg:block text-sm font-medium">{item.label}</span>
                {item.label === 'Alertas' && alertCount > 0 && (
                  <span className="hidden lg:flex ml-auto w-5 h-5 rounded-full text-xs font-bold items-center justify-center"
                    style={{ background: '#ff2d55', color: '#fff' }}>
                    {alertCount}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-2 py-4 border-t border-[#1a3a5c] space-y-2">
        <div className="hidden lg:flex items-center gap-3 px-3 py-2 rounded-xl" style={{ background: 'rgba(0,255,136,0.05)' }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
            style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)', color: '#fff' }}>
            A
          </div>
          <div className="overflow-hidden">
            <div className="text-xs font-medium text-white">Admin</div>
            <div className="text-[10px] text-[#4a6a8a] truncate">admin@lumetra.io</div>
          </div>
        </div>
        <button onClick={onLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-[#4a6a8a] hover:text-[#ff2d55] transition-colors">
          <LogOut className="w-5 h-5 flex-shrink-0" />
          <span className="hidden lg:block text-sm">Salir</span>
        </button>
      </div>
    </aside>
  )
}
