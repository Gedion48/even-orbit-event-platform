import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { SearchBar } from '@/components/search-bar';
import { FilterBar } from '@/components/filter-bar';
import { FeaturedCarousel } from '@/components/featured-carousel';
import { TrendingCategories } from '@/components/trending-categories';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B0E12]">
      <Navbar />
      <Hero />
      <SearchBar />
      <FilterBar />
      <FeaturedCarousel />
      <TrendingCategories />
      <Footer />
    </main>
  );
}
