import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/Login.jsx'
import AdminDashboard from './components/AdminDashboard.jsx'
import EmployeeDashboard from './components/EmployeeDashboard.jsx'
import { getSession } from './data/store.js'

export default function App() {
  const [session, setSession] = useState(getSession())

  useEffect(() => {
    const handler = () => setSession(getSession())
    window.addEventListener('storage', handler)
    return () => window.removeEventListener('storage', handler)
  }, [])

  const isAdmin = session?.role === 'admin'

  return (
    <Router>
      <Routes>
        <Route path="/" element={!session ? <Login onAuthed={()=>setSession(getSession())} /> : <Navigate to={isAdmin?'/admin':'/employee'} />} />
        <Route path="/admin" element={session && isAdmin ? <AdminDashboard onAuthedChange={()=>setSession(getSession())} /> : <Navigate to="/" />} />
        <Route path="/employee" element={session && !isAdmin ? <EmployeeDashboard onAuthedChange={()=>setSession(getSession())} /> : <Navigate to="/" />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  )
}
