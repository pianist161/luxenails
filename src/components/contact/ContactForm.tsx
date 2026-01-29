'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Button, Input, Textarea } from '@/components/ui'

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  subject: z.string().min(2, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    console.log('Contact form submitted:', data)
    setIsLoading(false)
    setIsSubmitted(true)
    reset()
  }

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-sage-50 rounded-2xl p-8 text-center"
      >
        <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-sage-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-display text-xl text-charcoal-900 mb-2">
          Message Sent!
        </h3>
        <p className="text-charcoal-500 mb-6">
          Thank you for reaching out. We&apos;ll get back to you within 24 hours.
        </p>
        <Button variant="outline" onClick={() => setIsSubmitted(false)}>
          Send Another Message
        </Button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <Input
          label="Name"
          {...register('name')}
          error={errors.name?.message}
          placeholder="Your name"
        />
        <Input
          label="Email"
          type="email"
          {...register('email')}
          error={errors.email?.message}
          placeholder="your@email.com"
        />
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <Input
          label="Phone (Optional)"
          type="tel"
          {...register('phone')}
          placeholder="(312) 555-0123"
        />
        <Input
          label="Subject"
          {...register('subject')}
          error={errors.subject?.message}
          placeholder="How can we help?"
        />
      </div>
      <Textarea
        label="Message"
        {...register('message')}
        error={errors.message?.message}
        placeholder="Tell us more about your inquiry..."
        rows={5}
      />
      <Button type="submit" size="lg" className="w-full" isLoading={isLoading}>
        Send Message
      </Button>
    </form>
  )
}
