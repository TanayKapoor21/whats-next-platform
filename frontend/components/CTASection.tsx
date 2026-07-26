import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-950/60 via-[#0f0f1a] to-cyan-950/40 px-6 py-14 text-center sm:px-16">
        <div className="pointer-events-none absolute -left-10 -top-10 h-56 w-56 rounded-full bg-violet-500/25 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-10 -right-10 h-56 w-56 rounded-full bg-cyan-400/20 blur-[90px]" />

        <h2 className="relative font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
          Ready for your next plan?
        </h2>
        <p className="relative mx-auto mt-3 max-w-md text-sm text-white/55 sm:text-base">
          Movies, concerts, workshops, and everything in between —
          find what&apos;s happening near you tonight.
        </p>

        <button className="group relative mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-7 py-3.5 text-sm font-semibold text-black shadow-[0_0_30px_-6px_rgba(139,92,246,0.7)] transition-transform duration-300 hover:scale-[1.04]">
          Start Exploring
          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </button>
      </div>
    </section>
  );
}
