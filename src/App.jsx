import { Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Landing from './pages/Landing'
import Login from './pages/Login'
import DashboardLayout from './pages/DashboardLayout'

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={
        isAuthenticated 
          ? <Navigate to="/dashboard" replace />
          : <Login onLogin={() => setIsAuthenticated(true)} />
      } />
      <Route path="/dashboard/*" element={
        isAuthenticated 
          ? <DashboardLayout onLogout={() => setIsAuthenticated(false)} />
          : <Navigate to="/login" replace />
      } />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
