import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signIn, signUp } from '../data/store.js'

export default function Login({ onAuthed }) {
  const [mode, setMode] = useState('signin')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('admin@example.com')
  const [password, setPassword] = useState('admin123')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function submit(e) {
    e.preventDefault()
    setError('')
    try {
      if (mode==='signin') {
        const s = signIn(email, password)
        if (!s) return setError('Invalid email or password')
      } else {
        signUp(name || 'New User', email, password)
      }
      onAuthed()
      navigate('/')
    } catch (err) {
      setError(err.message || String(err))
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={submit} className="bg-white p-8 rounded-xl shadow w-96">
        <h1 className="text-2xl font-bold mb-4 text-center">HR Portal</h1>
        {error && <div className="text-red-600 text-sm mb-2">{error}</div>}
        {mode==='signup' && (
          <input className="w-full p-2 border rounded mb-2" placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} />
        )}
        <input className="w-full p-2 border rounded mb-2" placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="w-full p-2 border rounded mb-4" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="w-full bg-blue-600 text-white py-2 rounded">{mode==='signin'?'Sign In':'Create Account'}</button>
        <div className="text-center text-sm mt-3">
          {mode==='signin' ? (
            <button type="button" className="text-blue-600 underline" onClick={()=>setMode('signup')}>Create an account</button>
          ) : (
            <button type="button" className="text-blue-600 underline" onClick={()=>setMode('signin')}>Have an account? Sign in</button>
          )}
        </div>
        <div className="text-xs text-gray-500 mt-3">
          Demo accounts: admin@example.com / admin123 • john@example.com / john123
        </div>
      </form>
    </div>
  )
}
