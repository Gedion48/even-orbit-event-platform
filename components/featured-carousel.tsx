'use client';

import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EventCard } from '@/components/event-card';
import { MOCK_EVENTS } from '@/data/events';
import { Button } from '@/components/ui/button';

export function FeaturedCarousel() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
      <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-8 text-white">
        Featured Events
      </h2>

      <div className="relative">
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
        >
          {MOCK_EVENTS.slice(0, 6).map((event) => (
            <div key={event.id} className="flex-shrink-0 w-80">
              <EventCard event={event} />
            </div>
          ))}
        </div>

        <Button
          onClick={() => scroll('left')}
          size="icon"
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 bg-[#3AAFFF] hover:bg-[#2A90FF] z-10"
        >
          <ChevronLeft size={20} />
        </Button>
        <Button
          onClick={() => scroll('right')}
          size="icon"
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 bg-[#3AAFFF] hover:bg-[#2A90FF] z-10"
        >
          <ChevronRight size={20} />
        </Button>
      </div>
    </section>
  );
}
