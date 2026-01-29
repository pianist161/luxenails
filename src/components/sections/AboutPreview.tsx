'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui'

const features = [
  {
    title: 'Premium Products',
    description: 'We use only top-tier, cruelty-free nail products for lasting results.',
  },
  {
    title: 'Expert Technicians',
    description: 'Our team brings years of experience and continuous training.',
  },
  {
    title: 'Serene Environment',
    description: 'Relax in our minimalist, tranquil space designed for your comfort.',
  },
  {
    title: 'Personalized Care',
    description: 'Every treatment is tailored to your individual style and needs.',
  },
]

export function AboutPreview() {
  return (
    <section className="section-padding">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80"
                  alt="Nail salon interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80"
                  alt="Manicure process"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="pt-8 space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=400&q=80"
                  alt="Nail art design"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=400&q=80"
                  alt="Pedicure treatment"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-nude-600 text-sm font-medium tracking-[0.15em] uppercase mb-4 block">
              About Us
            </span>
            <h2 className="heading-section mb-6">
              Crafting Beauty with
              <br />Precision & Care
            </h2>
            <p className="text-body mb-8">
              Located in the heart of Chicago&apos;s Magnificent Mile, Luxe Nails Studio 
              offers an elevated nail care experience. Our neo-minimalist space provides 
              the perfect backdrop for relaxation and transformation.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-4 bg-cream-100 rounded-xl"
                >
                  <h4 className="font-medium text-charcoal-900 mb-1">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-charcoal-500">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <Link href="/booking">
              <Button>Experience the Difference</Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
