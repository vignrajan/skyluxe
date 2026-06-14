'use client'
// src/components/shared/GlowButton.tsx

import { motion } from 'framer-motion'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import type { ComponentPropsWithoutRef } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'gold'
type ButtonSize = 'sm' | 'md' | 'lg'

interface GlowButtonProps {
  children: React.ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
  external?: boolean
  onClick?: () => void
  disabled?: boolean
  loading?: boolean
  className?: string
  type?: ComponentPropsWithoutRef<'button'>['type']
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    'bg-[linear-gradient(135deg,#FF2D78_0%,#9B30FF_100%)]',
    'text-white',
    'shadow-[0_0_30px_rgba(255,45,120,0.35)]',
    'hover:shadow-[0_0_50px_rgba(255,45,120,0.55)]',
    'hover:brightness-110',
  ].join(' '),

  secondary: [
    'border border-[rgba(155,48,255,0.5)]',
    'bg-[rgba(155,48,255,0.08)]',
    'text-white',
    'hover:bg-[rgba(155,48,255,0.15)]',
    'hover:border-[rgba(155,48,255,0.8)]',
    'hover:shadow-[0_0_30px_rgba(155,48,255,0.2)]',
  ].join(' '),

  ghost: [
    'text-[#FF2D78]',
    'hover:text-white',
    'relative',
    'after:absolute after:bottom-0 after:left-0 after:h-px after:w-0',
    'after:bg-[#FF2D78] after:transition-all after:duration-300',
    'hover:after:w-full',
  ].join(' '),

  gold: [
    'border border-[rgba(201,168,76,0.6)]',
    'bg-[rgba(201,168,76,0.1)]',
    'text-[#C9A84C]',
    'hover:bg-[rgba(201,168,76,0.2)]',
    'hover:shadow-[0_0_30px_rgba(201,168,76,0.3)]',
    'hover:border-[rgba(201,168,76,0.9)]',
  ].join(' '),
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-5 py-2 text-xs tracking-[0.15em]',
  md: 'px-8 py-3.5 text-xs tracking-[0.2em]',
  lg: 'px-10 py-4 text-sm tracking-[0.2em]',
}

export function GlowButton({
  children,
  variant = 'primary',
  size = 'md',
  href,
  external = false,
  onClick,
  disabled = false,
  loading = false,
  className,
  type = 'button',
}: GlowButtonProps) {
  const baseClasses = cn(
    'inline-flex items-center justify-center gap-2',
    'rounded-full font-sans font-medium uppercase',
    'transition-all duration-300 cursor-pointer select-none',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    variantStyles[variant],
    sizeStyles[size],
    className
  )

  const content = (
    <motion.span
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.97 } : {}}
      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
      className="inline-flex items-center gap-2"
    >
      {loading ? (
        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
      ) : null}
      {children}
    </motion.span>
  )

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClasses}
        >
          {content}
        </a>
      )
    }
    return (
      <Link href={href} className={baseClasses}>
        {content}
      </Link>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={baseClasses}
    >
      {content}
    </button>
  )
}
