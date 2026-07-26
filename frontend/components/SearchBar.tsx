import { Search, MapPin, Calendar, ChevronDown } from "lucide-react";

export default function SearchBar() {
  return (
    <section className="mx-auto -mt-2 max-w-4xl px-5 sm:px-8">
      <div className="glass-strong flex flex-col gap-3 rounded-2xl p-3 shadow-2xl shadow-black/40 sm:flex-row sm:items-center sm:gap-0 sm:rounded-full sm:p-2">
        <div className="flex flex-1 items-center gap-2.5 px-3 py-2">
          <Search size={17} className="shrink-0 text-white/40" />
          <input
            type="text"
            placeholder="Search movies, concerts, comedy shows, experiences..."
            className="w-full bg-transparent text-sm text-white placeholder:text-white/35 focus:outline-none"
          />
        </div>

        <div className="hidden h-6 w-px bg-white/10 sm:block" />

        <button className="flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-sm text-white/80 transition-colors hover:bg-white/5 sm:px-4">
          <MapPin size={15} className="text-violet-400" />
          Mumbai
          <ChevronDown size={13} className="text-white/40" />
        </button>

        <div className="hidden h-6 w-px bg-white/10 sm:block" />

        <button className="flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-sm text-white/80 transition-colors hover:bg-white/5 sm:px-4">
          <Calendar size={15} className="text-cyan-300" />
          This Weekend
          <ChevronDown size={13} className="text-white/40" />
        </button>

        <button className="mt-1 shrink-0 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-6 py-2.5 text-sm font-semibold text-black transition-shadow hover:shadow-[0_0_25px_-4px_rgba(139,92,246,0.7)] sm:mt-0">
          Search
        </button>
      </div>
    </section>
  );
}
