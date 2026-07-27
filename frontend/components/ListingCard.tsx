import { MapPin, Star, Clock } from "lucide-react";
import type { Listing } from "@/data/mockData";

export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <div className="group relative w-[250px] shrink-0 snap-start sm:w-[270px]">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-2xl hover:shadow-violet-500/10">
        {/* Poster / art area */}
        <div
          className={`relative flex h-40 items-end justify-between overflow-hidden bg-gradient-to-br p-3 ${listing.gradient}`}
        >
          <div className="absolute inset-0 bg-black/10 mix-blend-multiply" />
          <span className="relative rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/90 backdrop-blur-sm">
            {listing.category}
          </span>
          {listing.badge && (
            <span className="relative rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm ring-1 ring-white/20">
              {listing.badge}
            </span>
          )}
        </div>

        {/* Details */}
        <div className="space-y-2.5 p-4">
          <h3 className="truncate font-[family-name:var(--font-display)] text-[15px] font-semibold text-white">
            {listing.title}
          </h3>

          <div className="flex items-center gap-1.5 text-xs text-white/50">
            <MapPin size={12} className="shrink-0" />
            <span className="truncate">{listing.location}</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-white/50">
            <Clock size={12} className="shrink-0" />
            <span className="truncate">{listing.datetime}</span>
          </div>

          <div className="flex items-center gap-1 pt-0.5 text-xs">
            <Star size={12} className="fill-amber-400 text-amber-400" />
            <span className="font-medium text-white/80">{listing.rating}</span>
            {listing.popularity && (
              <span className="text-white/40">· {listing.popularity}</span>
            )}
          </div>

          <div className="flex items-center justify-between pt-1.5">
            <span className="text-sm font-semibold text-white">
              {listing.price}
            </span>
            <button className="rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-4 py-1.5 text-xs font-semibold text-black transition-shadow duration-300 hover:shadow-[0_0_20px_-2px_rgba(139,92,246,0.7)]">
              Book
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
