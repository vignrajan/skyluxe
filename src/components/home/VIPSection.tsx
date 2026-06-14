'use client'
// src/components/home/VIPSection.tsx

import { motion } from 'framer-motion'
import { Lock, Star, Crown } from 'lucide-react'

import { GlowButton } from '@/components/shared/GlowButton'
import { MagneticButton } from '@/components/shared/MagneticButton'
import { GlassCard } from '@/components/shared/GlassCard'
import { CREATOR_CONFIG } from '@/constants/creator-config'
import type { PublicProfile } from '@/lib/public-profile'

/* ── Blurred preview thumbnails ───────────────────────────────────────── */
const PREVIEW_ITEMS = [
  {
    gradient: 'linear-gradient(135deg, rgba(255,45,120,0.6) 0%, rgba(155,48,255,0.5) 100%)',
    delay: 0,
    rotate: -6,
    scale: 0.88,
    xOffset: -140,
    z: 1,
  },
  {
    gradient: 'linear-gradient(135deg, rgba(155,48,255,0.7) 0%, rgba(255,45,120,0.6) 50%, rgba(201,168,76,0.4) 100%)',
    delay: 0.1,
    rotate: 0,
    scale: 1,
    xOffset: 0,
    z: 3,
  },
  {
    gradient: 'linear-gradient(135deg, rgba(201,168,76,0.5) 0%, rgba(255,45,120,0.5) 100%)',
    delay: 0.2,
    rotate: 6,
    scale: 0.88,
    xOffset: 140,
    z: 1,
  },
]

const PERKS = [
  { icon: Crown, text: '500+ exclusive photos' },
  { icon: Star, text: 'HD videos & reels' },
  { icon: Lock, text: 'Private DMs & requests' },
]

interface VIPSectionProps {
  profile?: PublicProfile
}

export function VIPSection({ profile }: VIPSectionProps = {}) {
  const onlyfansUrl = profile?.onlyfansUrl ?? CREATOR_CONFIG.onlyfansUrl
  const fanslyUrl   = profile?.fanslyUrl   ?? CREATOR_CONFIG.fanslyUrl
  return (
    <section className="relative overflow-hidden py-[120px]">
      {/* Gradient vip background wash */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: `
            linear-gradient(180deg, #000000 0%, #05000f 30%, #0a0015 60%, #000000 100%)
          `,
        }}
      />
      {/* Purple/pink ambient glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30"
        style={{
          background: 'radial-gradient(ellipse, rgba(155,48,255,0.4) 0%, rgba(255,45,120,0.2) 40%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 md:px-8">
        {/* ── Blurred preview stack ─────────────────────────────── */}
        <div className="relative mb-20 flex h-52 items-center justify-center">
          {PREVIEW_ITEMS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: item.delay, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: `translateX(calc(-50% + ${item.xOffset}px)) translateY(-50%) rotate(${item.rotate}deg) scale(${item.scale})`,
                zIndex: item.z,
              }}
              className="h-44 w-32 overflow-hidden rounded-2xl"
            >

              {/* Blurred preview */}
              <div
                className="h-full w-full"
                style={{
                  background: item.gradient,
                  filter: 'blur(4px)',
                  transform: 'scale(1.08)',
                }}
              />
              {/* Lock overlay on center card */}
              {i === 1 && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                  <motion.div
                    animate={{
                      boxShadow: [
                        '0 0 15px rgba(255,45,120,0.3)',
                        '0 0 40px rgba(255,45,120,0.6)',
                        '0 0 15px rgba(255,45,120,0.3)',
                      ],
                    }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(255,45,120,0.5)] bg-black/60"
                  >
                    <Lock className="h-4 w-4 text-[#FF2D78]" />
                  </motion.div>
                </div>
              )}
              {/* Glass border */}
              <div className="absolute inset-0 rounded-2xl border border-white/10 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* ── Content ──────────────────────────────────────────── */}
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <GlassCard
              size="sm"
              className="mb-8 inline-flex items-center gap-2 !rounded-full !px-4 !py-2"
              glow="gold"
            >
              <Lock className="h-3.5 w-3.5 text-[#C9A84C]" />
              <span
                className="text-xs tracking-[0.2em] uppercase text-[#C9A84C]"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Exclusive Content
              </span>
            </GlassCard>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-title text-white"
            style={{
              fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)',
            }}
          >
            The Full Experience{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #FF2D78 0%, #9B30FF 50%, #C9A84C 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Awaits
            </span>
          </motion.h2>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.25 }}
            className="mt-5 max-w-md text-[1.0625rem] leading-relaxed font-body"
            style={{ color: 'rgba(255,255,255,0.8)' }}
          >
            Join thousands of VIP members who get access to my most intimate,
            exclusive content — updated daily.
          </motion.p>

          {/* Perks row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.35 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            {PERKS.map((perk) => (
              <div
                key={perk.text}
                className="flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.03] px-4 py-2 backdrop-blur-[10px]"
              >
                <perk.icon className="h-3.5 w-3.5 text-[#FF2D78]" />
                <span className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>
                  {perk.text}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="my-10 h-px w-48 bg-gradient-to-r from-transparent via-[rgba(255,45,120,0.4)] to-transparent origin-center"
          />

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticButton>
              <GlowButton href={onlyfansUrl} external size="lg" variant="primary">
                Join OnlyFans ✦
              </GlowButton>
            </MagneticButton>
            <MagneticButton>
              <GlowButton href={fanslyUrl} external size="lg" variant="secondary">
                Join Fansly
              </GlowButton>
            </MagneticButton>
          </motion.div>

          {/* Social proof */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
            className="mt-6 text-[11px] tracking-[0.2em] uppercase text-white/50"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            2,400+ VIP Members · Cancel Anytime
          </motion.p>
        </div>
      </div>
    </section>
  )
}
