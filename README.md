# EvenOrbit - Event Discovery Platform

A modern, dark-mode event discovery platform built with Next.js, React, and Tailwind CSS. Discover live events after dark with a neon-glow glassmorphic UI.

## Features

- 🎪 **Browse Events**: Explore thousands of events across multiple categories
- 🔍 **Advanced Search & Filters**: Filter by category, price, date, and location
- 📌 **Bookmark System**: Save your favorite events with persistent storage (localStorage)
- 🎟️ **Ticket Management**: Counter component with min/max constraints and price calculation
- 🎨 **Create Events**: Submit new events with rich previews
- 📱 **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- ✨ **Smooth Animations**: Glassmorphism effects and neon glow interactions
- 🌙 **Dark Mode Default**: Optimized for nighttime event discovery

## Tech Stack

- **Framework**: Next.js 15+ with App Router
- **Styling**: Tailwind CSS v4 with custom theme tokens
- **State Management**: React Hooks + Context API
- **Persistence**: localStorage for bookmarks
- **UI Components**: shadcn/ui
- **Typography**: Space Grotesk (headings), Inter (body), Sora (labels)

## Project Structure

\`\`\`
/app
  /events
    /[id]
      page.tsx          # Event detail page
    page.tsx            # Events listing page
  /create
    page.tsx            # Create event form
  /bookmarks
    page.tsx            # Saved bookmarks
  layout.tsx            # Root layout
  page.tsx              # Home page
  globals.css           # Theme and global styles

/components
  ├── navbar.tsx
  ├── hero.tsx
  ├── search-bar.tsx
  ├── filter-bar.tsx
  ├── event-card.tsx
  ├── featured-carousel.tsx
  ├── trending-categories.tsx
  ├── ticket-counter.tsx
  ├── footer.tsx
  └── /ui              # shadcn UI components

/hooks
  └── use-bookmarks.ts  # Bookmark persistence hook

/data
  └── events.ts        # Mock event data

/types
  └── event.ts         # TypeScript interfaces

/lib
  └── utils.ts         # Utility functions
\`\`\`

## Getting Started

### Install

Clone and install using the shadcn CLI:

\`\`\`bash
npx shadcn-cli@latest init -d
\`\`\`

Or install manually:

\`\`\`bash
npm install
# or
yarn install
\`\`\`

### Run Development Server

\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Color Palette

- **Background**: #0B0E12 (deep dark)
- **Surface**: #12161E (elevated surfaces)
- **Neon Cyan**: #3AAFFF (primary accent)
- **Neon Purple**: #A25CFF (secondary accent)
- **Neon Pink**: #FF006E (accent)
- **Neon Lime**: #39FF14 (accent)
- **Text Primary**: #FFFFFF
- **Text Secondary**: #A0A0A0

## Customization

### Update Colors

Edit `/app/globals.css` to modify the theme:

\`\`\`css
--color-neon-cyan: #3AAFFF;
--color-neon-purple: #A25CFF;
--color-text-primary: #FFFFFF;
\`\`\`

### Add Events

Add new events to `/data/events.ts`:

\`\`\`typescript
{
  id: 13,
  title: "Your Event",
  category: "Technology",
  price: 0,
  location: "City Name",
  date: "2026-01-20",
  organizer: "Your Org",
  maxTickets: 500,
  image: "/path/to/image.jpg",
  description: "Event description"
}
\`\`\`

### Create Event Form

The create event form is in `/app/create/page.tsx`. Currently, new events are added to the mock data array. In production, connect to a backend API.

## Features in Detail

### Search & Filters
- Keyword search across event titles and organizers
- Category filtering
- Price range filtering
- Date picker integration

### Bookmark System
- Click the bookmark icon on event cards
- View all bookmarks at `/bookmarks`
- Persistent storage using localStorage
- Real-time sync across tabs

### Ticket Counter
- Increment/decrement with min/max constraints
- Live price calculation
- Available ticket count display
- Disabled states for boundaries

## Accessibility

- Semantic HTML elements
- ARIA labels on interactive components
- Keyboard navigation support
- Color contrast meets WCAG AA standards
- Screen reader friendly

## Performance

- Image lazy loading with Next.js Image component
- CSS animations for smooth transitions
- Responsive design with mobile-first approach
- Efficient filtering and sorting algorithms

## Tagline

**EvenOrbit — Discover Live Events After Dark**

Explore the vibrant nightlife of events happening around you. From tech conferences to music festivals, sports events to business networking—EvenOrbit is your gateway to unforgettable experiences under the stars.

## License

MIT
