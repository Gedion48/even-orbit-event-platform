'use client';

import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { EventCard } from '@/components/event-card';
import { useBookmarks } from '@/hooks/use-bookmarks';
import { MOCK_EVENTS } from '@/data/events';
import { Bookmark } from 'lucide-react';

export default function BookmarksPage() {
  const { bookmarks, isLoaded } = useBookmarks();

  const bookmarkedEvents = MOCK_EVENTS.filter((event) =>
    bookmarks.includes(event.id)
  );

  if (!isLoaded) {
    return (
      <main className="min-h-screen bg-[#0B0E12]">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-20">Loading...</div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0B0E12]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-3 mb-8">
          <Bookmark className="text-[#FF006E]" size={32} />
          <h1 className="font-heading text-4xl font-bold text-white">
            My Bookmarks
          </h1>
        </div>

        {bookmarkedEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookmarkedEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="glass rounded-xl p-12 border border-[#383D48] text-center">
            <Bookmark size={48} className="mx-auto text-[#707070] mb-4" />
            <p className="text-[#A0A0A0] text-lg">
              No bookmarked events yet. Explore events and bookmark your favorites!
            </p>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
