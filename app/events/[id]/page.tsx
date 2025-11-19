'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { TicketCounter } from '@/components/ticket-counter';
import { EventCard } from '@/components/event-card';
import { Button } from '@/components/ui/button';
import { MOCK_EVENTS } from '@/data/events';
import { Bookmark, Share2, MapPin, Calendar, Users } from 'lucide-react';
import { useBookmarks } from '@/hooks/use-bookmarks';

export default function EventDetailPage() {
  const params = useParams();
  const eventId = parseInt(params.id as string);
  const event = MOCK_EVENTS.find((e) => e.id === eventId);
  const { bookmarks, toggleBookmark } = useBookmarks();
  const isBookmarked = bookmarks.includes(eventId);

  if (!event) {
    return (
      <main className="min-h-screen bg-[#0B0E12]">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <p className="text-[#A0A0A0] text-xl">Event not found</p>
        </div>
        <Footer />
      </main>
    );
  }

  const relatedEvents = MOCK_EVENTS.filter(
    (e) => e.category === event.category && e.id !== event.id
  ).slice(0, 3);

  return (
    <main className="min-h-screen bg-[#0B0E12]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-2">
            <div className="relative rounded-2xl overflow-hidden mb-8 h-96">
              <img
                src={event.image || "/placeholder.svg"}
                alt={event.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E12] to-transparent" />
            </div>

            <h1 className="font-heading text-5xl font-bold text-white mb-4">
              {event.title}
            </h1>

            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1 bg-[#3AAFFF]/20 text-[#3AAFFF] rounded-full font-label">
                {event.category}
              </span>
              {event.price === 0 && (
                <span className="px-3 py-1 bg-[#39FF14]/20 text-[#39FF14] rounded-full font-label">
                  FREE EVENT
                </span>
              )}
            </div>

            <div className="flex items-center gap-4 mb-8 text-[#A0A0A0]">
              <img
                src="/organizer-avatar.jpg"
                alt={event.organizer}
                className="w-12 h-12 rounded-full"
              />
              <div>
                <p className="text-sm">Organized by</p>
                <p className="text-white font-bold">{event.organizer}</p>
              </div>
            </div>

            <div className="glass rounded-xl p-6 border border-[#383D48] mb-8">
              <h3 className="font-heading font-bold text-white mb-4 text-xl">
                About this event
              </h3>
              <p className="text-[#A0A0A0] leading-relaxed mb-6">{event.description}</p>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-[#707070] text-sm mb-1">Date</p>
                  <p className="text-white font-bold flex items-center gap-2">
                    <Calendar size={16} className="text-[#3AAFFF]" />
                    {new Date(event.date).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-[#707070] text-sm mb-1">Location</p>
                  <p className="text-white font-bold flex items-center gap-2">
                    <MapPin size={16} className="text-[#3AAFFF]" />
                    {event.location}
                  </p>
                </div>
                <div>
                  <p className="text-[#707070] text-sm mb-1">Capacity</p>
                  <p className="text-white font-bold flex items-center gap-2">
                    <Users size={16} className="text-[#3AAFFF]" />
                    {event.maxTickets}
                  </p>
                </div>
              </div>
            </div>

            <div className="glass rounded-xl p-6 border border-[#383D48]">
              <h3 className="font-heading font-bold text-white mb-4">Location</h3>
              <div className="w-full h-64 bg-[#1A1F27] rounded-lg flex items-center justify-center">
                <p className="text-[#707070]">📍 {event.location}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="glass rounded-xl p-6 border border-[#383D48] sticky top-24">
              <h3 className="font-heading font-bold text-white mb-6 text-xl">
                Get Tickets
              </h3>

              <TicketCounter event={event} />

              <div className="flex gap-3 mt-6">
                <Button
                  onClick={() => toggleBookmark(event.id)}
                  className={`flex-1 ${
                    isBookmarked
                      ? 'bg-[#3AAFFF] hover:bg-[#2A90FF]'
                      : 'bg-[#1A1F27] hover:bg-[#2A2F3A]'
                  }`}
                >
                  <Bookmark size={18} className={isBookmarked ? 'fill-current' : ''} />
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-[#2A2F3A] hover:border-[#3AAFFF]"
                >
                  <Share2 size={18} />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {relatedEvents.length > 0 && (
          <div>
            <h2 className="font-heading text-3xl font-bold text-white mb-8">
              Related Events
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedEvents.map((e) => (
                <EventCard key={e.id} event={e} />
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
