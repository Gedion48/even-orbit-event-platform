'use client';

import { useState, useMemo } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { EventCard } from '@/components/event-card';
import { Button } from '@/components/ui/button';
import { MOCK_EVENTS } from '@/data/events';
import { LayoutGrid, List } from 'lucide-react';

const SORT_OPTIONS = [
  { id: 'newest', label: 'Newest First' },
  { id: 'trending', label: 'Trending' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
];

const CATEGORY_FILTERS = [
  'All',
  'Technology',
  'Music',
  'Business',
  'Design',
  'Entertainment',
  'Sports',
];

export default function EventsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEvents = useMemo(() => {
    let events = MOCK_EVENTS;

    // Filter by category
    if (selectedCategory !== 'All') {
      events = events.filter((e) => e.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      events = events.filter(
        (e) =>
          e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          e.organizer.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort events
    switch (sortBy) {
      case 'price-asc':
        events.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        events.sort((a, b) => b.price - a.price);
        break;
      case 'trending':
        events.sort((a, b) => b.maxTickets - a.maxTickets);
        break;
      default:
        events.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }

    return events;
  }, [selectedCategory, searchTerm, sortBy]);

  return (
    <main className="min-h-screen bg-[#0B0E12]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-heading text-4xl font-bold text-white mb-8">
          Browse All Events
        </h1>

        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="glass rounded-xl p-6 border border-[#383D48] sticky top-24">
              <h3 className="font-heading font-bold text-white mb-4">Filters</h3>

              <div className="space-y-4">
                <div>
                  <label className="font-label text-sm text-[#A0A0A0] block mb-2">
                    Category
                  </label>
                  <div className="space-y-2">
                    {CATEGORY_FILTERS.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`block w-full text-left px-3 py-2 rounded-lg transition ${
                          selectedCategory === cat
                            ? 'bg-[#3AAFFF] text-black font-bold'
                            : 'text-[#A0A0A0] hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-label text-sm text-[#A0A0A0] block mb-2">
                    Sort By
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full bg-[#1A1F27] text-white border border-[#2A2F3A] rounded-lg px-3 py-2"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <input
                type="text"
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 bg-[#1A1F27] border border-[#2A2F3A] rounded-lg px-4 py-2 text-white placeholder-[#707070]"
              />

              <div className="flex gap-2">
                <Button
                  size="icon"
                  onClick={() => setViewMode('grid')}
                  className={
                    viewMode === 'grid'
                      ? 'bg-[#3AAFFF] hover:bg-[#2A90FF]'
                      : 'bg-[#1A1F27] hover:bg-[#2A2F3A]'
                  }
                >
                  <LayoutGrid size={20} />
                </Button>
                <Button
                  size="icon"
                  onClick={() => setViewMode('list')}
                  className={
                    viewMode === 'list'
                      ? 'bg-[#3AAFFF] hover:bg-[#2A90FF]'
                      : 'bg-[#1A1F27] hover:bg-[#2A2F3A]'
                  }
                >
                  <List size={20} />
                </Button>
              </div>
            </div>

            {filteredEvents.length > 0 ? (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
                    : 'space-y-4'
                }
              >
                {filteredEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <div className="glass rounded-xl p-12 border border-[#383D48] text-center">
                <p className="text-[#A0A0A0] text-lg">No events found.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
