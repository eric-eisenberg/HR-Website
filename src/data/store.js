const KEY = 'hrData_v2'
const SESSION_KEY = 'hrSession_v2'

const clone = (obj) => JSON.parse(JSON.stringify(obj))

const DEFAULTS = {
  users: [
    { id:'u-admin', email:'admin@example.com', password:'admin123', role:'admin', name:'Site Admin' },
    { id:'u-john', email:'john@example.com', password:'john123', role:'employee', name:'John Doe' }
  ],
  employees: [
    { id:'e-john', email:'john@example.com', name:'John Doe', roleTitle:'Developer', department:'Engineering', phone:'', onboarding:['Sign NDA','Setup email'], onboardingDone:[] }
  ],
  leaveRequests: [
    { id:'l-1', employeeId:'e-john', employeeName:'John Doe', from:'2025-09-01', to:'2025-09-05', reason:'Vacation', status:'pending' }
  ],
  serviceRequests: []
}

export function loadData() {
  const raw = localStorage.getItem(KEY)
  if (!raw) return clone(DEFAULTS)
  try {
    const parsed = JSON.parse(raw)
    return { ...clone(DEFAULTS), ...parsed }
  } catch {
    return clone(DEFAULTS)
  }
}

export function saveData(data) { localStorage.setItem(KEY, JSON.stringify(data)) }

export function getSession() {
  const raw = localStorage.getItem(SESSION_KEY)
  return raw ? JSON.parse(raw) : null
}
export function setSession(session) {
  if (!session) localStorage.removeItem(SESSION_KEY)
  else localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

// Mock auth
export function signIn(email, password) {
  const data = loadData()
  const user = data.users.find(u => u.email.toLowerCase()===email.toLowerCase() && u.password===password)
  if (!user) return null
  const session = { id:user.id, email:user.email, role:user.role, name:user.name }
  setSession(session)
  return session
}

export function signUp(name, email, password) {
  const data = loadData()
  if (data.users.some(u => u.email.toLowerCase()===email.toLowerCase())) {
    throw new Error('Email already registered')
  }
  const uid = 'u-' + Math.random().toString(36).slice(2,8)
  const eid = 'e-' + Math.random().toString(36).slice(2,8)
  const user = { id:uid, email, password, role:'employee', name }
  data.users.push(user)
  data.employees.push({ id:eid, email, name, roleTitle:'Employee', department:'', phone:'', onboarding:['Welcome meeting','Read handbook'], onboardingDone:[] })
  saveData(data)
  const session = { id:uid, email, role:'employee', name }
  setSession(session)
  return session
}

export function signOut() { setSession(null) }

export function ensureEmployeeProfile(email) {
  const data = loadData()
  const existingEmp = data.employees.find(e => e.email.toLowerCase()===email.toLowerCase())
  if (!existingEmp) {
    const eid = 'e-' + Math.random().toString(36).slice(2,8)
    const nameGuess = email.split('@')[0].replace(/[._]/g,' ')
    data.employees.push({ id:eid, email, name:nameGuess, roleTitle:'Employee', department:'', phone:'', onboarding:[], onboardingDone:[] })
    saveData(data)
  }
  return loadData()
}
