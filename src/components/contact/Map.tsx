'use client'

import { studioInfo } from '@/lib/data'

export function Map() {
  // Using an iframe embed for Google Maps (no API key required)
  const address = encodeURIComponent(`${studioInfo.address}, ${studioInfo.city}`)
  
  return (
    <div className="relative w-full h-full min-h-[400px] rounded-2xl overflow-hidden bg-cream-200">
      <iframe
        src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${address}`}
        width="100%"
        height="100%"
        style={{ border: 0, position: 'absolute', inset: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Luxe Nails Studio Location"
      />
      
      {/* Fallback/placeholder if iframe doesn't load */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center">
          <div className="w-16 h-16 bg-nude-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-nude-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <p className="text-charcoal-500 text-sm">Loading map...</p>
        </div>
      </div>
    </div>
  )
}
