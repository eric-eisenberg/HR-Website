import React, { useEffect, useMemo, useState } from 'react'
import { ensureEmployeeProfile, getSession, loadData, saveData, signOut, setSession } from '../data/store.js'

export default function EmployeeDashboard({ onAuthedChange }) {
  const session = getSession()
  const [data, setData] = useState(() => ensureEmployeeProfile(session.email))
  const me = useMemo(() => data.employees.find(e => e.email.toLowerCase()===session.email.toLowerCase()), [data, session])

  useEffect(()=>{ saveData(data) }, [data])

  function handleLogout() { signOut(); setSession(null); onAuthedChange() }

  function saveProfile(patch) {
    setData(prev => ({ ...prev, employees: prev.employees.map(e => e.id===me.id ? { ...e, ...patch } : e) }))
  }

  function submitLeave(e) {
    e.preventDefault()
    const from = e.target.from.value
    const to = e.target.to.value
    const reason = e.target.reason.value
    if (!from || !to) return alert('Pick from/to dates')
    setData(prev => ({ ...prev, leaveRequests: [...prev.leaveRequests, { id:'l-'+Math.random().toString(36).slice(2,8), employeeId: me.id, employeeName: me.name, from, to, reason, status:'pending' }] }))
    e.target.reset()
  }

  function submitService(e) {
    e.preventDefault()
    const title = e.target.title.value
    const details = e.target.details.value
    if (!title) return alert('Add a title')
    setData(prev => ({ ...prev, serviceRequests: [...prev.serviceRequests, { id:'s-'+Math.random().toString(36).slice(2,8), employeeId: me.id, employeeName: me.name, title, details, status:'open' }] }))
    e.target.reset()
  }

  function toggleOnboarding(task) {
    const isDone = me.onboardingDone.includes(task)
    const nextDone = isDone ? me.onboardingDone.filter(t => t!==task) : [...me.onboardingDone, task]
    setData(prev => ({ ...prev, employees: prev.employees.map(e => e.id===me.id ? { ...e, onboardingDone: nextDone } : e) }))
  }

  const myLeaves = data.leaveRequests.filter(l => l.employeeId === me.id)
  const myServices = data.serviceRequests.filter(s => s.employeeId === me.id)

  return (
    <div className="min-h-screen p-6 max-w-5xl mx-auto">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Employee Portal</h1>
        <button onClick={handleLogout} className="bg-red-600 text-white px-3 py-2 rounded">Logout</button>
      </header>

      <div className="grid md:grid-cols-3 gap-6">
        <section className="bg-white p-4 rounded shadow md:col-span-2">
          <h2 className="text-lg font-semibold mb-3">My Profile</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <input defaultValue={me.name} className="p-2 border rounded" onBlur={(e)=>saveProfile({ name: e.target.value })} />
            <input placeholder="Phone" defaultValue={me.phone} className="p-2 border rounded" onBlur={(e)=>saveProfile({ phone: e.target.value })} />
            <input placeholder="Department" defaultValue={me.department} className="p-2 border rounded" onBlur={(e)=>saveProfile({ department: e.target.value })} />
            <input placeholder="Role / Title" defaultValue={me.roleTitle} className="p-2 border rounded" onBlur={(e)=>saveProfile({ roleTitle: e.target.value })} />
          </div>
        </section>

        <section className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-3">Onboarding</h2>
          <ul className="space-y-2">
            {me.onboarding.map((t,i)=>(
              <li key={i} className="flex items-center justify-between border rounded p-2">
                <span className={me.onboardingDone.includes(t)?'line-through text-gray-400':''}>{t}</span>
                <button className="px-2 py-1 border rounded" onClick={()=>toggleOnboarding(t)}>{me.onboardingDone.includes(t)?'Undo':'Done'}</button>
              </li>
            ))}
            {me.onboarding.length===0 && <div className="text-sm text-gray-500">No onboarding items.</div>}
          </ul>
        </section>

        <section className="bg-white p-4 rounded shadow md:col-span-2">
          <h2 className="text-lg font-semibold mb-3">Submit Leave Request</h2>
          <form onSubmit={submitLeave} className="grid grid-cols-1 md:grid-cols-4 gap-2">
            <input type="date" name="from" className="p-2 border rounded" />
            <input type="date" name="to" className="p-2 border rounded" />
            <input name="reason" placeholder="Reason" className="p-2 border rounded md:col-span-2" />
            <button className="px-3 py-2 bg-blue-600 text-white rounded md:col-span-1">Submit</button>
          </form>
          <div className="mt-3 text-sm">
            {myLeaves.map(l=>(<div key={l.id} className="py-1">{l.from}→{l.to} • {l.reason || '—'} — <span className="uppercase">{l.status}</span></div>))}
            {myLeaves.length===0 && <div className="text-gray-500">No leave requests yet.</div>}
          </div>
        </section>

        <section className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-3">Submit Service Request</h2>
          <form onSubmit={submitService} className="space-y-2">
            <input name="title" placeholder="Title" className="p-2 border rounded w-full" />
            <textarea name="details" placeholder="Details" className="p-2 border rounded w-full"></textarea>
            <button className="px-3 py-2 bg-blue-600 text-white rounded">Send</button>
          </form>
          <div className="mt-3 text-sm">
            {myServices.map(s=>(<div key={s.id} className="py-1">{s.title} — <span className="uppercase">{s.status}</span></div>))}
            {myServices.length===0 && <div className="text-gray-500">No service requests yet.</div>}
          </div>
        </section>
      </div>
    </div>
  )
}
