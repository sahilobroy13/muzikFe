import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Music2, Play, Plus } from "lucide-react";
import Playbar from "../components/Playbar";
import Sidebar from "../components/Sidebar";
import { usePlayer } from "../context/playerContext";
import { getSongs } from "../services/songs";
import { addSongToPlaylist, getPlaylist } from "../services/playlists";

export default function PlaylistDetail() {
  const { id } = useParams();
  const { playSong } = usePlayer();
  const [playlist, setPlaylist] = useState(null);
  const [catalog, setCatalog] = useState([]);
  const [loadedId, setLoadedId] = useState(null);
  const [errorState, setErrorState] = useState({ id: null, message: "" });
  const [catalogErrorState, setCatalogErrorState] = useState({ id: null, message: "" });
  const [selectedSongId, setSelectedSongId] = useState("");
  const [adding, setAdding] = useState(false);
  const [success, setSuccess] = useState("");
  const loading = loadedId !== id;
  const error = errorState.id === id ? errorState.message : "";
  const catalogError = catalogErrorState.id === id ? catalogErrorState.message : "";

  useEffect(() => {
    const controller = new AbortController();

    getPlaylist(id, controller.signal)
      .then((result) => {
        setPlaylist(result?.playlist ?? result?.data?.playlist ?? result);
        setErrorState({ id, message: "" });
        setLoadedId(id);
      })
      .catch((requestError) => {
        if (requestError.name !== "AbortError") {
          setPlaylist(null);
          setErrorState({
            id,
            message: requestError.message || "Unable to load this playlist.",
          });
          setLoadedId(id);
        }
      });

    getSongs(controller.signal)
      .then((songs) => {
        setCatalog(songs);
        setCatalogErrorState({ id, message: "" });
      })
      .catch((requestError) => {
        if (requestError.name !== "AbortError") {
          setCatalogErrorState({
            id,
            message: requestError.message || "Unable to load songs to add.",
          });
        }
      });

    return () => controller.abort();
  }, [id]);

  const playablePlaylistSongs = useMemo(() => (
    (playlist?.songs || []).map((item) => {
      const id = String(item._id || item.id || "");
      const catalogSong = catalog.find((song) => song.id === id);
      if (catalogSong) return catalogSong;

      const artist = item.artist_id;
      return {
        id,
        title: item.title || "Untitled track",
        artist: typeof artist === "object" && artist !== null
          ? artist.username || "Unknown artist"
          : "Unknown artist",
        cover: item.cover || "",
        audioUrl: "",
      };
    })
  ), [catalog, playlist]);

  async function handleAddSong(event) {
    event.preventDefault();
    if (!selectedSongId) return;

    setAdding(true);
    setErrorState({ id, message: "" });
    setSuccess("");
    try {
      await addSongToPlaylist(id, selectedSongId);
      setSuccess("Song added to playlist.");
      setSelectedSongId("");

      try {
        const updatedPlaylist = await getPlaylist(id);
        setPlaylist(updatedPlaylist?.playlist ?? updatedPlaylist?.data?.playlist ?? updatedPlaylist);
      } catch (refreshError) {
        setErrorState({
          id,
          message: `Song was added, but the playlist could not be refreshed. ${refreshError.message}`,
        });
      }
    } catch (requestError) {
      setErrorState({
        id,
        message: requestError.message || "Unable to add this song.",
      });
    } finally {
      setAdding(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0d0f13] pb-32 text-white lg:pb-[90px]">
      <Sidebar />
      <main className="min-h-screen lg:ml-[224px]">
        <header className="flex h-[58px] items-center border-b border-[#1d2025] px-5">
          <Link
            to="/library"
            className="flex items-center gap-2 text-xs text-[#a8abb2] hover:text-white"
          >
            <ArrowLeft size={15} />
            Your Library
          </Link>
        </header>

        <div className="px-5 py-6 sm:px-8">
          {loading && <p role="status" className="text-sm text-[#a8abb2]">Loading playlist…</p>}
          {error && !playlist && (
            <p role="alert" className="rounded border border-[#542d28] bg-[#211715] p-4 text-sm text-red-200">
              {error}
            </p>
          )}
          {!loading && !error && playlist && (
            <>
              <section className="flex flex-col gap-5 sm:flex-row sm:items-end">
                {playlist.coverImage ? (
                  <img
                    src={playlist.coverImage}
                    alt=""
                    className="aspect-square w-full max-w-[220px] rounded object-cover"
                  />
                ) : (
                  <div className="flex aspect-square w-full max-w-[220px] items-center justify-center rounded bg-[#34231f] text-[#ed704d]">
                    <Music2 size={48} />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-[9px] font-semibold uppercase tracking-[1px] text-[#e96c49]">
                    {playlist.visibility || "Playlist"}
                  </p>
                  <h1 className="mt-2 break-words text-3xl font-semibold tracking-tight sm:text-5xl">
                    {playlist.name}
                  </h1>
                  {playlist.description && (
                    <p className="mt-2 max-w-2xl text-sm text-[#9a9da4]">
                      {playlist.description}
                    </p>
                  )}
                  <p className="mt-3 text-xs text-[#747880]">
                    {playlist.totalSongs ?? playlist.songs?.length ?? 0} songs
                  </p>
                  {playablePlaylistSongs.some((song) => song.audioUrl) && (
                    <button
                      type="button"
                      onClick={() => {
                        const firstPlayable = playablePlaylistSongs.find((song) => song.audioUrl);
                        if (firstPlayable) playSong(firstPlayable, playablePlaylistSongs);
                      }}
                      className="mt-4 flex items-center gap-2 rounded bg-[#e96c49] px-4 py-2 text-xs font-semibold text-[#17191c] hover:bg-[#f18a6e]"
                    >
                      <Play size={13} fill="currentColor" />
                      Play playlist
                    </button>
                  )}
                </div>
              </section>

              <section className="mt-8 rounded border border-[#25282f] bg-[#15171c] p-4">
                <h2 className="text-sm font-semibold">Add a song</h2>
                <p className="mt-1 text-xs text-[#777b83]">
                  Choose an uploaded song to add to this playlist.
                </p>
                <form onSubmit={handleAddSong} className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <select
                    aria-label="Song to add"
                    value={selectedSongId}
                    onChange={(event) => setSelectedSongId(event.target.value)}
                    disabled={adding || catalog.length === 0}
                    className="h-10 min-w-0 flex-1 rounded border border-[#34373e] bg-[#111317] px-3 text-xs text-white outline-none focus:border-[#e96c49] disabled:opacity-60"
                  >
                    <option value="">
                      {catalog.length ? "Select a song" : "No uploaded songs available"}
                    </option>
                    {catalog.map((song) => (
                      <option key={song.id} value={song.id}>
                        {song.title} · {song.artist}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    disabled={adding || !selectedSongId}
                    className="flex h-10 items-center justify-center gap-2 rounded bg-[#e96c49] px-4 text-xs font-semibold text-[#17191c] hover:bg-[#f18a6e] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Plus size={14} />
                    {adding ? "Adding…" : "Add song"}
                  </button>
                </form>
                {catalogError && (
                  <p role="alert" className="mt-3 text-xs text-amber-200">{catalogError}</p>
                )}
                {error && playlist && (
                  <p role="alert" className="mt-3 text-xs text-red-300">{error}</p>
                )}
                {success && (
                  <p role="status" className="mt-3 text-xs text-emerald-300">{success}</p>
                )}
              </section>

              <section className="mt-8" aria-label="Playlist songs">
                <h2 className="mb-3 text-sm font-semibold">Songs</h2>
                {playlist.songs?.length ? (
                  <ol className="divide-y divide-[#24272d]">
                    {playablePlaylistSongs.map((song, index) => (
                      <li key={song.id || index} className="flex items-center gap-3 py-3">
                        <span className="w-6 text-center text-xs text-[#62666e]">
                          {index + 1}
                        </span>
                        {song.cover ? (
                          <img src={song.cover} alt="" className="h-10 w-10 rounded object-cover" />
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded bg-[#24272d] text-[#e96c49]">
                            <Music2 size={15} />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-medium">{song.title}</p>
                          <p className="truncate text-[10px] text-[#777b83]">{song.artist}</p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Play ${song.title}`}
                          disabled={!song.audioUrl}
                          onClick={() => playSong(song, playablePlaylistSongs)}
                          className="rounded p-2 text-[#9a9da4] hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Play size={14} fill="currentColor" />
                        </button>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="rounded border border-[#25282f] bg-[#15171c] p-5 text-xs text-[#8d9199]">
                    This playlist is empty. Add a song from your catalog above.
                  </p>
                )}
              </section>
            </>
          )}
        </div>
      </main>
      <Playbar />
    </div>
  );
}
