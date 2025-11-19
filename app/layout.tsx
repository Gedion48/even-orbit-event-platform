import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk, Sora } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'] });
const sora = Sora({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'EvenOrbit - Discover Live Events After Dark',
  description: 'Discover and attend the most exciting events in your city. Browse concerts, tech conferences, business networking, sports events, and more.',
  keywords: 'events, discover, concerts, conferences, networking, sports',
  openGraph: {
    title: 'EvenOrbit - Discover Live Events After Dark',
    description: 'Discover and attend the most exciting events in your city.',
    type: 'website',
  },
    generator: 'v0.app'
};

export const viewport: Viewport = {
  themeColor: '#0B0E12',
  userScalable: true,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#0B0E12] text-white`}>
        {children}
      </body>
    </html>
  );
}
