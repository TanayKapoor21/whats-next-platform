import { ArrowRight } from "lucide-react";
import type { Listing } from "@/data/mockData";
import ListingCard from "./ListingCard";

export default function CardRail({
  title,
  subtitle,
  listings,
}: {
  title: string;
  subtitle?: string;
  listings: Listing[];
}) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white sm:text-2xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-sm text-white/45">{subtitle}</p>
          )}
        </div>
        <button className="flex shrink-0 items-center gap-1 text-sm font-medium text-white/60 transition-colors hover:text-cyan-300">
          See all
          <ArrowRight size={14} />
        </button>
      </div>

      <div className="scrollbar-hide -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8">
        {listings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </section>
  );
}
