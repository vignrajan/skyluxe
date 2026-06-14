'use client'
// src/components/shared/AnimatedSection.tsx
// Scroll-triggered animation wrapper using Framer Motion useInView

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { cn } from '@/lib/utils'

type AnimationVariant = 'fadeInUp' | 'fadeIn' | 'fadeInLeft' | 'fadeInRight' | 'scaleIn'

interface AnimatedSectionProps {
  children: React.ReactNode
  className?: string
  id?: string
  /** Animation style */
  variant?: AnimationVariant
  /** Delay before animation starts (seconds) */
  delay?: number
  /** Animation duration (seconds) */
  duration?: number
  /** Fire once only (don't replay on re-scroll) */
  once?: boolean
  /** Render as a different element */
  as?: 'section' | 'div' | 'article' | 'header' | 'footer'
}

const variants = {
  fadeInUp: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  fadeInLeft: {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0 },
  },
  fadeInRight: {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0 },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1 },
  },
} as const

export function AnimatedSection({
  children,
  className,
  id,
  variant = 'fadeInUp',
  delay = 0,
  duration = 1.2,
  once = true,
  as = 'section',
}: AnimatedSectionProps) {
  const ref = useRef<HTMLElement>(null)
  // margin removed — useInView rootMargin typing differs by Framer version; use amount instead
  const isInView = useInView(ref, { once, amount: 0.1 })

  const MotionTag = motion[as] as typeof motion.section

  return (
    <MotionTag
      ref={ref}
      id={id}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants[variant]}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={cn(className)}
    >
      {children}
    </MotionTag>
  )
}
