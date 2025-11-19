import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{
          backgroundImage:
            'url("/futuristic-neon-event-discovery-platform-dark-mode.jpg")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0B0E12]/50 to-[#0B0E12]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up">
          <span className="bg-gradient-to-r from-[#3AAFFF] via-[#A25CFF] to-[#FF006E] bg-clip-text text-transparent">
            Discover Live Events
          </span>
          <br />
          <span className="text-white">After Dark</span>
        </h1>

        <p className="text-[#A0A0A0] text-lg sm:text-xl mb-8 max-w-2xl mx-auto animate-slide-up">
          Explore concerts, conferences, sports, and networking events happening around you. Find your next unforgettable experience.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
          <Button
            asChild
            size="lg"
            className="bg-[#3AAFFF] hover:bg-[#2A90FF] text-black font-bold"
          >
            <a href="/events">Browse Events</a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-[#3AAFFF] text-[#3AAFFF] hover:bg-[#3AAFFF]/10"
          >
            <a href="/create">Create Event</a>
          </Button>
        </div>
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#3AAFFF]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#A25CFF]/10 rounded-full blur-3xl animate-pulse" />
      </div>
    </section>
  );
}
