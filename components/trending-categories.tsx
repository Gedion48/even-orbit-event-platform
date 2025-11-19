import { TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TRENDING = [
  { id: 1, name: 'Music Festivals', count: 342, icon: '🎵' },
  { id: 2, name: 'Tech Conferences', count: 128, icon: '💻' },
  { id: 3, name: 'Business Meetups', count: 95, icon: '💼' },
  { id: 4, name: 'Sports Events', count: 156, icon: '⚽' },
  { id: 5, name: 'Art Exhibitions', count: 73, icon: '🎨' },
  { id: 6, name: 'Food & Wine', count: 112, icon: '🍷' },
];

export function TrendingCategories() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
      <div className="flex items-center gap-2 mb-8">
        <TrendingUp className="text-[#FF006E]" />
        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">
          Trending Categories
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {TRENDING.map((category) => (
          <Button
            key={category.id}
            variant="outline"
            className="glass h-24 justify-between border-[#383D48] hover:border-[#3AAFFF] hover:bg-[#3AAFFF]/5"
          >
            <div className="text-left">
              <div className="text-2xl mb-1">{category.icon}</div>
              <p className="font-heading font-bold text-white">{category.name}</p>
            </div>
            <span className="text-[#3AAFFF] font-heading">{category.count}</span>
          </Button>
        ))}
      </div>
    </section>
  );
}
