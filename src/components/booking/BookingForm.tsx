'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { services } from '@/lib/data'
import { formatPrice, formatDuration, cn } from '@/lib/utils'
import { Button, Input } from '@/components/ui'

const bookingSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  notes: z.string().optional(),
})

type BookingFormData = z.infer<typeof bookingSchema>

const steps = [
  { id: 1, title: 'Service', description: 'Choose your treatment' },
  { id: 2, title: 'Date & Time', description: 'Pick a slot' },
  { id: 3, title: 'Details', description: 'Your information' },
  { id: 4, title: 'Confirm', description: 'Review & book' },
]

const timeSlots = [
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
  '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
]

function generateDates() {
  const dates = []
  const today = new Date()
  for (let i = 1; i <= 14; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    dates.push(date)
  }
  return dates
}

export function BookingForm({ initialService }: { initialService?: string }) {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedService, setSelectedService] = useState<string | null>(initialService || null)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  })

  const dates = generateDates()
  const service = services.find(s => s.id === selectedService)

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return !!selectedService
      case 2:
        return !!selectedDate && !!selectedTime
      case 3:
        return true
      default:
        return false
    }
  }

  const onSubmit = (data: BookingFormData) => {
    console.log('Booking submitted:', {
      ...data,
      service: selectedService,
      date: selectedDate,
      time: selectedTime,
    })
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16"
      >
        <div className="w-20 h-20 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-sage-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="font-display text-2xl text-charcoal-900 mb-4">
          Booking Confirmed!
        </h2>
        <p className="text-charcoal-500 max-w-md mx-auto mb-8">
          Thank you for booking with Luxe Nails Studio. We&apos;ve sent a confirmation 
          email to {getValues('email')} with all the details.
        </p>
        <div className="bg-cream-100 rounded-xl p-6 max-w-md mx-auto">
          <h3 className="font-medium text-charcoal-900 mb-4">Appointment Details</h3>
          <div className="space-y-2 text-sm text-left">
            <div className="flex justify-between">
              <span className="text-charcoal-500">Service:</span>
              <span className="text-charcoal-800">{service?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-charcoal-500">Date:</span>
              <span className="text-charcoal-800">
                {selectedDate?.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-charcoal-500">Time:</span>
              <span className="text-charcoal-800">{selectedTime}</span>
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-12">
        <div className="flex justify-between relative">
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-cream-200">
            <motion.div
              className="h-full bg-charcoal-800"
              initial={{ width: '0%' }}
              animate={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          {steps.map((step) => (
            <div key={step.id} className="relative z-10 flex flex-col items-center">
              <div
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors',
                  currentStep >= step.id
                    ? 'bg-charcoal-800 text-cream-50'
                    : 'bg-cream-200 text-charcoal-400'
                )}
              >
                {currentStep > step.id ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  step.id
                )}
              </div>
              <div className="mt-2 text-center hidden sm:block">
                <p className={cn(
                  'text-sm font-medium',
                  currentStep >= step.id ? 'text-charcoal-900' : 'text-charcoal-400'
                )}>
                  {step.title}
                </p>
                <p className="text-xs text-charcoal-400">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {/* Step 1: Service Selection */}
          {currentStep === 1 && (
            <div>
              <h2 className="font-display text-2xl text-charcoal-900 mb-6">
                Choose Your Service
              </h2>
              <div className="grid gap-3">
                {services.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedService(s.id)}
                    className={cn(
                      'p-4 rounded-xl border-2 text-left transition-all',
                      selectedService === s.id
                        ? 'border-charcoal-800 bg-cream-100'
                        : 'border-cream-200 hover:border-cream-300'
                    )}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-charcoal-900">{s.name}</h3>
                        <p className="text-sm text-charcoal-500 mt-1">{s.description}</p>
                        <span className="text-xs text-charcoal-400 mt-2 inline-block">
                          {formatDuration(s.duration)}
                        </span>
                      </div>
                      <span className="text-lg font-medium text-nude-600">
                        {formatPrice(s.price)}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {currentStep === 2 && (
            <div>
              <h2 className="font-display text-2xl text-charcoal-900 mb-6">
                Select Date & Time
              </h2>
              
              <div className="mb-8">
                <h3 className="font-medium text-charcoal-800 mb-4">Available Dates</h3>
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {dates.map((date) => (
                    <button
                      key={date.toISOString()}
                      onClick={() => setSelectedDate(date)}
                      className={cn(
                        'flex-shrink-0 w-20 py-4 rounded-xl border-2 text-center transition-all',
                        selectedDate?.toDateString() === date.toDateString()
                          ? 'border-charcoal-800 bg-cream-100'
                          : 'border-cream-200 hover:border-cream-300'
                      )}
                    >
                      <p className="text-xs text-charcoal-400 uppercase">
                        {date.toLocaleDateString('en-US', { weekday: 'short' })}
                      </p>
                      <p className="text-xl font-medium text-charcoal-900">
                        {date.getDate()}
                      </p>
                      <p className="text-xs text-charcoal-500">
                        {date.toLocaleDateString('en-US', { month: 'short' })}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-medium text-charcoal-800 mb-4">Available Times</h3>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={cn(
                        'py-3 rounded-lg border-2 text-sm font-medium transition-all',
                        selectedTime === time
                          ? 'border-charcoal-800 bg-cream-100 text-charcoal-900'
                          : 'border-cream-200 text-charcoal-600 hover:border-cream-300'
                      )}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Contact Details */}
          {currentStep === 3 && (
            <div>
              <h2 className="font-display text-2xl text-charcoal-900 mb-6">
                Your Details
              </h2>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input
                    label="First Name"
                    {...register('firstName')}
                    error={errors.firstName?.message}
                    placeholder="Jane"
                  />
                  <Input
                    label="Last Name"
                    {...register('lastName')}
                    error={errors.lastName?.message}
                    placeholder="Doe"
                  />
                </div>
                <Input
                  label="Email"
                  type="email"
                  {...register('email')}
                  error={errors.email?.message}
                  placeholder="jane@example.com"
                />
                <Input
                  label="Phone"
                  type="tel"
                  {...register('phone')}
                  error={errors.phone?.message}
                  placeholder="(312) 555-0123"
                />
                <div>
                  <label className="block text-sm font-medium text-charcoal-700 mb-2">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    {...register('notes')}
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg border border-charcoal-200 bg-white text-charcoal-800 placeholder:text-charcoal-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-nude-400 focus:border-transparent resize-none"
                    placeholder="Any special requests or notes for your appointment..."
                  />
                </div>
              </form>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {currentStep === 4 && (
            <div>
              <h2 className="font-display text-2xl text-charcoal-900 mb-6">
                Review Your Booking
              </h2>
              <div className="bg-cream-100 rounded-2xl p-6 space-y-6">
                <div className="border-b border-cream-300 pb-4">
                  <h3 className="text-sm font-medium text-charcoal-500 mb-2">Service</h3>
                  <p className="text-lg text-charcoal-900">{service?.name}</p>
                  <p className="text-sm text-charcoal-500">{service?.description}</p>
                </div>
                <div className="border-b border-cream-300 pb-4">
                  <h3 className="text-sm font-medium text-charcoal-500 mb-2">Date & Time</h3>
                  <p className="text-lg text-charcoal-900">
                    {selectedDate?.toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      month: 'long', 
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                  <p className="text-charcoal-600">{selectedTime}</p>
                </div>
                <div className="border-b border-cream-300 pb-4">
                  <h3 className="text-sm font-medium text-charcoal-500 mb-2">Contact</h3>
                  <p className="text-charcoal-900">
                    {getValues('firstName')} {getValues('lastName')}
                  </p>
                  <p className="text-charcoal-600">{getValues('email')}</p>
                  <p className="text-charcoal-600">{getValues('phone')}</p>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-charcoal-500">Total</span>
                  <span className="text-2xl font-display text-charcoal-900">
                    {formatPrice(service?.price || 0)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between mt-8 pt-6 border-t border-cream-200">
        <Button
          variant="ghost"
          onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
          disabled={currentStep === 1}
        >
          Back
        </Button>
        {currentStep < 4 ? (
          <Button
            onClick={() => setCurrentStep((prev) => prev + 1)}
            disabled={!canProceed()}
          >
            Continue
          </Button>
        ) : (
          <Button onClick={handleSubmit(onSubmit)}>
            Confirm Booking
          </Button>
        )}
      </div>
    </div>
  )
}
