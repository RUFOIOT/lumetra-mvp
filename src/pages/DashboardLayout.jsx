import { Routes, Route } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import Overview from './dashboard/Overview'
import Threats from './dashboard/Threats'
import Scanner from './dashboard/Scanner'
import Network from './dashboard/Network'
import Reports from './dashboard/Reports'
import Alerts from './dashboard/Alerts'
import DashSettings from './dashboard/DashSettings'

export default function DashboardLayout({ onLogout }) {
  return (
    <div className="flex min-h-screen bg-[#050b14]">
      <Sidebar onLogout={onLogout} alertCount={3} />
      <main className="flex-1 overflow-auto">
        <Routes>
          <Route index element={<Overview />} />
          <Route path="threats" element={<Threats />} />
          <Route path="scanner" element={<Scanner />} />
          <Route path="network" element={<Network />} />
          <Route path="reports" element={<Reports />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="settings" element={<DashSettings />} />
        </Routes>
      </main>
    </div>
  )
}
