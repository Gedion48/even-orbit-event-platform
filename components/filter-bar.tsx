'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';

const CATEGORIES = [
  { id: 'all', label: 'All Events', icon: '🎪' },
  { id: 'music', label: 'Music', icon: '🎵' },
  { id: 'tech', label: 'Tech', icon: '💻' },
  { id: 'business', label: 'Business', icon: '💼' },
  { id: 'sports', label: 'Sports', icon: '⚽' },
  { id: 'free', label: 'Free', icon: '💰' },
  { id: 'paid', label: 'Paid', icon: '💳' },
];

export function FilterBar() {
  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
      <div className="flex flex-wrap gap-3">
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveFilter(category.id)}
            className={`px-4 py-2 rounded-full font-label text-sm transition ${
              activeFilter === category.id
                ? 'bg-gradient-to-r from-[#3AAFFF] to-[#A25CFF] text-white'
                : 'bg-[#1A1F27] text-[#A0A0A0] hover:text-white border border-[#2A2F3A]'
            }`}
          >
            {category.icon} {category.label}
          </button>
        ))}
      </div>
    </section>
  );
}
