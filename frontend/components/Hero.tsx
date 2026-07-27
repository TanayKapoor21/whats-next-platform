import { ArrowRight, Flame, Ticket, Film, Music2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-16 sm:pt-24">
      {/* Gradient orbs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-pulse-slow absolute -left-24 top-10 h-72 w-72 rounded-full bg-violet-600/40 blur-[100px]" />
        <div className="animate-pulse-slow absolute right-0 top-40 h-72 w-72 rounded-full bg-cyan-400/30 blur-[100px] [animation-delay:2s]" />
        <div className="animate-pulse-slow absolute left-1/3 bottom-0 h-64 w-64 rounded-full bg-fuchsia-500/25 blur-[100px] [animation-delay:4s]" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        {/* Left: copy */}
        <div>
          <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-white/70">
            <Flame size={13} className="text-amber-400" />
            Your city, your next move
          </span>

          <h1 className="mt-6 font-[family-name:var(--font-display)] text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[4.2rem]">
            What&apos;s{" "}
            <span className="text-gradient">Next?</span>
          </h1>

          <p className="mt-5 max-w-md text-base text-white/55 sm:text-lg">
            Discover movies, events, experiences, and your next plan —
            all in one place.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-6 py-3.5 text-sm font-semibold text-black shadow-[0_0_30px_-6px_rgba(139,92,246,0.7)] transition-transform duration-300 hover:scale-[1.03]">
              Explore Now
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
            <button className="glass inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10">
              View Trending
            </button>
          </div>

          <div className="mt-10 flex items-center gap-6 text-white/40">
            <div>
              <p className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                12k+
              </p>
              <p className="text-xs">Events listed</p>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div>
              <p className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                40+
              </p>
              <p className="text-xs">Cities live</p>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div>
              <p className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                4.8★
              </p>
              <p className="text-xs">Avg. rating</p>
            </div>
          </div>
        </div>

        {/* Right: floating glass cards */}
        <div className="relative hidden h-[420px] lg:block">
          <div
            style={{ ["--rot" as string]: "-8deg" }}
            className="animate-float-slow glass-strong absolute left-6 top-4 w-56 -rotate-[8deg] rounded-2xl p-4 shadow-2xl shadow-violet-500/10"
          >
            <div className="mb-3 flex h-28 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-cyan-400">
              <Film size={28} className="text-white/90" />
            </div>
            <p className="text-sm font-semibold text-white">Nebula Drift</p>
            <p className="text-xs text-white/50">Sci-Fi · Tonight 10 PM</p>
          </div>

          <div
            style={{ ["--rot" as string]: "6deg" }}
            className="animate-float glass-strong absolute right-2 top-24 w-52 rotate-[6deg] rounded-2xl p-4 shadow-2xl shadow-cyan-500/10 [animation-delay:1.2s]"
          >
            <div className="mb-3 flex items-center justify-between">
              <Ticket size={20} className="text-cyan-300" />
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-white/60">
                E-Ticket
              </span>
            </div>
            <p className="text-sm font-semibold text-white">
              Neon Nights Festival
            </p>
            <p className="text-xs text-white/50">Sat · JLN Grounds</p>
          </div>

          <div
            style={{ ["--rot" as string]: "-3deg" }}
            className="animate-float-slow glass-strong absolute bottom-2 left-16 w-56 -rotate-[3deg] rounded-2xl p-4 shadow-2xl shadow-pink-500/10 [animation-delay:2.4s]"
          >
            <div className="mb-3 flex h-24 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 via-rose-400 to-amber-300">
              <Music2 size={26} className="text-white/90" />
            </div>
            <p className="text-sm font-semibold text-white">Open Mic Night</p>
            <p className="text-xs text-white/50">Comedy · From ₹349</p>
          </div>
        </div>
      </div>
    </section>
  );
}
