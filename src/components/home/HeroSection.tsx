'use client'
// src/components/home/HeroSection.tsx

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  SiInstagram,
  SiTiktok,
  SiX,
  SiOnlyfans,
  SiReddit,
} from 'react-icons/si'
import { GlowButton } from '@/components/shared/GlowButton'
import { MagneticButton } from '@/components/shared/MagneticButton'
import { CREATOR_CONFIG } from '@/constants/creator-config'
import { staggerContainer, staggerItem, floatY } from '@/animations/tokens'
import type { PublicProfile, PublicSocialLink } from '@/lib/public-profile'

const STATIC_HERO_SOCIALS = [
  { icon: SiInstagram, color: '#E1306C', href: 'https://instagram.com', label: 'Instagram' },
  { icon: SiTiktok,    color: '#69C9D0', href: 'https://tiktok.com',    label: 'TikTok' },
  { icon: SiX,         color: '#ffffff', href: 'https://x.com',         label: 'X' },
  { icon: SiOnlyfans,  color: '#00AFF0', href: 'https://onlyfans.com',  label: 'OnlyFans' },
  { icon: SiReddit,    color: '#FF4500', href: 'https://reddit.com',    label: 'Reddit' },
]

interface HeroSectionProps {
  profile?: PublicProfile
  socialLinks?: PublicSocialLink[]
}

export function HeroSection({ profile, socialLinks }: HeroSectionProps = {}) {
  const name             = profile?.name             ?? CREATOR_CONFIG.name
  const tagline          = profile?.tagline          ?? CREATOR_CONFIG.tagline
  const onlyfansUrl      = profile?.onlyfansUrl      ?? CREATOR_CONFIG.onlyfansUrl
  const fanslyUrl        = profile?.fanslyUrl        ?? CREATOR_CONFIG.fanslyUrl
  const ctaPrimaryLabel  = profile?.ctaPrimaryLabel  ?? 'Exclusive Content'
  const ctaSecondaryLabel = profile?.ctaSecondaryLabel ?? 'VIP Access'

  // Merge DB social link URLs into the hero icon list
  const heroSocials = STATIC_HERO_SOCIALS.map(s => {
    const platform = s.label.toLowerCase()
    const dbLink = socialLinks?.find(l => l.platform === platform)
    return dbLink ? { ...s, href: dbLink.url } : s
  })
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  // Parallax: content moves up as user scrolls
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  // Ken Burns: bg scales from 1.05 → 1.12
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.14])
  // Fade out on scroll
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden"
    >
      {/* ── Background Image / Video ─────────────────────────────── */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ scale: bgScale }}
      >
        {/* Rich gradient background */}
        <div
          className="h-full w-full"
          style={{
            background: `
              radial-gradient(ellipse 90% 70% at 50% 0%, rgba(155,48,255,0.55) 0%, transparent 60%),
              radial-gradient(ellipse 70% 60% at 85% 80%, rgba(255,45,120,0.45) 0%, transparent 55%),
              radial-gradient(ellipse 60% 50% at 15% 70%, rgba(201,168,76,0.2) 0%, transparent 50%),
              radial-gradient(ellipse 50% 40% at 50% 50%, rgba(255,45,120,0.12) 0%, transparent 60%),
              linear-gradient(180deg, #0d0010 0%, #050008 50%, #000000 100%)
            `,
          }}
        />
      </motion.div>

      {/* ── Subtle noise/grain overlay for depth ────────────────── */}
      <div className="absolute inset-0 z-10 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")' }} />

      {/* ── Animated ambient orbs ────────────────────────────────── */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {/* Centre pink pulse */}
        <motion.div
          className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,45,120,0.18) 0%, transparent 65%)' }}
          animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Top-left purple orb */}
        <motion.div
          className="absolute -left-20 top-0 h-[400px] w-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(155,48,255,0.2) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
        {/* Bottom-right gold orb */}
        <motion.div
          className="absolute -right-20 bottom-20 h-[300px] w-[300px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        />
      </div>

      {/* ── Main Content ────────────────────────────────────────── */}
      <motion.div
        className="relative z-20 flex flex-col items-center px-6 text-center"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        {/* Eyebrow label */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 text-eyebrow"
        >
          Official Portfolio
        </motion.p>

        {/* Creator Name */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-white"
          style={{
            fontSize: 'clamp(3.5rem, 10vw, 9rem)',
            letterSpacing: '-0.04em',
            lineHeight: 1.0,
            fontWeight: 700,
          }}
        >
          {name}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontSize: '1.05rem',
            fontWeight: 400,
            letterSpacing: '0.02em',
            color: 'rgba(255,255,255,0.85)',
          }}
        >
          {tagline}
        </motion.p>

        {/* Divider line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="my-8 h-px w-32 bg-gradient-to-r from-transparent via-[rgba(255,45,120,0.5)] to-transparent origin-center"
        />

        {/* Floating social icons */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="mb-10 flex items-center gap-5"
        >
          {heroSocials.map((social, i) => (
            <motion.div key={social.label} variants={staggerItem}>
              <motion.a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                variants={floatY}
                animate="animate"
                style={{
                  animationDelay: `${i * 0.3}s`,
                }}
                whileHover={{ scale: 1.25, y: -4 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] backdrop-blur-[10px] transition-all duration-300"
                custom={i}
              >
                <social.icon
                  className="h-4 w-4 transition-all duration-300 group-hover:scale-110"
                  style={{
                    color: 'rgba(255,255,255,0.6)',
                    filter: 'none',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as SVGElement
                    el.style.color = social.color
                    el.style.filter = `drop-shadow(0 0 8px ${social.color}80)`
                    const parent = el.closest('a')
                    if (parent) {
                      parent.style.borderColor = `${social.color}40`
                      parent.style.boxShadow = `0 0 20px ${social.color}25`
                    }
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as SVGElement
                    el.style.color = 'rgba(255,255,255,0.6)'
                    el.style.filter = 'none'
                    const parent = el.closest('a')
                    if (parent) {
                      parent.style.borderColor = ''
                      parent.style.boxShadow = ''
                    }
                  }}
                />
              </motion.a>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton>
            <GlowButton href={onlyfansUrl} external size="lg" variant="primary">
              {ctaPrimaryLabel}
            </GlowButton>
          </MagneticButton>

          <MagneticButton>
            <GlowButton href={fanslyUrl} external size="lg" variant="secondary">
              {ctaSecondaryLabel}
            </GlowButton>
          </MagneticButton>

          <GlowButton href="/gallery" size="md" variant="ghost">
            Explore Gallery →
          </GlowButton>
        </motion.div>
      </motion.div>

      {/* ── Scroll indicator ────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-medium tracking-[0.15em] uppercase text-white/30">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="h-8 w-px bg-gradient-to-b from-white/30 to-transparent"
        />
      </motion.div>
    </section>
  )
}
