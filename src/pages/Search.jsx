import { useEffect, useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import Playbar from "../components/Playbar";
import Sidebar from "../components/Sidebar";
import SongCard from "../components/SongCard";
import { usePlayer } from "../context/playerContext";
import { searchSongs } from "../services/songs";

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("q") || "";
  const [tracks, setTracks] = useState([]);
  const [error, setError] = useState("");
  const [resolvedQuery, setResolvedQuery] = useState("");
  const { addToQueue, currentTrack, isPlaying, playSong } = usePlayer();
  const loading = Boolean(searchQuery.trim()) && resolvedQuery !== searchQuery;

  useEffect(() => {
    if (!searchQuery.trim()) {
      return undefined;
    }

    const controller = new AbortController();

    searchSongs(searchQuery.trim(), controller.signal)
      .then((results) => {
        setTracks(results);
        setError("");
        setResolvedQuery(searchQuery);
      })
      .catch((requestError) => {
        if (requestError.name !== "AbortError") {
          setTracks([]);
          setError(requestError.message || "Unable to search songs.");
          setResolvedQuery(searchQuery);
        }
      })

    return () => controller.abort();
  }, [searchQuery]);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const query = String(formData.get("q") || "").trim();
    setSearchParams(query ? { q: query } : {});
  }

  return (
    <div className="min-h-screen bg-[#0d0f13] pb-32 text-white lg:pb-24">
      <Sidebar />
      <main className="min-h-screen lg:ml-[224px]">
        <header className="flex h-[58px] items-center border-b border-[#1c1f24] px-5">
          <span className="text-[10px] font-semibold tracking-wide text-[#e96c49]">
            MUSIC SEARCH
          </span>
        </header>

        <div className="px-5 py-8 sm:px-8">
          <h1 className="text-3xl font-semibold tracking-tight">Search</h1>
          <p className="mt-2 text-xs text-[#777b83]">
            Find songs from your uploaded music catalog.
          </p>

          <form
            onSubmit={handleSubmit}
            role="search"
            className="mt-6 flex h-11 max-w-2xl items-center gap-3 rounded border border-[#292c32] bg-[#15171c] px-3 focus-within:border-[#e96c49]"
          >
            <SearchIcon size={16} className="text-[#8b8f97]" />
            <input
              aria-label="Search song titles"
              key={searchQuery}
              name="q"
              defaultValue={searchQuery}
              placeholder="Search by song title"
              className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#62666e]"
            />
            <button
              type="submit"
              className="rounded bg-[#e96c49] px-3 py-1.5 text-xs font-semibold text-[#17191c] hover:bg-[#f18a6e]"
            >
              Search
            </button>
          </form>

          <section className="mt-8" aria-live="polite">
            {searchQuery && (
              <h2 className="mb-4 text-sm font-semibold text-[#e5e6e9]">
                Results for “{searchQuery}”
              </h2>
            )}
            {loading && <p className="text-sm text-[#a8abb2]">Searching songs…</p>}
            {!loading && resolvedQuery === searchQuery && error && (
              <p role="alert" className="text-sm text-red-300">{error}</p>
            )}
            {!loading && !error && searchQuery && tracks.length === 0 && (
              <p className="text-sm text-[#8d9199]">No songs found. Try another title.</p>
            )}
            {!searchQuery && (
              <p className="text-sm text-[#8d9199]">Enter a song or artist to search.</p>
            )}
            {!loading && tracks.length > 0 && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                {tracks.map((track) => (
                  <SongCard
                    key={track.id}
                    image={track.cover}
                    title={track.title}
                    subtitle={track.artist}
                    duration={track.duration}
                    isPlaying={isPlaying && currentTrack?.id === track.id}
                    onPlay={() => playSong(track, tracks)}
                    onAddToQueue={() => addToQueue(track)}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
      <Playbar />
    </div>
  );
}
