import { useRef, useState } from "react";
import {
  Heart,
  ListMusic,
  Maximize2,
  Pause,
  Play,
  Repeat1,
  Repeat2,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume1,
  Volume2,
  VolumeX,
} from "lucide-react";
import { usePlayer } from "../context/playerContext";

function toSeconds(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value !== "string") return 0;

  const parts = value.split(":").map(Number);
  if (parts.some((part) => !Number.isFinite(part))) return 0;
  return parts.reduce((total, part) => total * 60 + part, 0);
}

function formatTime(value) {
  const seconds = Math.max(0, Math.floor(value || 0));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

const iconButtonClass =
  "flex h-8 w-8 items-center justify-center rounded-full text-[#9da0a7] transition hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-40";

export default function Playbar() {
  const playerRef = useRef(null);
  const [fullscreenError, setFullscreenError] = useState("");
  const {
    currentTrack,
    currentTime,
    duration,
    error,
    isLiked,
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
    toggleRepeat,
    volume,
  } = usePlayer();

  const totalDuration = duration || toSeconds(currentTrack?.duration);

  async function toggleFullscreen() {
    try {
      setFullscreenError("");
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (playerRef.current?.requestFullscreen) {
        await playerRef.current.requestFullscreen();
      }
    } catch {
      setFullscreenError("Fullscreen is not available in this browser.");
    }
  }

  return (
    <footer
      ref={playerRef}
      aria-label="Music player"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#292c32] bg-[#15171c]/95 px-3 text-white backdrop-blur-md"
    >
      {queueOpen && (
        <section
          aria-label="Playback queue"
          className="absolute bottom-[calc(100%+3rem)] right-3 mb-2 max-h-72 w-72 overflow-y-auto rounded-md border border-[#292c32] bg-[#191b20] p-3 shadow-xl sm:bottom-full"
        >
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-xs font-semibold">Playback queue</h2>
            <button
              type="button"
              className="text-xs text-[#a8abb2] hover:text-white"
              onClick={() => setQueueOpen(false)}
            >
              Close
            </button>
          </div>
          {queue.length ? (
            <ol className="space-y-1">
              {queue.map((track, index) => (
                <li key={track.id || track.audioUrl || index}>
                  <button
                    type="button"
                    className={`w-full truncate rounded px-2 py-1.5 text-left text-xs hover:bg-white/5 ${
                      currentTrack?.id === track.id ? "text-[#ed704d]" : "text-[#d4d5d8]"
                    }`}
                    onClick={() => playSong(track, queue)}
                  >
                    {index + 1}. {track.title} <span className="text-[#7e828a]">· {track.artist}</span>
                  </button>
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-xs text-[#8d9199]">Add a track to start a queue.</p>
          )}
        </section>
      )}

      <div className="mx-auto flex min-h-[76px] max-w-[1600px] items-center gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-2 md:w-[25%] md:flex-none">
          {currentTrack?.cover ? (
            <img
              src={currentTrack.cover}
              alt=""
              className="h-10 w-10 shrink-0 rounded object-cover"
            />
          ) : (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#282a30] text-[#ed704d]">
              <ListMusic size={16} aria-hidden="true" />
            </div>
          )}
          <div className="min-w-0">
            <p className="truncate text-[10px] font-semibold text-white">
              {currentTrack?.title || "Choose a track"}
            </p>
            <p className="truncate text-[8px] text-[#7e828a]">
              {currentTrack?.artist || "Your uploaded music"}
            </p>
          </div>
          <button
            type="button"
            className="ml-1 shrink-0 text-[#777b83] hover:text-[#e96c49] disabled:opacity-40"
            aria-label={isLiked ? "Unlike track" : "Like track"}
            aria-pressed={isLiked}
            disabled={!currentTrack}
            onClick={() => currentTrack && toggleLike(currentTrack)}
          >
            <Heart size={14} fill={isLiked ? "currentColor" : "none"} />
          </button>
        </div>

        <div className="flex min-w-0 flex-[1.4] flex-col items-center">
          <div className="flex items-center gap-1 sm:gap-3">
            <button
              type="button"
              className={`${iconButtonClass} ${shuffle ? "text-[#ed704d]" : ""} hidden sm:flex`}
              aria-label="Toggle shuffle"
              aria-pressed={shuffle}
              onClick={() => setShuffle((enabled) => !enabled)}
            >
              <Shuffle size={14} />
            </button>
            <button
              type="button"
              className={iconButtonClass}
              aria-label="Previous track"
              disabled={!currentTrack}
              onClick={previousTrack}
            >
              <SkipBack size={16} fill="currentColor" />
            </button>
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ed704d] text-[#141519] transition hover:bg-[#f18a6e] disabled:cursor-not-allowed disabled:opacity-40"
              aria-label={isPlaying ? "Pause" : "Play"}
              disabled={!currentTrack}
              onClick={togglePlayback}
            >
              {isPlaying
                ? <Pause size={15} fill="currentColor" />
                : <Play size={15} fill="currentColor" />}
            </button>
            <button
              type="button"
              className={iconButtonClass}
              aria-label="Next track"
              disabled={!queue.length}
              onClick={nextTrack}
            >
              <SkipForward size={16} fill="currentColor" />
            </button>
            <button
              type="button"
              className={`${iconButtonClass} ${repeatMode !== "off" ? "text-[#ed704d]" : ""} hidden sm:flex`}
              aria-label={`Repeat ${repeatMode}`}
              aria-pressed={repeatMode !== "off"}
              onClick={toggleRepeat}
            >
              {repeatMode === "one" ? <Repeat1 size={14} /> : <Repeat2 size={14} />}
            </button>
          </div>

          <div className="mt-1 flex w-full max-w-[480px] items-center gap-2">
            <span className="w-7 text-right text-[8px] tabular-nums text-[#777b83]">
              {formatTime(currentTime)}
            </span>
            <input
              aria-label="Track position"
              type="range"
              min="0"
              max={totalDuration || 0}
              step="1"
              value={Math.min(currentTime, totalDuration || 0)}
              disabled={!currentTrack || !totalDuration}
              onChange={(event) => seekTo(Number(event.target.value))}
              className="h-1 min-w-0 flex-1 cursor-pointer accent-[#ed704d] disabled:cursor-not-allowed"
            />
            <span className="w-7 text-[8px] tabular-nums text-[#777b83]">
              {formatTime(totalDuration)}
            </span>
          </div>
          {(error || fullscreenError) && (
            <p className="absolute bottom-full mb-2 max-w-[90vw] truncate text-[10px] text-red-300" role="status">
              {error || fullscreenError}
            </p>
          )}
        </div>

        <div className="flex flex-1 items-center justify-end gap-1 md:w-[25%] md:flex-none md:gap-2">
          <button
            type="button"
            className={`${iconButtonClass} ${queueOpen ? "text-[#ed704d]" : ""}`}
            aria-label="Toggle playback queue"
            aria-pressed={queueOpen}
            onClick={() => setQueueOpen((open) => !open)}
          >
            <ListMusic size={16} />
          </button>
          <button
            type="button"
            className={iconButtonClass}
            aria-label={muted || volume === 0 ? "Unmute" : "Mute"}
            onClick={() => setMuted((isMuted) => !isMuted)}
          >
            {muted || volume === 0
              ? <VolumeX size={16} />
              : volume < 0.5
                ? <Volume1 size={16} />
                : <Volume2 size={16} />}
          </button>
          <input
            aria-label="Volume"
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={muted ? 0 : volume}
            onChange={(event) => {
              const nextVolume = Number(event.target.value);
              setVolume(nextVolume);
              if (nextVolume > 0) setMuted(false);
            }}
            className="h-1 w-8 cursor-pointer accent-[#a8abb0] sm:w-16"
          />
          <button
            type="button"
            className={`${iconButtonClass} hidden sm:flex`}
            aria-label="Toggle fullscreen player"
            onClick={toggleFullscreen}
          >
            <Maximize2 size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
