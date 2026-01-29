import { Metadata } from 'next'
import { Suspense } from 'react'
import { BookingForm } from '@/components/booking'

export const metadata: Metadata = {
  title: 'Book Appointment',
  description: 'Book your nail appointment at Luxe Nails Studio. Choose your service, pick a time, and confirm your booking in just a few steps.',
}

function BookingContent({ searchParams }: { searchParams: { service?: string } }) {
  return <BookingForm initialService={searchParams.service} />
}

export default function BookingPage({
  searchParams,
}: {
  searchParams: { service?: string }
}) {
  return (
    <div className="pt-28 pb-20">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-nude-600 text-sm font-medium tracking-[0.15em] uppercase mb-4 block">
            Book Online
          </span>
          <h1 className="heading-section mb-4">Schedule Your Visit</h1>
          <p className="text-body max-w-2xl mx-auto">
            Book your appointment in just a few clicks. Choose your preferred 
            service, date, and time, and we&apos;ll take care of the rest.
          </p>
        </div>

        {/* Booking Form */}
        <Suspense fallback={<div className="text-center py-12">Loading...</div>}>
          <BookingContent searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  )
}
