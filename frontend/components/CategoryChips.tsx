"use client";

import { useState } from "react";
import {
  Flame,
  Clapperboard,
  Music,
  Mic2,
  Trophy,
  Sparkles,
  Moon,
  Palette,
  type LucideIcon,
} from "lucide-react";
import { categoryChips } from "@/data/mockData";

const iconMap: Record<string, LucideIcon> = {
  flame: Flame,
  clapperboard: Clapperboard,
  music: Music,
  mic2: Mic2,
  trophy: Trophy,
  sparkles: Sparkles,
  moon: Moon,
  palette: Palette,
};

export default function CategoryChips() {
  const [active, setActive] = useState("Trending");

  return (
    <section className="mx-auto max-w-7xl px-5 pt-10 sm:px-8">
      <div className="scrollbar-hide flex gap-2.5 overflow-x-auto pb-1">
        {categoryChips.map(({ label, icon }) => {
          const Icon = iconMap[icon];
          const isActive = active === label;
          return (
            <button
              key={label}
              onClick={() => setActive(label)}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-gradient-to-r from-violet-500 to-cyan-400 text-black shadow-[0_0_20px_-4px_rgba(139,92,246,0.7)]"
                  : "glass text-white/65 hover:border-white/25 hover:text-white"
              }`}
            >
              <Icon size={14} />
              {label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
