import { createContext, useContext, useState } from 'react'
import { getUsers, saveUsers } from '../utils/userStore.js'

const AuthContext = createContext()

function readCurrent() {
  try {
    const value = localStorage.getItem('bs_current')
    return value ? JSON.parse(value) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readCurrent)

  function startSession(u) {
    const current = {
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role || 'user',
    }
    localStorage.setItem('bs_current', JSON.stringify(current))
    setUser(current)
    return current
  }

  function register(name, email, password) {
    const users = getUsers()
    if (users.find((u) => u.email === email)) {
      return { ok: false, error: 'Email already registered' }
    }
    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      role: 'user',
      blocked: false,
    }
    saveUsers([...users, newUser])
    startSession(newUser)
    return { ok: true, role: 'user' }
  }

  function login(email, password) {
    const found = getUsers().find(
      (u) => u.email === email && u.password === password
    )
    if (!found) return { ok: false, error: 'Invalid email or password' }
    if (found.blocked) {
      return { ok: false, error: 'Your account is blocked by admin' }
    }
    const current = startSession(found)
    return { ok: true, role: current.role }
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