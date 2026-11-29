import { createContext, useContext, useMemo, useState } from 'react'

const AuthContext = createContext(null)

function readStoredToken() {
  return localStorage.getItem('muzik_token') || sessionStorage.getItem('muzik_token')
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(readStoredToken)

  const value = useMemo(() => ({
    token,
    saveToken(nextToken, rememberMe = true) {
      localStorage.removeItem('muzik_token')
      sessionStorage.removeItem('muzik_token')
      const storage = rememberMe ? localStorage : sessionStorage
      storage.setItem('muzik_token', nextToken)
      setToken(nextToken)
    },
    clearToken() {
      localStorage.removeItem('muzik_token')
      sessionStorage.removeItem('muzik_token')
      setToken(null)
    },
  }), [token])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider')
  }
  return context
}
