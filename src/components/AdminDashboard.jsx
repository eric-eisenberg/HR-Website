import React, { useEffect, useState } from 'react'
import { loadData, saveData, signOut, setSession } from '../data/store.js'

export default function AdminDashboard({ onAuthedChange }) {
  const [data, setData] = useState(loadData())

  useEffect(()=>{ saveData(data) }, [data])

  function handleLogout() { signOut(); setSession(null); onAuthedChange() }

  function addEmployee() {
    const name = prompt('Name?'); const email = prompt('Email?')
    if (!name || !email) return
    setData(prev => ({ ...prev, employees: [...prev.employees, { id:'e-'+Math.random().toString(36).slice(2,8), email, name, roleTitle:'Employee', department:'', phone:'', onboarding:[], onboardingDone:[] }] }))
  }

  function approveLeave(id, status) {
    setData(prev => ({ ...prev, leaveRequests: prev.leaveRequests.map(l=>l.id===id?{...l, status}:l) }))
  }

  function updateServiceStatus(id, status) {
    setData(prev => ({ ...prev, serviceRequests: prev.serviceRequests.map(s=>s.id===id?{...s, status}:s) }))
  }

  return (
    <div className="min-h-screen p-6 max-w-6xl mx-auto">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <button onClick={handleLogout} className="bg-red-600 text-white px-3 py-2 rounded">Logout</button>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        <section className="bg-white p-4 rounded shadow">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold">Employees</h2>
            <button className="px-3 py-2 bg-green-600 text-white rounded" onClick={addEmployee}>Add</button>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-gray-50"><tr><th className="p-2 text-left">Name</th><th className="p-2 text-left">Email</th><th className="p-2">Onboarding</th></tr></thead>
            <tbody>
              {data.employees.map(emp => (
                <tr key={emp.id} className="border-t">
                  <td className="p-2">{emp.name}</td>
                  <td className="p-2">{emp.email}</td>
                  <td className="p-2">{emp.onboarding.length} items</td>
                </tr>
              ))}
              {data.employees.length===0 && <tr><td className="p-3 text-gray-500" colSpan="3">No employees yet.</td></tr>}
            </tbody>
          </table>
        </section>

        <section className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-2">Leave Requests</h2>
          <ul className="space-y-2">
            {data.leaveRequests.map(lr => (
              <li key={lr.id} className="border rounded p-2 flex justify-between items-center">
                <div>
                  <div className="font-medium">{lr.employeeName} <span className="text-xs text-gray-500">({lr.from} → {lr.to})</span></div>
                  <div className="text-sm text-gray-600">{lr.reason}</div>
                  <div className="text-xs text-gray-500">Status: {lr.status}</div>
                </div>
                <div className="space-x-2">
                  {lr.status==='pending' && (<>
                    <button className="px-2 py-1 bg-green-600 text-white rounded" onClick={()=>approveLeave(lr.id,'approved')}>Approve</button>
                    <button className="px-2 py-1 bg-red-600 text-white rounded" onClick={()=>approveLeave(lr.id,'rejected')}>Reject</button>
                  </>)}
                </div>
              </li>
            ))}
            {data.leaveRequests.length===0 && <div className="text-sm text-gray-500">No leave requests.</div>}
          </ul>
        </section>

        <section className="bg-white p-4 rounded shadow md:col-span-2">
          <h2 className="text-lg font-semibold mb-2">Service Requests</h2>
          <ul className="space-y-2">
            {data.serviceRequests.map(sr => (
              <li key={sr.id} className="border rounded p-2 flex justify-between items-center">
                <div>
                  <div className="font-medium">{sr.title} <span className="text-xs text-gray-500">by {sr.employeeName}</span></div>
                  <div className="text-sm text-gray-600">{sr.details}</div>
                  <div className="text-xs text-gray-500">Status: {sr.status}</div>
                </div>
                <div className="space-x-2">
                  <button className="px-2 py-1 border rounded" onClick={()=>updateServiceStatus(sr.id,'in_progress')}>In Progress</button>
                  <button className="px-2 py-1 border rounded" onClick={()=>updateServiceStatus(sr.id,'resolved')}>Resolved</button>
                </div>
              </li>
            ))}
            {data.serviceRequests.length===0 && <div className="text-sm text-gray-500">No service requests.</div>}
          </ul>
        </section>
      </div>
    </div>
  )
}
