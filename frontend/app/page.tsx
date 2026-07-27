const navItems = ["What's Next", "Movies", "Events", "Experiences", "Login"];

const sections = [
  {
    title: "Movies",
    description: "Curated releases, weekend picks, and comfort-watch ideas.",
    items: ["Midnight Premiere", "Indie Spotlight", "Family Matinee"],
  },
  {
    title: "Events",
    description: "Concerts, pop-ups, workshops, and city happenings.",
    items: ["Rooftop Jazz", "Design Market", "Food Festival"],
  },
  {
    title: "Experiences",
    description: "Memorable plans for dates, friends, families, and solo days.",
    items: ["Pottery Studio", "Heritage Walk", "Chef's Table"],
  },
  {
    title: "Bookings",
    description: "A simple preview of future booking and plan management.",
    items: ["Saved Plan", "Upcoming Slot", "Past Favorite"],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-ink">
      <nav className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <a className="text-lg font-bold" href="#">
            What's Next
          </a>
          <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-600">
            {navItems.slice(1).map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-ink"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-coral">
            Plan the good part
          </p>
          <h1 className="max-w-3xl text-5xl font-black tracking-normal text-ink md:text-7xl">
            What's Next
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-slate-600">
            Discover movies, events, experiences, and your next plan.
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="grid gap-4">
            {["Tonight", "This Weekend", "Near You"].map((label, index) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-md bg-slate-50 px-4 py-3"
              >
                <span className="font-semibold">{label}</span>
                <span className="text-sm text-slate-500">
                  {index + 3} fresh picks
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-5 px-6 py-12 md:grid-cols-4">
          {sections.map((section) => (
            <article
              key={section.title}
              id={section.title.toLowerCase()}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="mb-4 h-2 w-12 rounded-full bg-mint" />
              <h2 className="text-2xl font-bold">{section.title}</h2>
              <p className="mt-3 min-h-20 text-sm leading-6 text-slate-600">
                {section.description}
              </p>
              <ul className="mt-5 space-y-2 text-sm font-medium text-slate-700">
                {section.items.map((item) => (
                  <li key={item} className="rounded-md bg-slate-50 px-3 py-2">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
