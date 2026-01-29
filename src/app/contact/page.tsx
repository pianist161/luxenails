import { Metadata } from 'next'
import Link from 'next/link'
import { ContactForm, Map } from '@/components/contact'
import { studioInfo } from '@/lib/data'
import { Button } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Luxe Nails Studio. Visit us in Chicago or send us a message. We\'d love to hear from you!',
}

const contactMethods = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Visit Us',
    content: [studioInfo.address, studioInfo.city],
    action: {
      label: 'Get Directions',
      href: `https://maps.google.com/?q=${encodeURIComponent(`${studioInfo.address}, ${studioInfo.city}`)}`,
    },
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    title: 'Call Us',
    content: [studioInfo.phone],
    action: {
      label: 'Call Now',
      href: `tel:${studioInfo.phone}`,
    },
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Email Us',
    content: [studioInfo.email],
    action: {
      label: 'Send Email',
      href: `mailto:${studioInfo.email}`,
    },
  },
]

export default function ContactPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-nude-600 text-sm font-medium tracking-[0.15em] uppercase mb-4 block">
            Get in Touch
          </span>
          <h1 className="heading-section mb-4">Contact Us</h1>
          <p className="text-body max-w-2xl mx-auto">
            We&apos;d love to hear from you! Whether you have a question about our services, 
            want to book an appointment, or just want to say hello.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {contactMethods.map((method) => (
            <div
              key={method.title}
              className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-nude-100 rounded-full flex items-center justify-center mx-auto mb-4 text-nude-600">
                {method.icon}
              </div>
              <h3 className="font-medium text-charcoal-900 mb-2">{method.title}</h3>
              {method.content.map((line, i) => (
                <p key={i} className="text-charcoal-500 text-sm">
                  {line}
                </p>
              ))}
              <a
                href={method.action.href}
                target={method.action.href.startsWith('http') ? '_blank' : undefined}
                rel={method.action.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="inline-block mt-4 text-sm font-medium text-nude-600 hover:text-nude-700 transition-colors"
              >
                {method.action.label} →
              </a>
            </div>
          ))}
        </div>

        {/* Map and Form */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Map */}
          <div className="order-2 lg:order-1">
            <Map />
          </div>

          {/* Contact Form */}
          <div className="order-1 lg:order-2 bg-white rounded-2xl p-8 shadow-sm">
            <h2 className="font-display text-2xl text-charcoal-900 mb-6">
              Send Us a Message
            </h2>
            <ContactForm />
          </div>
        </div>

        {/* Hours */}
        <div className="bg-cream-100 rounded-3xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="font-display text-2xl text-charcoal-900 mb-4">
                Hours of Operation
              </h2>
              <p className="text-charcoal-500 mb-6">
                We&apos;re open 7 days a week to accommodate your schedule. 
                Walk-ins are welcome, but we recommend booking in advance.
              </p>
              <Link href="/booking">
                <Button>Book Appointment</Button>
              </Link>
            </div>
            <div className="bg-white rounded-xl p-6">
              <div className="space-y-3">
                {Object.entries(studioInfo.hours).map(([day, hours]) => (
                  <div key={day} className="flex justify-between text-sm">
                    <span className="text-charcoal-600 capitalize">{day}</span>
                    <span className="text-charcoal-900 font-medium">{hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
