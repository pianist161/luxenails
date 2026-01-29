'use client'

import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface CardProps {
  hover?: boolean
  className?: string
  children?: React.ReactNode
}

export function Card({ className, hover = true, children }: CardProps) {
  if (hover) {
    return (
      <motion.div
        whileHover={{ y: -4 }}
        className={cn(
          'bg-white rounded-2xl overflow-hidden shadow-sm transition-shadow duration-300 hover:shadow-lg',
          className
        )}
      >
        {children}
      </motion.div>
    )
  }
  
  return (
    <div
      className={cn(
        'bg-white rounded-2xl overflow-hidden shadow-sm',
        className
      )}
    >
      {children}
    </div>
  )
}

export function CardImage({ className, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <div className="aspect-[4/5] overflow-hidden">
      <img
        className={cn('w-full h-full object-cover transition-transform duration-500 hover:scale-105', className)}
        {...props}
      />
    </div>
  )
}

export function CardContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('p-6', className)} {...props}>
      {children}
    </div>
  )
}

export function CardTitle({ className, children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className={cn('font-display text-xl text-charcoal-900 mb-2', className)} {...props}>
      {children}
    </h3>
  )
}

export function CardDescription({ className, children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('text-sm text-charcoal-500 leading-relaxed', className)} {...props}>
      {children}
    </p>
  )
}
