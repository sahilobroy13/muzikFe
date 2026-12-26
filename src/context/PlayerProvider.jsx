import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { PlayerContext } from './playerContext'

function getTrackId(track) {
  return track?.id ?? track?._id ?? track?.song_url
}

export function PlayerProvider({ children }) {
  const audioRef = useRef(null)
  const [queue, setQueue] = useState([])
  const [currentIndex, setCurrentIndex] = useState(-1)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.65)
  const [muted, setMuted] = useState(false)
  const [shuffle, setShuffle] = useState(false)
  const [repeatMode, setRepeatMode] = useState('off')
  const [likedIds, setLikedIds] = useState(() => new Set())
  const [queueOpen, setQueueOpen] = useState(false)
  const [error, setError] = useState('')

  const currentTrack = queue[currentIndex] ?? null

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
      audioRef.current.muted = muted
    }
  }, [volume, muted])

  const playTrackAt = useCallback(async (tracks, index) => {
    const track = tracks[index]
    const audio = audioRef.current

    setQueue(tracks)
    setCurrentIndex(index)
    setCurrentTime(0)
    setError('')

    if (!track?.audioUrl || !audio) {
      audio?.pause()
      setIsPlaying(false)
      setError('This track does not have an audio file.')
      return
    }

    audio.src = track.audioUrl
    audio.currentTime = 0
    audio.load()

    try {
      await audio.play()
      setIsPlaying(true)
    } catch (playError) {
      setIsPlaying(false)
      setError(playError instanceof Error ? playError.message : 'Unable to play this track.')
    }
  }, [])

  const playSong = useCallback((song, tracks = []) => {
    const nextQueue = tracks.length ? tracks : [song]
    const songId = getTrackId(song)
    const index = nextQueue.findIndex((track) => getTrackId(track) === songId)
    void playTrackAt(nextQueue, index < 0 ? 0 : index)
  }, [playTrackAt])

  const addToQueue = useCallback((song) => {
    setQueue((tracks) => (
      tracks.some((track) => getTrackId(track) === getTrackId(song))
        ? tracks
        : [...tracks, song]
    ))
    setQueueOpen(true)
  }, [])

  const togglePlayback = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      if (!currentTrack) {
        if (queue.length) {
          await playTrackAt(queue, 0)
        } else {
          setError('Choose a track to start playback.')
        }
        return
      }

      try {
        await audio.play()
        setError('')
        setIsPlaying(true)
      } catch (playError) {
        setIsPlaying(false)
        setError(playError instanceof Error ? playError.message : 'Unable to play this track.')
      }
    } else {
      audio.pause()
      setIsPlaying(false)
    }
  }, [currentTrack, playTrackAt, queue])

  const nextTrack = useCallback(() => {
    if (!queue.length) return

    if (shuffle && queue.length > 1) {
      const choices = queue.map((_, index) => index).filter((index) => index !== currentIndex)
      const nextIndex = choices[Math.floor(Math.random() * choices.length)]
      void playTrackAt(queue, nextIndex)
      return
    }

    if (currentIndex < queue.length - 1) {
      void playTrackAt(queue, currentIndex + 1)
    } else if (repeatMode === 'all') {
      void playTrackAt(queue, 0)
    } else {
      audioRef.current?.pause()
      setIsPlaying(false)
      setCurrentTime(0)
    }
  }, [currentIndex, playTrackAt, queue, repeatMode, shuffle])

  const previousTrack = useCallback(() => {
    const audio = audioRef.current
    if (!queue.length) return

    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0
      setCurrentTime(0)
      return
    }

    const previousIndex = currentIndex > 0
      ? currentIndex - 1
      : repeatMode === 'all'
        ? queue.length - 1
        : currentIndex

    if (previousIndex >= 0) {
      void playTrackAt(queue, previousIndex)
    }
  }, [currentIndex, playTrackAt, queue, repeatMode])

  const handleEnded = useCallback(() => {
    if (repeatMode === 'one' && audioRef.current) {
      audioRef.current.currentTime = 0
      void audioRef.current.play().catch((playError) => {
        setIsPlaying(false)
        setError(playError instanceof Error ? playError.message : 'Unable to replay this track.')
      })
      return
    }
    nextTrack()
  }, [nextTrack, repeatMode])

  const toggleLike = useCallback((track) => {
    const id = getTrackId(track)
    setLikedIds((previous) => {
      const next = new Set(previous)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const cycleRepeat = useCallback(() => {
    setRepeatMode((mode) => (
      mode === 'off' ? 'all' : mode === 'all' ? 'one' : 'off'
    ))
  }, [])

  const seekTo = useCallback((time) => {
    if (audioRef.current && Number.isFinite(time)) {
      audioRef.current.currentTime = time
      setCurrentTime(time)
    }
  }, [])

  const value = useMemo(() => ({
    currentTrack,
    currentTime,
    duration,
    error,
    addToQueue,
    isLiked: currentTrack ? likedIds.has(getTrackId(currentTrack)) : false,
    isPlaying,
    muted,
    nextTrack,
    playSong,
    previousTrack,
    queue,
    queueOpen,
    repeatMode,
    seekTo,
    setMuted,
    setQueueOpen,
    setShuffle,
    setVolume,
    shuffle,
    toggleLike,
    togglePlayback,
    toggleRepeat: cycleRepeat,
    volume,
  }), [
    currentTrack,
    currentTime,
    duration,
    error,
    addToQueue,
    isPlaying,
    likedIds,
    muted,
    nextTrack,
    playSong,
    previousTrack,
    queue,
    queueOpen,
    repeatMode,
    seekTo,
    shuffle,
    toggleLike,
    togglePlayback,
    cycleRepeat,
    volume,
  ])

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        className="hidden"
        preload="metadata"
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 0)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={handleEnded}
        onError={() => {
          if (currentTrack?.audioUrl) {
            setIsPlaying(false)
            setError('The audio file could not be loaded.')
          }
        }}
      />
    </PlayerContext.Provider>
  )
}
