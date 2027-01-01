export const API_BASE_URL = import.meta.env.DEV
  ? ''
  : (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '')

function readToken(payload) {
  return payload?.token ||
    payload?.accessToken ||
    payload?.jwt ||
    payload?.data?.token ||
    payload?.data?.accessToken ||
    payload?.data?.jwt
}

function readUser(payload) {
  return payload?.user ||
    payload?.data?.user ||
    payload?.data?.account ||
    payload?.account ||
    null
}

async function requestAuth(endpoint, credentials) {
  let response
  try {
    response = await fetch(`${API_BASE_URL}/api/auth/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(credentials),
      credentials: 'include',
    })
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        `Unable to reach the authentication server at ${API_BASE_URL}. Check that the backend is running.`,
        { cause: error }
      )
    }
    throw error
  }

  let payload
  try {
    payload = await response.json()
  } catch {
    payload = null
  }

  if (!response.ok) {
    const message = payload?.message || payload?.error || `Request failed (${response.status}).`
    throw new Error(message)
  }

  return {
    token: readToken(payload) || null,
    user: readUser(payload),
  }
}

export function login(credentials) {
  return requestAuth('login', credentials)
}

export function register(credentials) {
  return requestAuth('register', credentials)
}

export function authenticatedFetch(url, options = {}) {
  const token = localStorage.getItem('muzik_token') || sessionStorage.getItem('muzik_token')
  const headers = new Headers(options.headers)

  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  return fetch(url, {
    ...options,
    credentials: 'include',
    headers,
  })
}

export async function becomeArtist() {
  let response
  try {
    response = await authenticatedFetch(`${API_BASE_URL}/api/auth/become-artist`, {
      method: 'PATCH',
      headers: { Accept: 'application/json' },
    })
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        'Unable to reach Muzik right now. Check your connection and try again.',
        { cause: error }
      )
    }
    throw error
  }

  let payload
  try {
    payload = await response.json()
  } catch {
    payload = null
  }

  if (!response.ok) {
    throw new Error(payload?.message || `Unable to upgrade your account (${response.status}).`)
  }

  return payload
}

export default register
