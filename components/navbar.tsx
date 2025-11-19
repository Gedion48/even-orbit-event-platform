'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="glass sticky top-0 z-50 border-b border-[#2A2F3A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#3AAFFF] to-[#A25CFF] flex items-center justify-center font-bold text-white">
              ◈
            </div>
            <span className="font-heading font-bold text-lg text-white hidden sm:inline">
              EvenOrbit
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-[#A0A0A0] hover:text-white transition">
              Home
            </Link>
            <Link href="/events" className="text-[#A0A0A0] hover:text-white transition">
              Events
            </Link>
            <Link href="/bookmarks" className="text-[#A0A0A0] hover:text-white transition">
              Bookmarks
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Button
              asChild
              variant="ghost"
              className="text-[#A0A0A0] hover:text-white"
            >
              <Link href="/create">+ Create Event</Link>
            </Button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/"
              className="block px-4 py-2 text-[#A0A0A0] hover:text-white"
            >
              Home
            </Link>
            <Link
              href="/events"
              className="block px-4 py-2 text-[#A0A0A0] hover:text-white"
            >
              Events
            </Link>
            <Link
              href="/bookmarks"
              className="block px-4 py-2 text-[#A0A0A0] hover:text-white"
            >
              Bookmarks
            </Link>
            <Button asChild className="w-full mt-2">
              <Link href="/create">+ Create Event</Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
