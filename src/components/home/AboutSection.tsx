'use client'
// src/components/home/AboutSection.tsx

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'

import { GlassCard } from '@/components/shared/GlassCard'
import { CREATOR_CONFIG } from '@/constants/creator-config'
import type { PublicProfile } from '@/lib/public-profile'

/* ── Animated counter ─────────────────────────────────────────────────── */
function Counter({ target, suffix = '' }: { target: string; suffix?: string }) {
  const [count, setCount] = useState('0')
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    const numericTarget = parseFloat(target.replace(/[^0-9.]/g, ''))
    const duration = 1800
    const startTime = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
      const current = eased * numericTarget
      setCount(
        target.includes('.')
          ? current.toFixed(1)
          : Math.floor(current).toString()
      )
      if (progress < 1) requestAnimationFrame(tick)
      else setCount(target.replace(/[^0-9.]/g, ''))
    }
    requestAnimationFrame(tick)
  }, [isInView, target])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

/* ── Brand logos strip ────────────────────────────────────────────────── */
const BRAND_NAMES = ['VOGUE', 'ELLE', 'MAXIM', 'GQ', 'PLAYBOY', 'COSMO']

interface AboutSectionProps {
  profile?: PublicProfile
}

export function AboutSection({ profile }: AboutSectionProps = {}) {
  const name     = profile?.name     ?? CREATOR_CONFIG.name
  const bio      = profile?.bio      ?? CREATOR_CONFIG.bio
  const location = profile?.location ?? CREATOR_CONFIG.location
  const imageRef = useRef<HTMLDivElement>(null)

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#000000] py-[120px]"
    >
      {/* Ambient purple glow top-right */}
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(155,48,255,0.4) 0%, transparent 70%)',
        }}
      />

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Grid: image left, text right */}
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          {/* ── Left: Portrait ─────────────────────────────────── */}
          <motion.div
            ref={imageRef}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <motion.div
              whileHover={{ rotate: 0, scale: 1.02 }}
              initial={{ rotate: -2 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative overflow-hidden rounded-3xl"
            >
              {/* Rich portrait placeholder */}
              <div
                className="relative h-[560px] w-full rounded-3xl overflow-hidden"
                style={{
                  background: `linear-gradient(160deg, #1a0030 0%, #0d0018 40%, #12000e 100%)`,
                }}
              >
                {/* Layered glows */}
                <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 30%, rgba(155,48,255,0.35) 0%, transparent 65%)' }} />
                <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 50% at 70% 70%, rgba(255,45,120,0.3) 0%, transparent 60%)' }} />
                <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 50% 40% at 20% 60%, rgba(201,168,76,0.12) 0%, transparent 55%)' }} />

                {/* Decorative grid lines */}
                <div className="absolute inset-0 opacity-[0.06]" style={{
                  backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }} />

                {/* Centre monogram */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  {/* Outer glow ring */}
                  <motion.div
                    animate={{ scale: [1, 1.06, 1], opacity: [0.4, 0.8, 0.4] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute h-48 w-48 rounded-full"
                    style={{ background: 'radial-gradient(circle, rgba(255,45,120,0.25) 0%, transparent 70%)', filter: 'blur(20px)' }}
                  />
                  {/* Monogram circle */}
                  <div
                    className="relative flex h-36 w-36 items-center justify-center rounded-full border"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      borderColor: 'rgba(255,45,120,0.3)',
                      boxShadow: '0 0 40px rgba(255,45,120,0.15), inset 0 0 30px rgba(155,48,255,0.08)',
                    }}
                  >
                    <span
                      className="text-7xl font-light text-white/80"
                      style={{ fontFamily: 'var(--font-cormorant)', textShadow: '0 0 30px rgba(255,45,120,0.5)' }}
                    >
                      {name.charAt(0)}
                    </span>
                  </div>
                  {/* Name label */}
                  <p className="text-xs tracking-[0.35em] uppercase text-white/30" style={{ fontFamily: 'var(--font-inter)' }}>
                    {name}
                  </p>
                </div>

                {/* Decorative corner accents */}
                <div className="absolute left-6 top-6 h-8 w-8 border-l-2 border-t-2 border-[rgba(201,168,76,0.3)] rounded-tl-lg" />
                <div className="absolute right-6 top-6 h-8 w-8 border-r-2 border-t-2 border-[rgba(201,168,76,0.3)] rounded-tr-lg" />
                <div className="absolute bottom-6 left-6 h-8 w-8 border-b-2 border-l-2 border-[rgba(201,168,76,0.3)] rounded-bl-lg" />
                <div className="absolute bottom-6 right-6 h-8 w-8 border-b-2 border-r-2 border-[rgba(201,168,76,0.3)] rounded-br-lg" />

                {/* Bottom gradient fade */}
                <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-black/70 to-transparent" />
              </div>

              {/* Gold accent border */}
              <div className="absolute inset-0 rounded-3xl border border-[rgba(201,168,76,0.2)] pointer-events-none" />
            </motion.div>

            {/* Floating stat badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -bottom-6 -right-4 z-10"
            >
              <GlassCard size="sm" glow="gold" className="min-w-[130px] text-center">
                <p className="text-xs tracking-[0.2em] uppercase text-[#C9A84C]" style={{ fontFamily: 'var(--font-inter)' }}>
                  Verified
                </p>
                <p className="mt-0.5 text-lg font-light text-white" style={{ fontFamily: 'var(--font-cormorant)' }}>
                  Creator ✦
                </p>
              </GlassCard>
            </motion.div>
          </motion.div>

          {/* ── Right: Text Content ─────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="flex flex-col gap-7"
          >
            {/* Eyebrow */}
            <p className="text-eyebrow">
              About Me
            </p>

            {/* Headline */}
            <h2 className="font-title text-white"
              style={{
                fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
              }}
            >
              The Art of Being{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #FF2D78 0%, #9B30FF 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Unapologetically Me
              </span>
            </h2>

            {/* Bio */}
            <p
              className="font-body leading-relaxed"
              style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.8)' }}
            >
              {bio}
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 pt-2">
              {CREATOR_CONFIG.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.1 + 0.3 }}
                >
                  <GlassCard size="sm" glow="pink" className="text-center">
                    <p
                      className="text-2xl font-semibold text-white"
                      style={{ letterSpacing: '-0.02em' }}
                    >
                      <Counter target={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-1 text-[10px] font-semibold tracking-[0.12em] uppercase" style={{ color: 'rgba(255,255,255,0.6)' }}>
                      {stat.label}
                    </p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>

            {/* Location */}
            <p className="flex items-center gap-2 text-xs text-white/60" style={{ fontFamily: 'var(--font-inter)' }}>
              <span className="text-[#FF2D78]">◈</span>
              {location}
            </p>
          </motion.div>
        </div>

        {/* ── Brand Strip ──────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-24 border-t border-[rgba(255,255,255,0.06)] pt-12"
        >
          <p className="mb-8 text-center text-[10px] tracking-[0.4em] uppercase text-white/50" style={{ fontFamily: 'var(--font-inter)' }}>
            Featured In
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {BRAND_NAMES.map((brand, i) => (
              <motion.span
                key={brand}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 + 0.3 }}
                whileHover={{ opacity: 1 }}
                className="font-semibold text-base tracking-[0.2em] text-white/[0.12] transition-all duration-300 hover:text-[#C9A84C] cursor-default select-none"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                {brand}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
