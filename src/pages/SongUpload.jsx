import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  AudioLines,
  Check,
  Disc3,
  Headphones,
  ImagePlus,
  Music2,
  Sparkles,
  Upload,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import Playbar from "../components/Playbar";
import LogoutButton from "../components/LogoutButton";

const fieldClass =
  "mt-2 h-11 w-full rounded-lg border border-[#30333a] bg-[#111317] px-3.5 text-xs text-[#e8e8eb] outline-none transition placeholder:text-[#646871] focus:border-[#e96c49] focus:ring-2 focus:ring-[#e96c49]/10";

const waveform = [12, 21, 14, 27, 18, 31, 15, 24, 12, 29, 18, 34, 15, 24, 11, 28, 17, 22, 12, 31, 17, 26, 13, 20, 11, 28, 16, 23, 13, 30, 18, 25, 12, 21, 15, 28, 11, 24, 16, 20];

export default function SongUpload() {
  const [audioFile, setAudioFile] = useState("");
  const [coverFile, setCoverFile] = useState("");
  const [coverPreview, setCoverPreview] = useState("");
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [genre, setGenre] = useState("");
  const [previewMessage, setPreviewMessage] = useState("");

  useEffect(() => {
    if (!coverPreview) return undefined;
    return () => URL.revokeObjectURL(coverPreview);
  }, [coverPreview]);

  function handlePreview() {
    setPreviewMessage(
      "This is a design preview. Your files stay on this device and nothing has been published."
    );
  }

  return (
    <div className="min-h-screen bg-[#0d0f13] pb-32 text-white lg:pb-[90px]">
      <Sidebar />
      <main className="min-h-screen lg:ml-[224px]">
        <header className="flex h-[64px] items-center justify-between border-b border-[#1d2025] px-5 sm:px-8">
          <Link
            to="/artist"
            className="inline-flex items-center gap-2 text-[10px] font-medium text-[#a8abb2] transition hover:text-white"
          >
            <ArrowLeft size={14} /> Artist studio
          </Link>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2.5 text-[10px] font-semibold tracking-[1.2px]">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#33211d] text-[#ed704d]">
                <Headphones size={15} />
              </span>
              <span>MUZIK</span>
              <span className="hidden text-[#656970] sm:inline">NEW RELEASE</span>
            </div>
            <LogoutButton className="rounded-full border border-[#3d302c] px-2.5 py-1.5 text-[9px] font-medium text-[#f0c1b1] hover:border-[#ed704d] hover:bg-[#ed704d]/[0.08] hover:text-white sm:px-3 sm:text-[10px]" />
          </div>
        </header>

        <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8 sm:py-9">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[1.5px] text-[#ed704d]">
                <Sparkles size={12} /> Your artist studio
              </p>
              <h1 className="text-3xl font-semibold tracking-[-1.4px] text-[#f0f0f2] sm:text-4xl">
                Let&apos;s make this release yours.
              </h1>
              <p className="mt-2 max-w-xl text-xs leading-5 text-[#858991]">
                Start with the track, then add the details that help your music
                find its people.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#3d342d] bg-[#211b18] px-3 py-1.5 text-[9px] font-medium text-[#d4b1a2]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ed704d]" />
              RELEASE PREVIEW
            </span>
          </div>

          <div className="mb-5 grid gap-2 sm:grid-cols-3">
            {[
              ["01", "Add your track", "Start with the audio"],
              ["02", "Shape the release", "Tell listeners about it"],
              ["03", "Review your work", "See it come together"],
            ].map(([number, label, helper], index) => (
              <div
                key={number}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${
                  index === 0
                    ? "border-[#573a30] bg-[#211a18]"
                    : "border-[#262930] bg-[#131519]"
                }`}
              >
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${
                  index === 0
                    ? "bg-[#ed704d] text-[#17191c]"
                    : "border border-[#34373e] text-[#858991]"
                }`}>
                  {number}
                </span>
                <span>
                  <span className={`block text-[10px] font-semibold ${index === 0 ? "text-[#f0d1c5]" : "text-[#c4c6ca]"}`}>
                    {label}
                  </span>
                  <span className="mt-0.5 block text-[9px] text-[#72767e]">{helper}</span>
                </span>
              </div>
            ))}
          </div>

          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_330px]">
            <div className="space-y-4">
              <section className="overflow-hidden rounded-xl border border-[#292c32] bg-[#15171c]">
                <div className="flex items-center justify-between border-b border-[#292c32] px-5 py-4 sm:px-6">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[1px] text-[#ed704d]">01 · The track</p>
                    <h2 className="mt-1 text-sm font-semibold text-[#e9e8e7]">Start with the sound.</h2>
                  </div>
                  <span className="rounded-full bg-[#22252b] px-2.5 py-1 text-[8px] text-[#999ca3]">AUDIO FILE</span>
                </div>
                <div className="p-5 sm:p-6">
                  <label
                    htmlFor="song-audio"
                    className="group flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#454047] bg-[radial-gradient(ellipse_at_50%_110%,_rgba(233,108,73,0.09),_transparent_56%),#111317] px-5 py-7 text-center transition hover:border-[#e96c49]/70 hover:bg-[#171719]"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#ed704d]/20 bg-[#ed704d]/[0.09] text-[#ed704d] transition group-hover:scale-105">
                      <Upload size={18} />
                    </span>
                    <span className="mt-3 text-xs font-semibold text-[#e5e6e9]">
                      {audioFile || "Drop your track here or browse files"}
                    </span>
                    <span className="mt-1.5 text-[9px] text-[#777b83]">
                      WAV or MP3 · Your original music, ready for its next chapter
                    </span>
                    <input
                      id="song-audio"
                      type="file"
                      accept="audio/*"
                      onChange={(event) => {
                        setAudioFile(event.target.files?.[0]?.name || "");
                        setPreviewMessage("");
                      }}
                      className="sr-only"
                    />
                  </label>
                  {audioFile && (
                    <div className="mt-3 flex items-center gap-3 rounded-lg border border-[#30333a] bg-[#111317] px-3 py-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#34231f] text-[#ed704d]">
                        <Music2 size={15} />
                      </span>
                      <span className="min-w-0 flex-1 truncate text-[10px] font-medium text-[#d8d9dc]">{audioFile}</span>
                      <span className="shrink-0 rounded-full bg-[#1c2921] px-2 py-1 text-[8px] font-medium text-[#9fc3a5]">Selected</span>
                    </div>
                  )}
                </div>
              </section>

              <section className="rounded-xl border border-[#292c32] bg-[#15171c] p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[1px] text-[#ed704d]">02 · The story</p>
                    <h2 className="mt-1 text-sm font-semibold text-[#e9e8e7]">Give your song a name.</h2>
                  </div>
                  <span className="hidden text-[9px] text-[#72767e] sm:block">Make it easy to remember.</span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-[10px] font-medium text-[#c7c9ce] sm:col-span-2">
                    Song title
                    <input
                      className={fieldClass}
                      name="title"
                      value={title}
                      onChange={(event) => setTitle(event.target.value)}
                      maxLength={100}
                      placeholder="What do you call this one?"
                    />
                  </label>
                  <label className="text-[10px] font-medium text-[#c7c9ce]">
                    Artist name
                    <input
                      className={fieldClass}
                      name="artist"
                      value={artist}
                      onChange={(event) => setArtist(event.target.value)}
                      maxLength={80}
                      placeholder="The name listeners will know"
                    />
                  </label>
                  <label className="text-[10px] font-medium text-[#c7c9ce]">
                    Sound / genre
                    <select
                      className={fieldClass}
                      name="genre"
                      value={genre}
                      onChange={(event) => setGenre(event.target.value)}
                    >
                      <option value="">Choose a genre</option>
                      <option>Alternative</option>
                      <option>Electronic</option>
                      <option>Hip-hop</option>
                      <option>Indie</option>
                      <option>Pop</option>
                      <option>R&amp;B</option>
                      <option>Rock</option>
                      <option>Other</option>
                    </select>
                  </label>
                  <label className="text-[10px] font-medium text-[#c7c9ce] sm:col-span-2">
                    The story behind it <span className="font-normal text-[#6f737a]">· optional</span>
                    <textarea
                      className="mt-2 min-h-24 w-full resize-y rounded-lg border border-[#30333a] bg-[#111317] px-3.5 py-3 text-xs text-[#e8e8eb] outline-none transition placeholder:text-[#646871] focus:border-[#e96c49] focus:ring-2 focus:ring-[#e96c49]/10"
                      name="description"
                      maxLength={500}
                      placeholder="A lyric, a feeling, a late-night idea — tell your listeners what inspired it."
                    />
                  </label>
                </div>
              </section>

              <section className="rounded-xl border border-[#292c32] bg-[#15171c] p-5 sm:p-6">
                <div className="mb-4">
                  <p className="text-[9px] font-semibold uppercase tracking-[1px] text-[#ed704d]">03 · The artwork</p>
                  <h2 className="mt-1 text-sm font-semibold text-[#e9e8e7]">Set the scene.</h2>
                </div>
                <label
                  htmlFor="song-cover"
                  className="group flex cursor-pointer items-center gap-4 rounded-xl border border-[#30333a] bg-[#111317] p-3 transition hover:border-[#e96c49]/60"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[linear-gradient(145deg,#ec9b76,#994b53_55%,#383449)] text-white/80">
                    {coverPreview ? (
                      <img src={coverPreview} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <ImagePlus size={19} />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-medium text-[#dedfe2]">
                      {coverFile || "Add your cover artwork"}
                    </span>
                    <span className="mt-1 block text-[9px] text-[#777b83]">Square artwork makes a strong first impression.</span>
                  </span>
                  <span className="rounded-md border border-[#3a3d44] px-3 py-2 text-[9px] font-semibold text-[#d1d2d6] transition group-hover:border-[#ed704d] group-hover:text-white">
                    Browse
                  </span>
                  <input
                    id="song-cover"
                    type="file"
                    accept="image/*"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      setCoverFile(file?.name || "");
                      setCoverPreview(file ? URL.createObjectURL(file) : "");
                      setPreviewMessage("");
                    }}
                    className="sr-only"
                  />
                </label>
              </section>

              {previewMessage && (
                <p
                  className="flex items-start gap-2.5 rounded-xl border border-[#3b4938] bg-[#171d16] px-4 py-3 text-[10px] leading-5 text-[#b7d2b0]"
                  role="status"
                >
                  <Check size={14} className="mt-0.5 shrink-0" /> {previewMessage}
                </p>
              )}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#292c32] bg-[#131519] p-4">
                <p className="max-w-sm text-[9px] leading-4 text-[#777b83]">
                  Design preview only. No files are uploaded, published, or saved to your account.
                </p>
                <button
                  type="button"
                  onClick={handlePreview}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#e96c49] px-4 text-[10px] font-semibold text-[#17191c] transition hover:-translate-y-0.5 hover:bg-[#f18a6e]"
                >
                  Preview release <ArrowRight size={13} />
                </button>
              </div>
            </div>

            <aside className="space-y-4 lg:sticky lg:top-6">
              <section className="overflow-hidden rounded-xl border border-[#303139] bg-[linear-gradient(155deg,#1b1c22,#111317_70%)] p-4 sm:p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[1.1px] text-[#ed704d]">Your release</p>
                    <p className="mt-1 text-[9px] text-[#777b83]">A live look at your details</p>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#33353c] text-[#a3a5ab]">
                    <Disc3 size={15} />
                  </span>
                </div>

                <div className="group relative aspect-square overflow-hidden rounded-lg bg-[radial-gradient(circle_at_55%_30%,_#f2a67f_0%,_#ad5a57_29%,_#493546_65%,_#1b1c22_100%)]">
                  {coverPreview && (
                    <img src={coverPreview} alt="Selected release artwork" className="absolute inset-0 h-full w-full object-cover" />
                  )}
                  <div className={`absolute inset-0 bg-[linear-gradient(180deg,rgba(10,11,14,0.04)_25%,rgba(10,11,14,0.78)_100%)] ${coverPreview ? "opacity-60" : ""}`} />
                  {!coverPreview && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/20 bg-black/10 text-white/90 backdrop-blur-sm">
                        <AudioLines size={36} strokeWidth={1.1} />
                      </div>
                      <span className="absolute right-5 top-5 h-8 w-8 rounded-full border border-white/20" />
                    </div>
                  )}
                  <div className="absolute inset-x-4 bottom-4">
                    <p className="text-[8px] font-semibold uppercase tracking-[1.4px] text-white/65">
                      {genre || "MUZIK ORIGINAL"}
                    </p>
                    <h2 className="mt-1 truncate text-2xl font-semibold tracking-[-1px] text-white">
                      {title || "Your song title"}
                    </h2>
                    <p className="mt-1 truncate text-[10px] text-white/75">
                      {artist || "Your artist name"}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-3 rounded-lg border border-[#303139] bg-[#111317]/70 p-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#33211d] text-[#ed704d]">
                    <Music2 size={16} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[9px] font-semibold text-[#dedfe2]">
                      {audioFile || "Your audio track"}
                    </span>
                    <span className="mt-0.5 block text-[8px] text-[#777b83]">
                      {audioFile ? "Ready for your release preview" : "Your song will appear here"}
                    </span>
                  </span>
                  <span className="flex h-7 items-center gap-[2px]" aria-hidden="true">
                    {waveform.slice(0, 12).map((height, index) => (
                      <span
                        key={index}
                        className="w-[2px] rounded-full bg-[#ed704d]/80"
                        style={{ height: `${Math.max(5, height / 2)}px` }}
                      />
                    ))}
                  </span>
                </div>

                <div className="mt-4 flex items-start gap-2.5 border-t border-[#292c32] pt-4">
                  <span className="mt-0.5 text-[#ed704d]"><Check size={13} /></span>
                  <p className="text-[9px] leading-4 text-[#858991]">
                    Use original music and artwork you have permission to share.
                  </p>
                </div>
              </section>

              <div className="rounded-xl border border-[#3b302b] bg-[linear-gradient(120deg,#201a18,#171519)] p-4">
                <div className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#34231f] text-[#ed704d]">
                    <Headphones size={14} />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold text-[#e8ded9]">A note from Muzik</p>
                    <p className="mt-1 text-[9px] leading-4 text-[#9b8d88]">
                      Take your time. The best releases sound like you.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Playbar />
    </div>
  );
}
