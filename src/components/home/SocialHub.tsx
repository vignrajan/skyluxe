'use client'
// src/components/home/SocialHub.tsx

import { useState, type ElementType } from 'react'
import { motion } from 'framer-motion'
import {
  SiInstagram,
  SiTiktok,
  SiX,
  SiOnlyfans,
  SiReddit,
  SiTelegram,
  SiSnapchat,
  SiYoutube,
} from 'react-icons/si'
import { FaFire } from 'react-icons/fa'

import { staggerContainer, staggerItem } from '@/animations/tokens'
import type { PublicSocialLink } from '@/lib/public-profile'

// Static metadata — icons and display info per platform
const PLATFORM_META: Record<string, {
  label: string
  icon: ElementType
  glowColor: string
  glowRgb: string
  borderOnly?: boolean
}> = {
  instagram: { label: 'Instagram',   icon: SiInstagram, glowColor: '#E1306C', glowRgb: '225,48,108' },
  tiktok:    { label: 'TikTok',      icon: SiTiktok,    glowColor: '#69C9D0', glowRgb: '105,201,208' },
  twitter:   { label: 'Twitter / X', icon: SiX,         glowColor: '#1DA1F2', glowRgb: '29,161,242' },
  onlyfans:  { label: 'OnlyFans',    icon: SiOnlyfans,  glowColor: '#00AFF0', glowRgb: '0,175,240' },
  fansly:    { label: 'Fansly',      icon: FaFire,      glowColor: '#FF2D78', glowRgb: '255,45,120' },
  reddit:    { label: 'Reddit',      icon: SiReddit,    glowColor: '#FF4500', glowRgb: '255,69,0' },
  telegram:  { label: 'Telegram',    icon: SiTelegram,  glowColor: '#2CA5E0', glowRgb: '44,165,224' },
  snapchat:  { label: 'Snapchat',    icon: SiSnapchat,  glowColor: '#FFFC00', glowRgb: '255,252,0', borderOnly: true },
  youtube:   { label: 'YouTube',     icon: SiYoutube,   glowColor: '#FF0000', glowRgb: '255,0,0' },
}

// Fallback used when DB has no social links configured
const STATIC_PLATFORMS = [
  { id: 'instagram', platform: 'instagram', label: null, url: 'https://instagram.com',  isPrimary: false, glowColor: '#E1306C' },
  { id: 'tiktok',    platform: 'tiktok',    label: null, url: 'https://tiktok.com',     isPrimary: false, glowColor: '#69C9D0' },
  { id: 'twitter',   platform: 'twitter',   label: null, url: 'https://x.com',          isPrimary: false, glowColor: '#1DA1F2' },
  { id: 'onlyfans',  platform: 'onlyfans',  label: null, url: 'https://onlyfans.com',   isPrimary: true,  glowColor: '#00AFF0' },
  { id: 'fansly',    platform: 'fansly',    label: null, url: 'https://fansly.com',     isPrimary: true,  glowColor: '#FF2D78' },
  { id: 'reddit',    platform: 'reddit',    label: null, url: 'https://reddit.com',     isPrimary: false, glowColor: '#FF4500' },
  { id: 'telegram',  platform: 'telegram',  label: null, url: 'https://t.me',           isPrimary: false, glowColor: '#2CA5E0' },
  { id: 'snapchat',  platform: 'snapchat',  label: null, url: 'https://snapchat.com',   isPrimary: false, glowColor: '#FFFC00' },
  { id: 'youtube',   platform: 'youtube',   label: null, url: 'https://youtube.com',    isPrimary: false, glowColor: '#FF0000' },
] satisfies PublicSocialLink[]

interface ResolvedPlatform {
  id: string
  platform: string
  label: string
  icon: ElementType
  glowColor: string
  glowRgb: string
  href: string
  isPrimary: boolean
  borderOnly: boolean
}

interface SocialHubProps {
  socialLinks?: PublicSocialLink[]
}

function PlatformCard({ platform }: { platform: ResolvedPlatform }) {
  const [hovered, setHovered] = useState(false)
  const { glowColor, glowRgb, borderOnly, isPrimary } = platform

  const borderColor = hovered ? `rgba(${glowRgb},0.6)` : 'rgba(255,255,255,0.07)'
  const bgColor = hovered && !borderOnly ? `rgba(${glowRgb},0.08)` : 'rgba(255,255,255,0.03)'
  const shadow = hovered ? `0 0 30px rgba(${glowRgb},0.2)` : 'none'
  const iconColor = hovered ? glowColor : 'rgba(255,255,255,0.7)'
  const iconFilter = hovered ? `drop-shadow(0 0 8px rgba(${glowRgb},0.6))` : 'none'

  return (
    <motion.a
      href={platform.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={platform.label}
      variants={staggerItem}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -4, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        background: bgColor,
        border: `1px solid ${borderColor}`,
        boxShadow: shadow,
        transition: 'background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      className="group relative flex flex-col items-center justify-center gap-3 rounded-2xl p-6 backdrop-blur-[12px] cursor-pointer"
    >
      {/* Primary badge */}
      {isPrimary && (
        <span
          className="absolute right-2 top-2 rounded-full px-2 py-0.5 text-[9px] tracking-[0.1em] uppercase"
          style={{
            background: 'linear-gradient(135deg, #FF2D78, #9B30FF)',
            color: '#fff',
            fontFamily: 'var(--font-inter)',
          }}
        >
          VIP
        </span>
      )}

      {/* Icon */}
      <motion.div
        animate={{ scale: hovered ? 1.15 : 1 }}
        transition={{ duration: 0.25 }}
      >
        <platform.icon
          className="h-7 w-7 transition-colors duration-300"
          style={{ color: iconColor, filter: iconFilter }}
        />
      </motion.div>

      {/* Label */}
      <span
        className="text-xs tracking-[0.1em] uppercase transition-colors duration-300"
        style={{
          fontFamily: 'var(--font-inter)',
          color: hovered ? '#ffffff' : 'rgba(255,255,255,0.65)',
        }}
      >
        {platform.label}
      </span>
    </motion.a>
  )
}

export function SocialHub({ socialLinks }: SocialHubProps = {}) {
  const source = socialLinks?.length ? socialLinks : STATIC_PLATFORMS

  const platforms: ResolvedPlatform[] = source
    .filter(l => PLATFORM_META[l.platform])
    .map(l => {
      const meta = PLATFORM_META[l.platform]
      return {
        id: l.id,
        platform: l.platform,
        label: l.label ?? meta.label,
        icon: meta.icon,
        glowColor: meta.glowColor,
        glowRgb: meta.glowRgb,
        href: l.url,
        isPrimary: l.isPrimary,
        borderOnly: meta.borderOnly ?? false,
      }
    })
  return (
    <section
      id="social"
      className="relative bg-[#040004] py-[120px]"
    >
      {/* Top border glow */}
      <div className="pointer-events-none absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(155,48,255,0.4)] to-transparent" />

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {/* Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <p className="mb-4 text-xs tracking-[0.4em] uppercase text-[#9B30FF]" style={{ fontFamily: 'var(--font-inter)' }}>
            ✦ Connect
          </p>
          <h2
            className="font-light text-white"
            style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              lineHeight: 1.05,
            }}
          >
            Find Me Everywhere
          </h2>
          <p className="mt-4 text-sm text-white/65" style={{ fontFamily: 'var(--font-inter)' }}>
            Follow for daily content, exclusive drops, and behind-the-scenes access.
          </p>
        </div>

        {/* Platform grid — 3 cols mobile → 4 tablet → 5 desktop, wraps naturally */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-5"
        >
          {platforms.map((platform) => (
            <PlatformCard key={platform.id} platform={platform} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
