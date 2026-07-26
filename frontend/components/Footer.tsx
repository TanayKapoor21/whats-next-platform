import { Sparkles, Instagram, Twitter, Youtube } from "lucide-react";

const columns = [
  {
    heading: "Explore",
    links: ["Movies", "Events", "Experiences", "Bookings"],
  },
  {
    heading: "Company",
    links: ["About Us", "Careers", "Blog", "Contact"],
  },
  {
    heading: "Support",
    links: ["Help Center", "Refund Policy", "Terms", "Privacy"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#08080f]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400">
                <Sparkles size={16} className="text-black" />
              </span>
              <span className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                What&apos;s Next
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-white/45">
              Discover movies, events, experiences, and your next plan.
            </p>
            <div className="mt-5 flex gap-3">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="glass flex h-9 w-9 items-center justify-center rounded-full text-white/60 transition-colors hover:text-white"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h4 className="text-sm font-semibold text-white">
                {col.heading}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/45 transition-colors hover:text-white/80"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/35 sm:flex-row">
          <p>© {new Date().getFullYear()} What&apos;s Next. All rights reserved.</p>
          <p>Made for hackathon demo purposes. No real bookings yet.</p>
        </div>
      </div>
    </footer>
  );
}
