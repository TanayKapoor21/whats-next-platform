// Mock/static data only — no API calls, no backend dependency.
// Swap this file for real fetches once the FastAPI backend is wired up.

export type ListingType = "movie" | "event" | "experience";

export interface Listing {
  id: string;
  type: ListingType;
  title: string;
  category: string;
  location: string;
  datetime: string;
  rating: number; // out of 5
  popularity?: string; // e.g. "2.3k booked this week"
  price: string; // "From ₹199" | "Free"
  gradient: string; // tailwind gradient classes used as poster art stand-in
  badge?: string; // e.g. "Trending", "Almost Full", "New"
}

export const movies: Listing[] = [
  {
    id: "mov-1",
    type: "movie",
    title: "Crimson Protocol",
    category: "Action",
    location: "PVR Phoenix Mall",
    datetime: "Today, 9:40 PM",
    rating: 4.6,
    popularity: "12k+ booked",
    price: "From ₹199",
    gradient: "from-rose-600 via-orange-500 to-amber-400",
    badge: "Trending",
  },
  {
    id: "mov-2",
    type: "movie",
    title: "Punchline",
    category: "Comedy",
    location: "INOX Nexus Mall",
    datetime: "Tomorrow, 6:15 PM",
    rating: 4.2,
    popularity: "8.1k+ booked",
    price: "From ₹249",
    gradient: "from-amber-400 via-yellow-300 to-lime-300",
  },
  {
    id: "mov-3",
    type: "movie",
    title: "Nebula Drift",
    category: "Sci-Fi",
    location: "Cinepolis DB City",
    datetime: "Fri, 10:00 PM",
    rating: 4.8,
    popularity: "21k+ booked",
    price: "From ₹299",
    gradient: "from-violet-600 via-fuchsia-500 to-cyan-400",
    badge: "New",
  },
  {
    id: "mov-4",
    type: "movie",
    title: "Glass Houses",
    category: "Drama",
    location: "PVR ICON",
    datetime: "Sat, 7:30 PM",
    rating: 4.4,
    popularity: "5.4k+ booked",
    price: "From ₹179",
    gradient: "from-slate-500 via-slate-400 to-zinc-300",
  },
];

export const events: Listing[] = [
  {
    id: "evt-1",
    type: "event",
    title: "Neon Nights Music Festival",
    category: "Concert",
    location: "JLN Stadium Grounds",
    datetime: "Sat, 6:00 PM",
    rating: 4.7,
    popularity: "3.2k going",
    price: "From ₹999",
    gradient: "from-fuchsia-600 via-purple-500 to-indigo-500",
    badge: "Selling Fast",
  },
  {
    id: "evt-2",
    type: "event",
    title: "Open Mic & Chill",
    category: "Stand-up Comedy",
    location: "The Habitat, Khar",
    datetime: "Fri, 8:30 PM",
    rating: 4.5,
    popularity: "800+ going",
    price: "From ₹349",
    gradient: "from-amber-500 via-orange-400 to-rose-400",
  },
  {
    id: "evt-3",
    type: "event",
    title: "Champions Night: Live Screening",
    category: "Sports",
    location: "Social, Koramangala",
    datetime: "Sun, 9:00 PM",
    rating: 4.3,
    popularity: "1.1k going",
    price: "Free",
    gradient: "from-emerald-500 via-teal-400 to-cyan-400",
  },
  {
    id: "evt-4",
    type: "event",
    title: "Future Stack Meetup",
    category: "Tech",
    location: "WeWork BKC",
    datetime: "Thu, 5:00 PM",
    rating: 4.6,
    popularity: "450+ going",
    price: "Free",
    gradient: "from-cyan-500 via-sky-400 to-blue-500",
    badge: "New",
  },
];

export const experiences: Listing[] = [
  {
    id: "exp-1",
    type: "experience",
    title: "Midnight Food Walk",
    category: "Food",
    location: "Old City Lanes",
    datetime: "Every Friday, 9:00 PM",
    rating: 4.8,
    popularity: "2k+ explored",
    price: "From ₹499",
    gradient: "from-orange-500 via-red-400 to-rose-500",
  },
  {
    id: "exp-2",
    type: "experience",
    title: "Ceramics & Canvas Studio",
    category: "Art Workshop",
    location: "Studio Bloom, Andheri",
    datetime: "Sat, 11:00 AM",
    rating: 4.9,
    popularity: "600+ joined",
    price: "From ₹799",
    gradient: "from-pink-500 via-rose-400 to-amber-300",
    badge: "Top Rated",
  },
  {
    id: "exp-3",
    type: "experience",
    title: "Neon Night Cycling Trail",
    category: "Outdoor",
    location: "Marine Drive Start Point",
    datetime: "Sun, 6:00 AM",
    rating: 4.5,
    popularity: "1.4k+ joined",
    price: "From ₹299",
    gradient: "from-cyan-400 via-blue-400 to-violet-500",
  },
  {
    id: "exp-4",
    type: "experience",
    title: "Arcade & Arena League",
    category: "Gaming",
    location: "LevelUp Arena",
    datetime: "Everyday, 12–11 PM",
    rating: 4.4,
    popularity: "3k+ played",
    price: "From ₹399",
    gradient: "from-violet-500 via-purple-500 to-fuchsia-400",
  },
];

export const trendingNearYou: Listing[] = [movies[2], events[0], experiences[1], movies[0], events[2]];

export const categoryChips = [
  { label: "Trending", icon: "flame" },
  { label: "Movies", icon: "clapperboard" },
  { label: "Concerts", icon: "music" },
  { label: "Comedy", icon: "mic2" },
  { label: "Sports", icon: "trophy" },
  { label: "Experiences", icon: "sparkles" },
  { label: "Nightlife", icon: "moon" },
  { label: "Workshops", icon: "palette" },
] as const;
