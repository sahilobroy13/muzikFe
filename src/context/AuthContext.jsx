import {
  createContext,
  useContext,
  useCallback,
  useMemo,
  useState,
} from 'react'

const AuthContext = createContext(null)

const API_BASE_URL = import.meta.env.DEV
  ? ''
  : (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '')

function readStoredToken() {
  return localStorage.getItem('muzik_token') || sessionStorage.getItem('muzik_token')
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(readStoredToken)
  const [user, setUser] = useState(null)

  const refreshUser = useCallback(async (sessionToken = token) => {
    try {
      const headers = { Accept: 'application/json' }
      if (sessionToken) {
        headers.Authorization = `Bearer ${sessionToken}`
      }

      const response = await fetch(
        `${API_BASE_URL}/api/auth/me`,
        {
          method: 'GET',
          credentials: 'include',
          headers,
        }
      )

      if (!response.ok) {
        setUser(null)
        return null
      }

      const payload = await response.json()
      const currentUser =
        payload.user ??
        payload.data?.user ??
        payload.account ??
        payload.data?.account ??
        (payload.data && typeof payload.data === 'object' && payload.data.username
          ? payload.data
          : payload.username
            ? payload
            : null)

      setUser(currentUser)
      return currentUser
    } catch (error) {
      console.error('Unable to verify session:', error)
      setUser(null)
      return null
    }
  }, [token])

  const value = useMemo(() => ({
    token,
    user,
    refreshUser,
    saveToken(nextToken, rememberMe = true) {
      localStorage.removeItem('muzik_token')
      sessionStorage.removeItem('muzik_token')
      if (!nextToken) return
      const storage = rememberMe ? localStorage : sessionStorage
      storage.setItem('muzik_token', nextToken)
      setToken(nextToken)
    },
    clearToken() {
      localStorage.removeItem('muzik_token')
      sessionStorage.removeItem('muzik_token')
      setToken(null)
      setUser(null)
    },
    setUser,
  }), [token, user, refreshUser])

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error(
      'useAuth must be used inside an AuthProvider'
    )
  }

  return context
}
