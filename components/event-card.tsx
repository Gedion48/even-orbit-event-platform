"use client";

import { useState } from "react";
import Link from "next/link";
import { Bookmark, MapPin, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Event } from "@/types/event";
import { useBookmarks } from "@/hooks/use-bookmarks";

export function EventCard({ event }: { event: Event }) {
  const { bookmarks, toggleBookmark } = useBookmarks();
  const isBookmarked = bookmarks.includes(event.id);

  return (
    <Link href={`/events/${event.id}`}>
      <div className="group glass rounded-xl overflow-hidden border border-[#383D48] hover:border-[#3AAFFF]/50 transition cursor-pointer h-full flex flex-col">
        <div className="relative h-48 overflow-hidden bg-[#1A1F27]">
          <img
            src={event.image || "/placeholder.svg"}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
          />
          <div className="absolute top-3 right-3">
            <button
              onClick={(e) => {
                e.preventDefault();
                toggleBookmark(event.id);
              }}
              className="p-2 bg-[#12161E]/80 rounded-lg hover:bg-[#3AAFFF] transition"
              aria-label="Bookmark event"
            >
              <Bookmark
                size={18}
                className={
                  isBookmarked ? "fill-current text-[#3AAFFF]" : "text-white"
                }
              />
            </button>
          </div>
        </div>

        <div className="flex-1 p-4 flex flex-col">
          <div className="flex gap-2 mb-3 flex-wrap">
            <span className="text-xs px-2 py-1 bg-[#3AAFFF]/20 text-[#3AAFFF] rounded-full font-label">
              {event.category}
            </span>
            {event.price === 0 && (
              <span className="text-xs px-2 py-1 bg-[#39FF14]/20 text-[#39FF14] rounded-full font-label">
                FREE
              </span>
            )}
          </div>

          <h3 className="font-heading font-bold text-white mb-2 line-clamp-2 group-hover:text-[#3AAFFF] transition">
            {event.title}
          </h3>

          <p className="text-sm text-[#A0A0A0] mb-4 line-clamp-1">
            by {event.organizer}
          </p>

          <div className="space-y-2 mt-auto text-sm text-[#A0A0A0]">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-[#3AAFFF]" />
              {new Intl.DateTimeFormat("en-GB").format(new Date(event.date))}
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-[#3AAFFF]" />
              {event.location}
            </div>
            <div className="flex items-center gap-2">
              <Users size={16} className="text-[#3AAFFF]" />
              {event.maxTickets} spots available
            </div>
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#2A2F3A]">
            <span className="font-heading font-bold text-white">
              {event.price === 0 ? "Free" : `$${event.price}`}
            </span>
            <Button
              size="sm"
              className="bg-[#3AAFFF] hover:bg-[#2A90FF] text-black"
            >
              View
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
}
