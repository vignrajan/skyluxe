'use client'
// src/components/layout/Navbar.tsx

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { GlowButton } from '@/components/shared/GlowButton'
import { CREATOR_CONFIG } from '@/constants/creator-config'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '#about' },
  { label: 'Social', href: '#social' },
]

interface NavbarProps {
  name?: string
  ctaUrl?: string
}

export function Navbar({ name, ctaUrl }: NavbarProps = {}) {
  const displayName = name ?? CREATOR_CONFIG.name
  const displayCtaUrl = ctaUrl ?? CREATOR_CONFIG.onlyfansUrl
  const { isScrolled } = useScrollProgress(60)
  const [menuOpen, setMenuOpen] = useState(false)

  // Close mobile menu on resize
  useEffect(() => {
    const close = () => setMenuOpen(false)
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [])

  return (
    <>
      <motion.nav
        animate={isScrolled ? 'scrolled' : 'top'}
        variants={{
          top: {
            backgroundColor: 'rgba(0,0,0,0)',
            borderBottomColor: 'rgba(255,255,255,0)',
          },
          scrolled: {
            backgroundColor: 'rgba(0,0,0,0.75)',
            borderBottomColor: 'rgba(255,255,255,0.06)',
          },
        }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-[20px]"
        style={{ WebkitBackdropFilter: 'blur(20px)' }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="font-serif text-2xl font-light tracking-[0.08em] text-white"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            {displayName}
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-xs tracking-[0.2em] uppercase text-[#A0A0A0] transition-colors duration-200 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#FF2D78] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <GlowButton href={displayCtaUrl} external size="sm" variant="primary">
              VIP Access
            </GlowButton>
          </div>

          {/* Mobile hamburger */}
          <button
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)] text-white md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-black/95 backdrop-blur-[20px] md:hidden"
          >
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-col items-center gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 + 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-serif text-4xl font-light text-white hover:text-[#FF2D78] transition-colors"
                    style={{ fontFamily: 'var(--font-cormorant)' }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-4"
              >
                <GlowButton
                  href={displayCtaUrl}
                  external
                  onClick={() => setMenuOpen(false)}
                >
                  VIP Access
                </GlowButton>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
