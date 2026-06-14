'use client'
// src/components/layout/Footer.tsx

import Link from 'next/link'
import { motion } from 'framer-motion'
import { SiInstagram, SiTiktok, SiX, SiOnlyfans } from 'react-icons/si'
import { CREATOR_CONFIG } from '@/constants/creator-config'

const NAV_LINKS = [
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '#about' },
  { label: 'Social', href: '#social' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
]

const FOOTER_SOCIALS = [
  { icon: SiInstagram, href: 'https://instagram.com', label: 'Instagram', color: '#E1306C' },
  { icon: SiTiktok, href: 'https://tiktok.com', label: 'TikTok', color: '#69C9D0' },
  { icon: SiX, href: 'https://x.com', label: 'X', color: '#ffffff' },
  { icon: SiOnlyfans, href: CREATOR_CONFIG.onlyfansUrl, label: 'OnlyFans', color: '#00AFF0' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-[rgba(255,255,255,0.05)] bg-[#000000]">
      {/* Top glow line */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(255,45,120,0.2)] to-transparent" />

      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* ── Column 1: Logo + tagline ─────────────────────── */}
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="text-xl font-semibold tracking-tight text-white"
              style={{ letterSpacing: '-0.02em' }}
            >
              {CREATOR_CONFIG.name}
            </Link>
            <p className="text-sm leading-relaxed max-w-[200px]" style={{ color: 'rgba(255,255,255,0.7)' }}>
              {CREATOR_CONFIG.tagline}
            </p>
            <div
              className="h-px w-12"
              style={{ background: 'linear-gradient(90deg, #FF2D78, transparent)' }}
            />
          </div>

          {/* ── Column 2: Links ───────────────────────────────── */}
          <div className="flex flex-col gap-3">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.12em] uppercase" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Navigation
            </p>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium w-fit transition-colors duration-200 hover:text-[#FF2D78]"
                style={{ color: 'rgba(255,255,255,0.7)', letterSpacing: '-0.01em' }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* ── Column 3: Socials ────────────────────────────── */}
          <div className="flex flex-col gap-4">
            <p className="mb-2 text-[10px] tracking-[0.3em] uppercase text-white/50" style={{ fontFamily: 'var(--font-inter)' }}>
              Follow
            </p>
            <div className="flex items-center gap-3">
              {FOOTER_SOCIALS.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ duration: 0.2 }}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.03)] text-white/50 transition-all duration-300 hover:border-[rgba(255,255,255,0.15)] hover:text-white"
                >
                  <social.icon className="h-3.5 w-3.5" />
                </motion.a>
              ))}
            </div>
            <p className="text-xs text-white/40" style={{ fontFamily: 'var(--font-inter)' }}>
              {CREATOR_CONFIG.location}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[rgba(255,255,255,0.04)] pt-8 sm:flex-row">
          <p className="text-[12px] font-medium" style={{ color: 'rgba(255,255,255,0.5)' }}>
            © {year} {CREATOR_CONFIG.name}. All rights reserved.
          </p>
          <p className="text-[12px]" style={{ color: 'rgba(255,255,255,0.45)' }}>
            18+ · Adult Content Platform
          </p>
        </div>
      </div>
    </footer>
  )
}
