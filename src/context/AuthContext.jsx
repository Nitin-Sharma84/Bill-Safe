import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

function readJSON(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readJSON('bs_current', null))

  function register(name, email, password) {
    const users = readJSON('bs_users', [])
    if (users.find((u) => u.email === email)) {
      return { ok: false, error: 'Email already registered' }
    }
    const newUser = { id: Date.now(), name, email, password }
    localStorage.setItem('bs_users', JSON.stringify([...users, newUser]))
    const current = { id: newUser.id, name, email }
    localStorage.setItem('bs_current', JSON.stringify(current))
    setUser(current)
    return { ok: true }
  }

  function login(email, password) {
    const users = readJSON('bs_users', [])
    const found = users.find((u) => u.email === email && u.password === password)
    if (!found) return { ok: false, error: 'Invalid email or password' }
    const current = { id: found.id, name: found.name, email: found.email }
    localStorage.setItem('bs_current', JSON.stringify(current))
    setUser(current)
    return { ok: true }
  }

  function logout() {
    localStorage.removeItem('bs_current')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}