import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Headphones, Search } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Playbar from "../components/Playbar";
import SongCard from "../components/SongCard";
import { useAuth } from "../context/AuthContext";
import { usePlayer } from "../context/playerContext";
import { getSongs } from "../services/songs";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function Home() {
  const navigate = useNavigate();
  const { user, refreshUser } = useAuth();
  const { addToQueue, currentTrack, isPlaying, playSong } = usePlayer();
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchText, setSearchText] = useState("");
  const displayName =
    user?.username || user?.name || user?.email?.split("@")[0] || "Listener";

  useEffect(() => {
    const controller = new AbortController();

    getSongs(controller.signal)
      .then(setTracks)
      .catch((requestError) => {
        if (requestError.name !== "AbortError") {
          setError(requestError.message || "Unable to load your songs.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!user) {
      refreshUser();
    }
  }, [refreshUser, user]);

  function handleSearch(event) {
    event.preventDefault();
    const query = searchText.trim();
    navigate(query ? `/search?q=${encodeURIComponent(query)}` : "/search");
  }

  return (
    <div className="min-h-screen bg-[#0d0f13] pb-32 text-white lg:pb-24">
      <Sidebar />

      <main className="min-h-screen lg:ml-[224px]">
        <header className="sticky top-0 z-30 flex h-[58px] items-center justify-between border-b border-[#1c1f24] bg-[#0d0f13]/95 px-5 backdrop-blur-md">
          <div className="flex items-center gap-2 text-[10px] font-semibold tracking-wide text-white">
            <Headphones size={15} className="text-[#e96c49]" />
            MUZIK
          </div>
          <form
            onSubmit={handleSearch}
            className="flex h-8 w-full max-w-[360px] items-center gap-2 rounded bg-[#15171c] px-3"
            role="search"
          >
            <Search size={14} className="shrink-0 text-[#777b83]" />
            <input
              aria-label="Search songs"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search song titles"
              className="w-full bg-transparent text-xs text-white outline-none placeholder:text-[#62666e]"
            />
            <button type="submit" className="sr-only">
              Search
            </button>
          </form>
        </header>

        <div className="px-5 py-6 sm:px-8">
          <section className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-[9px] font-semibold uppercase tracking-[1px] text-[#e96c49]">
                Your music · High fidelity
              </p>
              <h1 className="text-3xl font-semibold tracking-[-1.3px] text-[#f0f0f2] sm:text-4xl">
                {getGreeting()},
                <span className="text-[#e96c49]"> {displayName}</span>
              </h1>
              <p className="mt-2 text-xs text-[#777b83]">
                Pick up where you left off or explore your uploaded tracks.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/search")}
              className="flex items-center gap-2 rounded bg-[#1b1e24] px-3 py-2 text-xs text-[#d3d5d8] transition hover:bg-[#24272d]"
            >
              Find music <ArrowRight size={14} />
            </button>
          </section>

          <section aria-labelledby="uploaded-songs-heading">
            <div className="mb-4 flex items-end justify-between">
              <div>
                <h2
                  id="uploaded-songs-heading"
                  className="text-lg font-semibold text-[#e5e6e9]"
                >
                  Uploaded songs
                </h2>
                <p className="mt-1 text-[10px] text-[#6d7179]">
                  {tracks.length} {tracks.length === 1 ? "track" : "tracks"} in your music catalog
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate("/search")}
                className="text-[10px] font-medium text-[#e96c49] hover:text-[#f18a6e]"
              >
                Search all <ArrowRight size={12} className="ml-1 inline" />
              </button>
            </div>

            {loading && (
              <p className="rounded border border-[#24272d] bg-[#15171c] p-5 text-sm text-[#a8abb2]">
                Loading your songs…
              </p>
            )}

            {!loading && error && (
              <div className="rounded border border-[#542d28] bg-[#211715] p-5 text-sm text-red-200" role="alert">
                <p>{error}</p>
                <p className="mt-2 text-xs text-[#bb9994]">
                  Sign in to your music account and make sure the music server is running.
                </p>
              </div>
            )}

            {!loading && !error && tracks.length === 0 && (
              <div className="rounded border border-[#24272d] bg-[#15171c] p-8 text-center">
                <Headphones className="mx-auto mb-3 text-[#e96c49]" size={24} />
                <p className="text-sm font-medium text-[#e5e6e9]">No uploaded songs yet</p>
                <p className="mt-1 text-xs text-[#777b83]">
                  Songs added by artists will appear here.
                </p>
              </div>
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
