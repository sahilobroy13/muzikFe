import { API_BASE_URL, authenticatedFetch } from './auth'

function normalizeSong(song) {
  const artist = song.artist_id

  return {
    id: String(song._id ?? song.id ?? song.song_url),
    title: song.title || 'Untitled track',
    artist: typeof artist === 'object' && artist !== null
      ? artist.username || 'Unknown artist'
      : 'Unknown artist',
    audioUrl: song.song_url || song.audioUrl || '',
    cover: song.cover || '',
    duration: song.duration ?? '',
  }
}

async function requestSongs(path, signal) {
  const response = await authenticatedFetch(`${API_BASE_URL}${path}`, { signal })
  let payload

  try {
    payload = await response.json()
  } catch {
    payload = null
  }

  if (!response.ok) {
    const message = payload?.message || `Unable to load songs (${response.status}).`
    throw new Error(message)
  }

  return payload
}

export async function getSongs(signal) {
  const payload = await requestSongs('/api/songs', signal)
  const songs = payload?.songs ?? payload?.data?.songs ?? []
  return Array.isArray(songs) ? songs.map(normalizeSong) : []
}

export async function searchSongs(query, signal) {
  const params = new URLSearchParams({ q: query })
  console.log(signal);
  try {
    const payload = await requestSongs(`/api/songs/search?${params}`, signal)
    const songs = payload?.suggestions ?? payload?.data?.suggestions ?? []
    return Array.isArray(songs) ? songs.map(normalizeSong) : []
  } catch (error) {
    if (error.message === 'No results found.') {
      return []
    }
    throw error
  }
}

export async function uploadSong(formData, signal) {
  let response

  try {
    response = await authenticatedFetch(
      `${API_BASE_URL}/api/songs/artist/create-music`,
      {
        method: 'POST',
        body: formData,
        signal,
      },
    )
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        'Unable to reach the upload server. Check that the backend is running.',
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
    throw new Error(payload?.message || payload?.error || `Unable to upload song (${response.status}).`)
  }

  return payload
}