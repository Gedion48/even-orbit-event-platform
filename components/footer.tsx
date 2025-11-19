import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-[#2A2F3A] bg-[#0B0E12] py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-heading font-bold text-white mb-4">EvenOrbit</h3>
            <p className="text-[#A0A0A0] text-sm">
              Discover live events after dark. Your gateway to unforgettable experiences.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white mb-4">Browse</h4>
            <ul className="space-y-2 text-sm text-[#A0A0A0]">
              <li><Link href="/events" className="hover:text-[#3AAFFF]">Events</Link></li>
              <li><Link href="/bookmarks" className="hover:text-[#3AAFFF]">My Bookmarks</Link></li>
              <li><Link href="/create" className="hover:text-[#3AAFFF]">Create Event</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-[#A0A0A0]">
              <li><a href="#" className="hover:text-[#3AAFFF]">Privacy</a></li>
              <li><a href="#" className="hover:text-[#3AAFFF]">Terms</a></li>
              <li><a href="#" className="hover:text-[#3AAFFF]">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white mb-4">Social</h4>
            <ul className="space-y-2 text-sm text-[#A0A0A0]">
              <li><a href="#" className="hover:text-[#3AAFFF]">Twitter</a></li>
              <li><a href="#" className="hover:text-[#3AAFFF]">Instagram</a></li>
              <li><a href="#" className="hover:text-[#3AAFFF]">Discord</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#2A2F3A] pt-8">
          <p className="text-center text-[#707070] text-sm">
            © 2025 EvenOrbit. All rights reserved. Discover live events after dark.
          </p>
        </div>
      </div>
    </footer>
  );
}
