import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SearchBar from "@/components/SearchBar";
import CategoryChips from "@/components/CategoryChips";
import CardRail from "@/components/CardRail";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { movies, events, experiences, trendingNearYou } from "@/data/mockData";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <SearchBar />
      <CategoryChips />

      <CardRail
        title="Featured Movies"
        subtitle="Now showing in theatres near you"
        listings={movies}
      />
      <CardRail
        title="Featured Events"
        subtitle="Concerts, comedy, sports & more"
        listings={events}
      />
      <CardRail
        title="Experiences"
        subtitle="Things to do beyond the usual"
        listings={experiences}
      />
      <CardRail
        title="Trending Near You"
        subtitle="Popular right now in Mumbai"
        listings={trendingNearYou}
      />

      <CTASection />
      <Footer />
    </main>
  );
}
