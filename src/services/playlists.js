import { API_BASE_URL, authenticatedFetch } from './auth'

async function requestPlaylist(path, options = {}) {
  const response = await authenticatedFetch(
    `${API_BASE_URL}/api/playlist${path}`,
    options
  )
  let payload

  try {
    payload = await response.json()
  } catch {
    payload = null
  }

  if (!response.ok) {
    const message = typeof payload === 'string'
      ? payload
      : payload?.message || `Playlist request failed (${response.status}).`
    throw new Error(message)
  }

  return payload
}

export async function getPlaylists(signal) {
  const payload = await requestPlaylist('/', { signal })
  const playlists = payload?.playlists ?? payload?.data?.playlists ?? []
  return Array.isArray(playlists) ? playlists : []
}

export function createPlaylist({ name, description, visibility, coverImage }) {
  const body = new FormData()
  body.append('name', name)
  body.append('description', description)
  body.append('visibility', visibility)
  body.append('coverImage', coverImage)

  return requestPlaylist('/', {
    method: 'POST',
    body,
  })
}

export function getPlaylist(id, signal) {
  return requestPlaylist(`/${encodeURIComponent(id)}`, { signal })
}

export function deletePlaylist(id) {
  return requestPlaylist(`/${encodeURIComponent(id)}`, { method: 'DELETE' })
}

export function addSongToPlaylist(playlistId, songId) {
  return requestPlaylist(`/${encodeURIComponent(playlistId)}/songs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ songId }),
  })
}
