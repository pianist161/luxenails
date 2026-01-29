import { Metadata } from 'next'
import Link from 'next/link'
import { ReviewCarousel, ReviewGrid } from '@/components/reviews'
import { Button } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Reviews',
  description: 'Read what our clients say about Luxe Nails Studio. Discover why we are rated as one of the best nail salons in Chicago.',
}

export default function ReviewsPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-nude-600 text-sm font-medium tracking-[0.15em] uppercase mb-4 block">
            Testimonials
          </span>
          <h1 className="heading-section mb-4">What Our Clients Say</h1>
          <p className="text-body max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our valued clients 
            have to say about their experience at Luxe Nails Studio.
          </p>
        </div>

        {/* Featured Review Carousel */}
        <div className="mb-20">
          <ReviewCarousel />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {[
            { value: '5.0', label: 'Google Rating' },
            { value: '500+', label: 'Happy Clients' },
            { value: '98%', label: 'Satisfaction Rate' },
            { value: '3+', label: 'Years of Service' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-4xl text-charcoal-900 mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-charcoal-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* All Reviews Grid */}
        <div className="mb-16">
          <h2 className="font-display text-2xl text-charcoal-900 text-center mb-8">
            All Reviews
          </h2>
          <ReviewGrid />
        </div>

        {/* CTA */}
        <div className="text-center bg-cream-100 rounded-3xl p-12">
          <h3 className="font-display text-2xl text-charcoal-900 mb-4">
            Ready to Experience It Yourself?
          </h3>
          <p className="text-charcoal-500 mb-6 max-w-lg mx-auto">
            Join our community of satisfied clients. Book your first appointment 
            today and see why people love Luxe Nails Studio.
          </p>
          <Link href="/booking">
            <Button size="lg">Book Your Appointment</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
