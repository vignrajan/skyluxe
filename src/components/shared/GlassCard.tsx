'use client'
// src/components/shared/GlassCard.tsx

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { ComponentPropsWithoutRef } from 'react'

type GlowVariant = 'pink' | 'purple' | 'gold' | 'none'
type SizeVariant = 'sm' | 'md' | 'lg'

interface GlassCardProps extends ComponentPropsWithoutRef<'div'> {
  /** Enable hover glow effect */
  hover?: boolean
  /** Glow accent color on hover */
  glow?: GlowVariant
  /** Internal padding size */
  size?: SizeVariant
  /** Use motion.div (enables Framer Motion props via wrapper) */
  animated?: boolean
  /** Render as a different element */
  as?: 'div' | 'section' | 'article'
}

const glowClasses: Record<GlowVariant, string> = {
  pink:   'hover:border-[rgba(255,45,120,0.3)] hover:shadow-[0_0_40px_rgba(255,45,120,0.12)] hover:bg-[rgba(255,255,255,0.07)]',
  purple: 'hover:border-[rgba(155,48,255,0.3)] hover:shadow-[0_0_40px_rgba(155,48,255,0.12)] hover:bg-[rgba(255,255,255,0.07)]',
  gold:   'hover:border-[rgba(201,168,76,0.4)] hover:shadow-[0_0_40px_rgba(201,168,76,0.15)] hover:bg-[rgba(255,255,255,0.07)]',
  none:   '',
}

const sizeClasses: Record<SizeVariant, string> = {
  sm: 'p-5',
  md: 'p-8',
  lg: 'p-10',
}

export function GlassCard({
  children,
  className,
  hover = true,
  glow = 'none',
  size = 'md',
  animated = false,
  as: Tag = 'div',
  ...props
}: GlassCardProps) {
  const classes = cn(
    // Base glass
    'rounded-[20px]',
    'border border-[rgba(255,255,255,0.08)]',
    'bg-[rgba(255,255,255,0.04)]',
    'backdrop-blur-[20px]',
    'transition-all duration-300',
    // Hover glow
    hover && glowClasses[glow],
    // Size
    sizeClasses[size],
    className
  )

  if (animated) {
    return (
      <motion.div className={classes} {...(props as object)}>
        {children}
      </motion.div>
    )
  }

  return (
    <Tag className={classes} {...props}>
      {children}
    </Tag>
  )
}
