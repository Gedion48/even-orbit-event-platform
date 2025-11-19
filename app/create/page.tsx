'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MOCK_EVENTS } from '@/data/events';
import { Event } from '@/types/event';

const CATEGORIES = ['Technology', 'Music', 'Business', 'Design', 'Entertainment', 'Sports'];

export default function CreateEventPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Technology',
    date: '',
    location: '',
    price: 0,
    maxTickets: 100,
    organizer: 'Event Creator',
    image: '/new-event.jpg',
  });

  const [selectedCategories, setSelectedCategories] = useState<string[]>(['Technology']);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'price' || name === 'maxTickets' ? parseInt(value) : value,
    }));
  };

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newEvent: Event = {
      id: Math.max(...MOCK_EVENTS.map((e) => e.id)) + 1,
      ...formData,
      category: selectedCategories[0] || 'Technology',
    };

    // In a real app, this would be sent to a server
    MOCK_EVENTS.push(newEvent);

    router.push(`/events/${newEvent.id}`);
  };

  return (
    <main className="min-h-screen bg-[#0B0E12]">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-heading text-4xl font-bold text-white mb-12">
          Create New Event
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
            <div>
              <label className="block font-label font-bold text-white mb-2">
                Event Title
              </label>
              <Input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Enter event title"
                className="bg-[#1A1F27] border-[#2A2F3A] text-white placeholder-[#707070]"
                required
              />
            </div>

            <div>
              <label className="block font-label font-bold text-white mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe your event in detail"
                rows={4}
                className="w-full bg-[#1A1F27] border border-[#2A2F3A] text-white placeholder-[#707070] rounded-lg px-4 py-2"
                required
              />
            </div>

            <div>
              <label className="block font-label font-bold text-white mb-3">
                Categories
              </label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryToggle(category)}
                    className={`px-4 py-2 rounded-full font-label transition ${
                      selectedCategories.includes(category)
                        ? 'bg-[#3AAFFF] text-black'
                        : 'bg-[#1A1F27] text-[#A0A0A0] border border-[#2A2F3A]'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-label font-bold text-white mb-2">
                  Date
                </label>
                <Input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  className="bg-[#1A1F27] border-[#2A2F3A] text-white"
                  required
                />
              </div>

              <div>
                <label className="block font-label font-bold text-white mb-2">
                  Location
                </label>
                <Input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="Event location"
                  className="bg-[#1A1F27] border-[#2A2F3A] text-white placeholder-[#707070]"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-label font-bold text-white mb-2">
                  Ticket Price ($)
                </label>
                <Input
                  type="number"
                  name="price"
                  min="0"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="bg-[#1A1F27] border-[#2A2F3A] text-white"
                />
              </div>

              <div>
                <label className="block font-label font-bold text-white mb-2">
                  Max Tickets
                </label>
                <Input
                  type="number"
                  name="maxTickets"
                  min="1"
                  value={formData.maxTickets}
                  onChange={handleInputChange}
                  className="bg-[#1A1F27] border-[#2A2F3A] text-white"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-[#3AAFFF] to-[#A25CFF] hover:opacity-90 text-black font-bold py-6"
            >
              Publish Event
            </Button>
          </form>

          <div className="lg:col-span-1">
            <div className="glass rounded-xl p-6 border border-[#383D48] sticky top-24">
              <h3 className="font-heading font-bold text-white mb-4">Event Preview</h3>

              {formData.title ? (
                <div className="space-y-4">
                  <img
                    src={formData.image || "/placeholder.svg"}
                    alt="Event preview"
                    className="w-full h-40 rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="font-heading font-bold text-white line-clamp-2">
                      {formData.title}
                    </h4>
                    <p className="text-sm text-[#A0A0A0] mt-2 line-clamp-3">
                      {formData.description}
                    </p>
                  </div>

                  <div className="space-y-2 text-sm text-[#A0A0A0]">
                    {formData.date && (
                      <p>📅 {new Date(formData.date).toLocaleDateString()}</p>
                    )}
                    {formData.location && <p>📍 {formData.location}</p>}
                    <p>
                      💵{' '}
                      {formData.price === 0
                        ? 'Free'
                        : `$${formData.price}`}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-[#707070] text-center py-8">
                  Fill in the event details to see a preview
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
