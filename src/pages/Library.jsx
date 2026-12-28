import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ChevronLeft, ChevronRight, Grid2X2, List, Music2, Plus, Search, Trash2, X } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Playbar from "../components/Playbar";
import {
  createPlaylist,
  deletePlaylist,
  getPlaylists,
} from "../services/playlists";

const cardClass =
  "rounded border border-[#292c32] bg-[#191b20] transition hover:border-[#383b42] hover:bg-[#1d2025]";

export default function Library() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [createOpen, setCreateOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [searchText, setSearchText] = useState("");
  const isCreateOpen = createOpen || searchParams.get("create") === "1";

  useEffect(() => {
    const controller = new AbortController();

    getPlaylists(controller.signal)
      .then((items) => {
        setPlaylists(items);
        setError("");
      })
      .catch((requestError) => {
        if (requestError.name !== "AbortError") {
          setError(requestError.message || "Unable to load your playlists.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [refreshKey]);

  const filteredPlaylists = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    if (!query) return playlists;
    return playlists.filter((playlist) =>
      `${playlist.name} ${playlist.description || ""}`.toLowerCase().includes(query)
    );
  }, [playlists, searchText]);

  function closeCreateDialog() {
    setCreateOpen(false);
    if (searchParams.has("create")) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete("create");
      setSearchParams(nextParams, { replace: true });
    }
  }

  function handleSearch(event) {
    event.preventDefault();
    const query = searchText.trim();
    navigate(query ? `/search?q=${encodeURIComponent(query)}` : "/search");
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    const playlistId = deleteTarget._id || deleteTarget.id;
    setDeleting(true);
    setDeleteError("");

    try {
      await deletePlaylist(playlistId);
      setPlaylists((items) => items.filter((item) => (
        String(item._id || item.id) !== String(playlistId)
      )));
      setDeleteTarget(null);
    } catch (requestError) {
      setDeleteError(requestError.message || "Unable to delete this playlist.");
    } finally {
      setDeleting(false);
    }
  }

  function handleCreated(playlist) {
    if (playlist) {
      setPlaylists((items) => [playlist, ...items]);
    } else {
      setLoading(true);
      setRefreshKey((key) => key + 1);
    }
    setError("");
    closeCreateDialog();
  }

  return (
    <div className="min-h-screen bg-[#0d0f13] pb-32 text-white lg:pb-[90px]">
      <Sidebar />
      <main className="min-h-screen lg:ml-[224px]">
        <header className="sticky top-0 z-30 flex h-[58px] items-center justify-between gap-3 border-b border-[#1d2025] bg-[#0d0f13]/95 px-5 backdrop-blur-md">
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label="Go back"
              className="rounded-full bg-[#181a1f] p-1.5 text-[#8a8e96] hover:text-white"
              onClick={() => navigate(-1)}
            >
              <ChevronLeft size={14} />
            </button>
            <button
              type="button"
              aria-label="Go forward"
              className="rounded-full bg-[#181a1f] p-1.5 text-[#8a8e96] hover:text-white"
              onClick={() => navigate(1)}
            >
              <ChevronRight size={14} />
            </button>
          </div>
          <form
            onSubmit={handleSearch}
            role="search"
            className="flex h-8 w-full max-w-[320px] items-center gap-2 rounded bg-[#15171c] px-2.5"
          >
            <Search size={13} className="text-[#686c74]" />
            <input
              aria-label="Search songs"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search songs"
              className="w-full bg-transparent text-xs outline-none placeholder:text-[#62666e]"
            />
            <button type="submit" className="sr-only">Search</button>
          </form>
        </header>

        <div className="px-5 py-6 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-1 text-[9px] font-semibold tracking-[0.9px] text-[#e96c49]">
                PERSONAL ARCHIVE · PLAYLISTS
              </p>
              <h1 className="text-4xl font-semibold tracking-[-1.8px] text-[#f0f0f2]">
                Your Library
              </h1>
              <p className="mt-1 text-[10px] text-[#747880]">
                {playlists.length} {playlists.length === 1 ? "playlist" : "playlists"}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCreateOpen(true)}
                className="flex h-9 items-center gap-2 rounded bg-[#e96c49] px-3 text-xs font-semibold text-[#17191c] transition hover:bg-[#f18a6e]"
              >
                <Plus size={14} />
                New playlist
              </button>
              <button
                type="button"
                aria-label="Grid view"
                aria-pressed={viewMode === "grid"}
                onClick={() => setViewMode("grid")}
                className={`rounded p-2 ${viewMode === "grid" ? "bg-[#34231f] text-[#ed704d]" : "bg-[#1b1e24] text-[#858990]"}`}
              >
                <Grid2X2 size={14} />
              </button>
              <button
                type="button"
                aria-label="List view"
                aria-pressed={viewMode === "list"}
                onClick={() => setViewMode("list")}
                className={`rounded p-2 ${viewMode === "list" ? "bg-[#34231f] text-[#ed704d]" : "bg-[#1b1e24] text-[#858990]"}`}
              >
                <List size={14} />
              </button>
            </div>
          </div>

          {error && (
            <p className="mt-6 rounded border border-[#542d28] bg-[#211715] p-4 text-sm text-red-200" role="alert">
              {error}
            </p>
          )}

          {loading && (
            <p className="mt-6 text-sm text-[#a8abb2]" role="status">
              Loading playlists…
            </p>
          )}

          {!loading && !error && playlists.length === 0 && (
            <div className={`${cardClass} mt-7 p-8 text-center`}>
              <Music2 className="mx-auto mb-3 text-[#e96c49]" size={25} />
              <h2 className="text-sm font-semibold">Create your first playlist</h2>
              <p className="mt-1 text-xs text-[#777b83]">
                Give it a name and cover, then add songs from your catalog.
              </p>
              <button
                type="button"
                onClick={() => setCreateOpen(true)}
                className="mt-4 rounded bg-[#e96c49] px-4 py-2 text-xs font-semibold text-[#17191c] hover:bg-[#f18a6e]"
              >
                Create playlist
              </button>
            </div>
          )}

          {!loading && !error && playlists.length > 0 && filteredPlaylists.length === 0 && (
            <p className="mt-7 text-sm text-[#8d9199]">No playlists match that search.</p>
          )}

          {!loading && !error && filteredPlaylists.length > 0 && (
            <section
              aria-label="Your playlists"
              className={`mt-7 ${
                viewMode === "grid"
                  ? "grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3"
                  : "flex flex-col gap-2"
              }`}
            >
              {filteredPlaylists.map((playlist) => {
                const id = playlist._id || playlist.id;
                return (
                  <article
                    key={id}
                    className={`${cardClass} flex min-w-0 items-center gap-3 p-3 ${
                      viewMode === "grid" ? "flex-col items-stretch" : ""
                    }`}
                  >
                    <Link
                      to={`/library/playlist/${encodeURIComponent(id)}`}
                      className={`group flex min-w-0 flex-1 items-center gap-3 ${
                        viewMode === "grid" ? "flex-col items-stretch" : ""
                      }`}
                    >
                      {playlist.coverImage ? (
                        <img
                          src={playlist.coverImage}
                          alt=""
                          className={`shrink-0 rounded object-cover ${
                            viewMode === "grid" ? "aspect-square w-full" : "h-14 w-14"
                          }`}
                        />
                      ) : (
                        <div className={`flex shrink-0 items-center justify-center rounded bg-[#34231f] text-[#ed704d] ${
                          viewMode === "grid" ? "aspect-square w-full" : "h-14 w-14"
                        }`}>
                          <Music2 size={24} />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <h2 className="truncate text-sm font-semibold text-[#e4e5e8] group-hover:text-white">
                          {playlist.name}
                        </h2>
                        <p className="mt-1 line-clamp-2 text-xs text-[#777b83]">
                          {playlist.description || "No description"}
                        </p>
                        <p className="mt-2 text-[10px] text-[#686c74]">
                          {playlist.totalSongs ?? 0} songs
                          {playlist.visibility ? ` · ${playlist.visibility}` : ""}
                        </p>
                      </div>
                    </Link>
                    <button
                      type="button"
                      aria-label={`Delete ${playlist.name}`}
                      title="Delete playlist"
                      onClick={() => {
                        setDeleteError("");
                        setDeleteTarget(playlist);
                      }}
                      className="self-end rounded p-2 text-[#777b83] hover:bg-[#34231f] hover:text-red-300"
                    >
                      <Trash2 size={15} />
                    </button>
                  </article>
                );
              })}
            </section>
          )}
        </div>
      </main>

      <Playbar />

      {isCreateOpen && (
        <CreatePlaylistDialog
          onClose={closeCreateDialog}
          onCreated={handleCreated}
        />
      )}

      {deleteTarget && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-playlist-title"
            className="w-full max-w-sm rounded border border-[#30333a] bg-[#191b20] p-5 shadow-2xl"
          >
            <h2 id="delete-playlist-title" className="text-base font-semibold">
              Delete “{deleteTarget.name}”?
            </h2>
            <p className="mt-2 text-xs text-[#9a9da4]">
              This permanently deletes the playlist.
            </p>
            {deleteError && (
              <p role="alert" className="mt-3 text-xs text-red-300">{deleteError}</p>
            )}
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="rounded bg-[#292c32] px-3 py-2 text-xs hover:bg-[#34373e] disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleDelete}
                className="rounded bg-red-700 px-3 py-2 text-xs font-semibold hover:bg-red-600 disabled:opacity-50"
              >
                {deleting ? "Deleting…" : "Delete playlist"}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

function CreatePlaylistDialog({ onClose, onCreated }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const coverImage = form.get("coverImage");

    if (!(coverImage instanceof File) || coverImage.size === 0) {
      setError("Choose a cover image for your playlist.");
      return;
    }

    setSaving(true);
    try {
      const result = await createPlaylist({
        name: String(form.get("name")).trim(),
        description: String(form.get("description") || "").trim(),
        visibility: String(form.get("visibility")),
        coverImage,
      });
      onCreated(result?.playlist ?? result?.data?.playlist);
    } catch (requestError) {
      setError(requestError.message || "Unable to create this playlist.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-playlist-title"
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded border border-[#30333a] bg-[#191b20] p-5 shadow-2xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 id="create-playlist-title" className="text-lg font-semibold">
            Create playlist
          </h2>
          <button
            type="button"
            aria-label="Close create playlist dialog"
            onClick={onClose}
            className="rounded p-1 text-[#92959c] hover:bg-white/5 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-xs text-[#c7c9ce]">
            Playlist name
            <input
              name="name"
              type="text"
              minLength={1}
              maxLength={50}
              required
              className="mt-1.5 h-10 w-full rounded border border-[#34373e] bg-[#111317] px-3 text-sm text-white outline-none focus:border-[#e96c49]"
            />
          </label>
          <label className="block text-xs text-[#c7c9ce]">
            Description
            <textarea
              name="description"
              rows={3}
              maxLength={500}
              className="mt-1.5 w-full resize-y rounded border border-[#34373e] bg-[#111317] px-3 py-2 text-sm text-white outline-none focus:border-[#e96c49]"
            />
          </label>
          <label className="block text-xs text-[#c7c9ce]">
            Visibility
            <select
              name="visibility"
              defaultValue="PUBLIC"
              className="mt-1.5 h-10 w-full rounded border border-[#34373e] bg-[#111317] px-3 text-sm text-white outline-none focus:border-[#e96c49]"
            >
              <option value="PUBLIC">Public</option>
              <option value="PRIVATE">Private</option>
            </select>
          </label>
          <label className="block text-xs text-[#c7c9ce]">
            Cover image
            <input
              name="coverImage"
              type="file"
              accept="image/*"
              required
              className="mt-1.5 block w-full text-xs text-[#a8abb2] file:mr-3 file:rounded file:border-0 file:bg-[#292c32] file:px-3 file:py-2 file:text-xs file:text-white"
            />
          </label>
          {error && <p role="alert" className="text-xs text-red-300">{error}</p>}
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded bg-[#292c32] px-4 py-2 text-xs hover:bg-[#34373e] disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded bg-[#e96c49] px-4 py-2 text-xs font-semibold text-[#17191c] hover:bg-[#f18a6e] disabled:opacity-50"
            >
              {saving ? "Creating…" : "Create playlist"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
