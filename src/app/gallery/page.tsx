import { Metadata } from 'next'
import { GalleryGrid } from '@/components/gallery'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Browse our portfolio of stunning nail designs, from elegant manicures to intricate nail art. Get inspired for your next visit to Luxe Nails Studio.',
}

export default function GalleryPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-nude-600 text-sm font-medium tracking-[0.15em] uppercase mb-4 block">
            Our Work
          </span>
          <h1 className="heading-section mb-4">Gallery</h1>
          <p className="text-body max-w-2xl mx-auto">
            Explore our portfolio of stunning nail designs. From minimalist elegance 
            to bold artistic expressions, find inspiration for your next look.
          </p>
        </div>

        {/* Gallery */}
        <GalleryGrid />
      </div>
    </div>
  )
}
