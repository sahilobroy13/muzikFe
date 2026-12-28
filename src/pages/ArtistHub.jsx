import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  AudioLines,
  ChartNoAxesCombined,
  Disc3,
  Headphones,
  Mic2,
  Radio,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import Playbar from "../components/Playbar";
import LogoutButton from "../components/LogoutButton";

const benefits = [
  {
    icon: <Radio size={18} />,
    title: "Your music, everywhere",
    description: "Give listeners one place to discover your original sound.",
  },
  {
    icon: <ChartNoAxesCombined size={18} />,
    title: "See your momentum",
    description: "Keep an eye on the songs and moments your fans connect with.",
  },
  {
    icon: <ShieldCheck size={18} />,
    title: "Made for independent artists",
    description: "A simple home for your releases, built around the music.",
  },
];

export default function ArtistHub() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0d0f13] pb-32 text-white lg:pb-[90px]">
      <Sidebar />
      <main className="min-h-screen lg:ml-[224px]">
        <header className="flex h-[64px] items-center justify-between border-b border-[#1d2025] px-5 sm:px-8">
          <div className="flex items-center gap-2.5 text-[10px] font-semibold tracking-[1.2px]">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#33211d] text-[#ed704d]">
              <Headphones size={15} />
            </span>
            <span>MUZIK</span>
            <span className="text-[#656970]">ARTIST STUDIO</span>
          </div>
          <div className="flex items-center gap-2">
            <LogoutButton className="rounded-full border border-[#3d302c] px-3 py-1.5 text-[10px] font-medium text-[#f0c1b1] hover:border-[#ed704d] hover:bg-[#ed704d]/[0.08] hover:text-white" />
            <button
              type="button"
              onClick={() => navigate("/home")}
              className="hidden rounded-full border border-[#2b2e34] px-3 py-1.5 text-[10px] text-[#a8abb2] transition hover:border-[#555960] hover:text-white sm:inline-flex"
            >
              Back to listening <ArrowRight size={12} className="ml-1 inline" />
            </button>
          </div>
        </header>

        <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8 sm:py-9">
          <section className="relative isolate grid grid-cols-1 overflow-hidden rounded-2xl border border-[#343139] bg-[radial-gradient(ellipse_at_85%_50%,_rgba(225,103,72,0.16),_transparent_36%),linear-gradient(120deg,#1a1b20_0%,#17171c_56%,#201714_100%)] lg:grid-cols-2">
            <div className="pointer-events-none absolute -right-24 -top-28 -z-10 h-96 w-96 rounded-full border border-[#ed704d]/10" />
            <div className="relative z-10 flex flex-col items-start justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-12">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#ed704d]/25 bg-[#ed704d]/[0.08] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[1.4px] text-[#f08a6e]">
                <Sparkles size={12} /> The Muzik artist program
              </p>
              <h1 className="max-w-xl text-[42px] font-semibold leading-[0.98] tracking-[-2.6px] text-[#f3f1ef] sm:text-6xl">
                Make music.
                <br />
                <span className="text-[#ed704d]">Make it heard.</span>
              </h1>
              <p className="mt-5 max-w-md text-sm leading-6 text-[#aaa9ac]">
                Your songs deserve more than a hard drive. Bring your originals
                to Muzik and give listeners a new artist to fall for.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate("/artist/upload")}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#e96c49] px-5 text-xs font-semibold text-[#17191c] shadow-[0_8px_30px_rgba(233,108,73,0.18)] transition hover:-translate-y-0.5 hover:bg-[#f18a6e]"
                >
                  Create your first release <ArrowRight size={14} />
                </button>
                <span className="text-[10px] text-[#858991]">
                  Independent by nature. Artist-first by design.
                </span>
              </div>
            </div>

            <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden px-6 py-8 sm:min-h-[390px] lg:min-h-[430px] lg:px-8">
              <div className="absolute right-[11%] top-[11%] h-64 w-64 rounded-full border border-white/[0.06] sm:h-80 sm:w-80">
                <div className="absolute inset-3 rounded-full border border-white/[0.05]">
                  <div className="absolute inset-3 rounded-full border border-white/[0.05]">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#17171b] shadow-[0_0_50px_rgba(237,112,77,0.15)]">
                        <Disc3 size={50} strokeWidth={0.8} className="text-[#ed704d]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute right-[20%] top-[12%] hidden h-3 w-3 rounded-full bg-[#f5aa78] shadow-[0_0_24px_8px_rgba(245,170,120,0.3)] sm:block" />
              <div
                className="relative z-10 w-full max-w-xs -rotate-2 overflow-hidden rounded-xl border border-white/15 bg-[#29212a] shadow-[0_30px_90px_rgba(0,0,0,0.55)] transition duration-500 hover:rotate-0"
                style={{ width: "min(100%, 320px)" }}
              >
                <div
                  className="relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_25%,_#f3a477_0%,_#c86459_22%,_#67404d_55%,_#252331_100%)] p-5"
                  style={{ aspectRatio: "0.86" }}
                >
                  <div className="absolute inset-0 bg-[linear-gradient(160deg,transparent_34%,rgba(12,13,19,0.82)_100%)]" />
                  <svg
                    viewBox="0 0 300 350"
                    preserveAspectRatio="none"
                    className="absolute inset-0 h-full w-full opacity-50"
                    aria-hidden="true"
                  >
                    <path d="M-20 230 C45 90 70 335 132 180 S225 35 330 170" fill="none" stroke="#ffd4ae" strokeWidth="1.2" />
                    <path d="M-20 248 C45 108 70 353 132 198 S225 53 330 188" fill="none" stroke="#ffd4ae" strokeWidth="0.7" />
                    <path d="M-20 266 C45 126 70 371 132 216 S225 71 330 206" fill="none" stroke="#ffd4ae" strokeWidth="0.5" />
                    <circle cx="220" cy="104" r="43" fill="none" stroke="#ffe3c8" strokeOpacity=".45" />
                    <circle cx="220" cy="104" r="28" fill="none" stroke="#ffe3c8" strokeOpacity=".4" />
                  </svg>
                  <div className="relative flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between text-[8px] font-semibold tracking-[1.7px] text-white/75">
                      <span>MUZIK ORIGINALS</span>
                      <span>VOL. 001</span>
                    </div>
                    <div className="pb-2">
                      <div className="mb-3 flex h-7 items-end gap-1" aria-hidden="true">
                        {[9, 18, 13, 24, 16, 27, 12, 21, 10, 17, 8].map((height, index) => (
                          <span
                            key={index}
                            className="w-1 rounded-full bg-[#ffe0c5]"
                            style={{ height: `${height}px`, opacity: 0.6 + (index % 3) * 0.12 }}
                          />
                        ))}
                      </div>
                      <p className="text-[9px] font-medium uppercase tracking-[2px] text-white/75">
                        Your name belongs here
                      </p>
                      <h2 className="mt-1 text-3xl font-semibold leading-none tracking-[-1.5px] text-white">
                        FIRST<br />LIGHT
                      </h2>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between bg-[#17171b] px-4 py-3">
                  <div>
                    <p className="text-[9px] font-semibold text-[#e8e5e3]">Your debut release</p>
                    <p className="mt-0.5 text-[8px] text-[#777b83]">The first of many.</p>
                  </div>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ed704d] text-[#17191c]">
                    <AudioLines size={13} />
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-10" aria-labelledby="artist-benefits-heading">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[1.4px] text-[#ed704d]">
                  Your music, your moment
                </p>
                <h2 id="artist-benefits-heading" className="mt-1 text-2xl font-semibold tracking-[-0.8px] text-[#f0f0f2]">
                  The tools to get your sound out there.
                </h2>
              </div>
              <p className="max-w-xs text-[10px] leading-5 text-[#777b83]">
                Everything begins with the music you make.
              </p>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {benefits.map((benefit) => (
                <article
                  key={benefit.title}
                  className="group rounded-xl border border-[#262930] bg-[linear-gradient(145deg,#17191e,#121418)] p-5 transition duration-200 hover:-translate-y-1 hover:border-[#4a3631]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ed704d]/15 bg-[#ed704d]/[0.08] text-[#ed704d] transition group-hover:bg-[#ed704d]/[0.14]">
                    {benefit.icon}
                  </span>
                  <h3 className="mt-5 text-sm font-semibold text-[#e5e6e9]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-[#858991]">
                    {benefit.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-10 overflow-hidden rounded-xl border border-[#292c32] bg-[#14161a]" aria-label="How releases work">
            <div className="grid gap-7 p-5 sm:p-7 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[1.4px] text-[#ed704d]">
                  From your studio to their headphones
                </p>
                <h2 className="mt-2 max-w-sm text-xl font-semibold leading-tight tracking-[-0.7px] text-[#e9e8e7]">
                  Every great release starts with one brave upload.
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  ["01", "Bring your track"],
                  ["02", "Shape your release"],
                  ["03", "Get ready to share"],
                ].map(([number, title]) => (
                  <div key={number} className="flex gap-3 border-t border-[#34373e] pt-3">
                    <span className="text-[10px] font-semibold text-[#ed704d]">{number}</span>
                    <p className="text-[10px] font-medium text-[#c7c8cc]">{title}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#292c32] bg-[#181a1f] px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#34231f] text-[#ed704d]">
                  <Mic2 size={16} />
                </span>
                <div>
                  <h3 className="text-xs font-semibold text-[#e5e6e9]">Ready when you are.</h3>
                  <p className="mt-0.5 text-[9px] text-[#777b83]">Your artist journey can start with a single song.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate("/artist/upload")}
                className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-[#4a3933] px-4 text-[10px] font-semibold text-[#f0c1b1] transition hover:border-[#ed704d] hover:bg-[#ed704d]/[0.08] hover:text-white"
              >
                Start creating <ArrowRight size={13} />
              </button>
            </div>
          </section>
        </div>
      </main>
      <Playbar />
    </div>
  );
}
