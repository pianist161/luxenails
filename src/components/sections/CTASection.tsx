'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui'

export function CTASection() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-charcoal-900/85" />
      </div>

      {/* Content */}
      <div className="container-narrow relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-display text-display-md md:text-display-lg text-cream-50 mb-6">
            Ready to Elevate
            <br />
            Your Nail Game?
          </h2>
          <p className="text-cream-300 text-lg mb-10 max-w-xl mx-auto">
            Book your appointment today and experience the Luxe Nails difference. 
            New clients receive 15% off their first visit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button size="lg" variant="secondary">
                Book Appointment
              </Button>
            </Link>
            <Link href="/contact">
              <Button 
                size="lg" 
                className="border-2 border-cream-300 text-cream-50 bg-transparent hover:bg-cream-50 hover:text-charcoal-900"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
