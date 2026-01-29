# Luxe Nails Studio - Chicago

A modern, neo-minimalist website for a premium nail studio in Chicago, built with Next.js 14.

## Features

- **Neo-Minimalist Design**: Clean, elegant aesthetic with subtle animations
- **Responsive**: Fully mobile-optimized with smooth transitions
- **Online Booking**: Multi-step booking form with service selection
- **Gallery**: Masonry grid with category filtering and lightbox
- **Reviews**: Carousel and grid layouts for client testimonials
- **SEO Optimized**: Schema.org markup, sitemap, and meta tags
- **Performance**: Optimized images and lazy loading

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod validation
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── services/          # Services & pricing
│   ├── gallery/           # Portfolio gallery
│   ├── booking/           # Online booking
│   ├── reviews/           # Client testimonials
│   └── contact/           # Contact & location
├── components/
│   ├── ui/                # Base UI components
│   ├── layout/            # Header, Footer
│   ├── sections/          # Page sections
│   ├── gallery/           # Gallery components
│   ├── booking/           # Booking form
│   ├── reviews/           # Review components
│   ├── contact/           # Contact components
│   └── seo/               # JSON-LD structured data
└── lib/
    ├── utils.ts           # Utility functions
    └── data.ts            # Static data (services, reviews, etc.)
```

## Customization

### Colors

Edit the color palette in `tailwind.config.ts`:

- `cream` - Background tones
- `nude` - Accent color
- `sage` - Success/secondary
- `charcoal` - Text colors

### Content

Update studio information in `src/lib/data.ts`:

- Services and pricing
- Gallery images
- Client reviews
- Contact information

### Images

Replace placeholder images with your own photos. The site uses Unsplash images by default.

## Deployment

The site is ready for deployment on Vercel:

```bash
npm run build
```

Or deploy directly from GitHub with Vercel's git integration.

## License

MIT
