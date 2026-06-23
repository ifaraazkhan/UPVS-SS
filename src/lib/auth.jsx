// Cosmetic auth for the React-only demo. Session persists in localStorage so a
// page refresh doesn't log the user out. NOT secure — the real spec uses a Node
// backend with bcrypt + JWT/session cookies.

import { createContext, useContext, useEffect, useState } from 'react'
import { users } from '../data/seed.js'

const SESSION_KEY = 'yachika.session.v1'
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const raw = localStorage.getItem(SESSION_KEY)
    if (raw) {
      try { setUser(JSON.parse(raw)) } catch { /* ignore */ }
    }
    setReady(true)
  }, [])

  function login(username, password) {
    const found = users.find(
      (u) => u.username === username.trim() && u.password === password
    )
    if (!found) {
      throw new Error('अमान्य उपयोगकर्ता नाम या पासवर्ड (Invalid username or password)')
    }
    const session = { id: found.id, username: found.username, displayName: found.displayName }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setUser(session)
    return session
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, ready, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
