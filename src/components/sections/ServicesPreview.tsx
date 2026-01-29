'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button, Card, CardContent, CardTitle, CardDescription } from '@/components/ui'
import { formatPrice, formatDuration } from '@/lib/utils'

const featuredServices = [
  {
    id: 'gel-manicure',
    name: 'Gel Manicure',
    description: 'Long-lasting gel polish with chip-resistant shine for up to 3 weeks.',
    price: 55,
    duration: 45,
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80',
  },
  {
    id: 'luxury-pedicure',
    name: 'Luxury Spa Pedicure',
    description: 'Ultimate relaxation with hot stone massage, paraffin treatment, and more.',
    price: 95,
    duration: 75,
    image: 'https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=400&q=80',
  },
  {
    id: 'custom-art',
    name: 'Custom Nail Art',
    description: 'Hand-painted designs, ombre, marble, or chrome effects.',
    price: 35,
    duration: 30,
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=400&q=80',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

export function ServicesPreview() {
  return (
    <section className="section-padding bg-cream-100">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-nude-600 text-sm font-medium tracking-[0.15em] uppercase mb-4 block">
            Our Services
          </span>
          <h2 className="heading-section mb-4">Popular Treatments</h2>
          <p className="text-body max-w-2xl mx-auto">
            From classic manicures to intricate nail art, we offer a full range 
            of premium nail services tailored to your preferences.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featuredServices.map((service) => (
            <motion.div key={service.id} variants={itemVariants}>
              <Card className="h-full">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <CardContent>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle>{service.name}</CardTitle>
                    <span className="text-nude-600 font-medium">
                      {formatPrice(service.price)}
                    </span>
                  </div>
                  <CardDescription className="mb-4">
                    {service.description}
                  </CardDescription>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-charcoal-400">
                      {formatDuration(service.duration)}
                    </span>
                    <Link href="/booking">
                      <Button variant="ghost" size="sm">Book Now</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link href="/services">
            <Button variant="outline">View All Services</Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
