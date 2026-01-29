import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { LocalBusinessJsonLd, WebsiteJsonLd } from '@/components/seo'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://luxenails.chicago'),
  title: {
    default: 'Luxe Nails Studio | Premium Nail Art in Chicago',
    template: '%s | Luxe Nails Studio',
  },
  description: 'Experience luxury nail care in the heart of Chicago. Specializing in nail art, manicures, pedicures, and extensions. Book your appointment today.',
  keywords: ['nail salon chicago', 'nail art', 'manicure', 'pedicure', 'nail extensions', 'luxury nails'],
  authors: [{ name: 'Luxe Nails Studio' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://luxenails.chicago',
    siteName: 'Luxe Nails Studio',
    title: 'Luxe Nails Studio | Premium Nail Art in Chicago',
    description: 'Experience luxury nail care in the heart of Chicago.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Luxe Nails Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Luxe Nails Studio | Premium Nail Art in Chicago',
    description: 'Experience luxury nail care in the heart of Chicago.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <LocalBusinessJsonLd />
        <WebsiteJsonLd />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
