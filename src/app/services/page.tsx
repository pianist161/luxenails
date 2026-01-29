import { Metadata } from 'next'
import Link from 'next/link'
import { services } from '@/lib/data'
import { formatPrice, formatDuration } from '@/lib/utils'
import { Button } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Services & Pricing',
  description: 'Explore our full menu of nail services including manicures, pedicures, nail art, and extensions. View pricing and book your appointment.',
}

const categoryInfo = {
  manicure: {
    title: 'Manicure',
    description: 'Professional nail care for beautiful, healthy hands.',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80',
  },
  pedicure: {
    title: 'Pedicure',
    description: 'Relaxing treatments for pampered, refreshed feet.',
    image: 'https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=600&q=80',
  },
  'nail-art': {
    title: 'Nail Art',
    description: 'Express yourself with custom artistic designs.',
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=600&q=80',
  },
  extensions: {
    title: 'Extensions',
    description: 'Add length and strength with professional extensions.',
    image: 'https://images.unsplash.com/photo-1610992015732-2449b0dd2b8f?w=600&q=80',
  },
}

type CategoryKey = keyof typeof categoryInfo

export default function ServicesPage() {
  const groupedServices = services.reduce((acc, service) => {
    if (!acc[service.category]) {
      acc[service.category] = []
    }
    acc[service.category].push(service)
    return acc
  }, {} as Record<string, typeof services>)

  return (
    <div className="pt-28 pb-20">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-nude-600 text-sm font-medium tracking-[0.15em] uppercase mb-4 block">
            What We Offer
          </span>
          <h1 className="heading-section mb-4">Services & Pricing</h1>
          <p className="text-body max-w-2xl mx-auto">
            From classic care to artistic expression, discover our full range of 
            premium nail services. All prices are per service; add-ons available.
          </p>
        </div>

        {/* Service Categories */}
        <div className="space-y-20">
          {(Object.keys(categoryInfo) as CategoryKey[]).map((categoryKey) => {
            const category = categoryInfo[categoryKey]
            const categoryServices = groupedServices[categoryKey] || []

            return (
              <section key={categoryKey} id={categoryKey} className="scroll-mt-24">
                <div className="grid lg:grid-cols-3 gap-8 mb-8">
                  {/* Category Header */}
                  <div className="lg:col-span-1">
                    <div className="sticky top-28">
                      <div className="aspect-[3/2] rounded-2xl overflow-hidden mb-6">
                        <img
                          src={category.image}
                          alt={category.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h2 className="font-display text-2xl text-charcoal-900 mb-2">
                        {category.title}
                      </h2>
                      <p className="text-charcoal-500">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  {/* Services List */}
                  <div className="lg:col-span-2">
                    <div className="space-y-4">
                      {categoryServices.map((service) => (
                        <div
                          key={service.id}
                          className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                            <div className="flex-1">
                              <h3 className="font-medium text-charcoal-900 text-lg mb-1">
                                {service.name}
                              </h3>
                              <p className="text-charcoal-500 text-sm mb-3">
                                {service.description}
                              </p>
                              <span className="text-xs text-charcoal-400 bg-cream-100 px-2 py-1 rounded-full">
                                {formatDuration(service.duration)}
                              </span>
                            </div>
                            <div className="flex items-center gap-4 sm:flex-col sm:items-end">
                              <span className="text-xl font-medium text-nude-600">
                                {formatPrice(service.price)}
                              </span>
                              <Link href={`/booking?service=${service.id}`}>
                                <Button variant="outline" size="sm">
                                  Book
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )
          })}
        </div>

        {/* CTA */}
        <div className="mt-20 text-center bg-cream-100 rounded-3xl p-12">
          <h3 className="font-display text-2xl text-charcoal-900 mb-4">
            Ready to Book Your Appointment?
          </h3>
          <p className="text-charcoal-500 mb-6 max-w-lg mx-auto">
            Can&apos;t decide? Our team will help you choose the perfect service 
            for your needs during your consultation.
          </p>
          <Link href="/booking">
            <Button size="lg">Book Now</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
