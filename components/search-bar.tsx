'use client';

import { useState } from 'react';
import { Search, MapPin, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function SearchBar() {
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');

  return (
    <section className="relative -mt-20 z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
      <div className="glass rounded-2xl p-6 sm:p-8 border border-[#383D48]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="flex items-center space-x-2 bg-[#1A1F27] rounded-lg px-4 py-3">
            <Search size={20} className="text-[#3AAFFF]" />
            <Input
              type="text"
              placeholder="Search events..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="bg-transparent border-0 text-white placeholder-[#707070] focus:ring-0 p-0"
            />
          </div>

          <div className="flex items-center space-x-2 bg-[#1A1F27] rounded-lg px-4 py-3">
            <MapPin size={20} className="text-[#3AAFFF]" />
            <Input
              type="text"
              placeholder="Location..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="bg-transparent border-0 text-white placeholder-[#707070] focus:ring-0 p-0"
            />
          </div>

          <div className="flex items-center space-x-2 bg-[#1A1F27] rounded-lg px-4 py-3">
            <Calendar size={20} className="text-[#3AAFFF]" />
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="bg-transparent border-0 text-white placeholder-[#707070] focus:ring-0 p-0"
            />
          </div>

          <Button className="bg-gradient-to-r from-[#3AAFFF] to-[#A25CFF] hover:opacity-90 text-white font-bold">
            Search
          </Button>
        </div>
      </div>
    </section>
  );
}
