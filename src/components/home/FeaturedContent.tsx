'use client'
// src/components/home/FeaturedContent.tsx
// Always renders 6 cards: static gradient placeholders replaced by real Cloudinary
// images as soon as the DB responds. Never shows an empty/broken state.

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Lock, Eye } from 'lucide-react'
import { GlowButton } from '@/components/shared/GlowButton'
import { MagneticButton } from '@/components/shared/MagneticButton'
import { CREATOR_CONFIG } from '@/constants/creator-config'

// ── Types ─────────────────────────────────────────────────────────────────────
interface MediaItem {
  id: string
  title: string
  category: string
  isPremium: boolean
  isTeaser: boolean
  cloudinaryUrl: string
  thumbnailUrl?: string
  mediaType: string
}

// ── Static fallback cards — always visible even when DB is offline ─────────────
const FALLBACK_CARDS = [
  { id: 'f1', title: 'Exclusive Collection', category: 'fashion',   isPremium: false, isTeaser: false, cloudinaryUrl: '', thumbnailUrl: '', mediaType: 'image' },
  { id: 'f2', title: 'Private Shoot',        category: 'premium',   isPremium: true,  isTeaser: false, cloudinaryUrl: '', thumbnailUrl: '', mediaType: 'image' },
  { id: 'f3', title: 'Behind the Scenes',    category: 'bts',       isPremium: false, isTeaser: false, cloudinaryUrl: '', thumbnailUrl: '', mediaType: 'image' },
  { id: 'f4', title: 'Lifestyle Diaries',    category: 'lifestyle', isPremium: false, isTeaser: false, cloudinaryUrl: '', thumbnailUrl: '', mediaType: 'image' },
  { id: 'f5', title: 'VIP Access Only',      category: 'premium',   isPremium: true,  isTeaser: false, cloudinaryUrl: '', thumbnailUrl: '', mediaType: 'image' },
  { id: 'f6', title: 'Fitness Journey',      category: 'fitness',   isPremium: false, isTeaser: false, cloudinaryUrl: '', thumbnailUrl: '', mediaType: 'image' },
] as MediaItem[]

// ── Design tokens ─────────────────────────────────────────────────────────────
const ACCENT: Record<string, string> = {
  fashion:   '#9B30FF',
  lifestyle: '#C9A84C',
  fitness:   '#69C9D0',
  bts:       '#00AFF0',
  travel:    '#34D399',
  premium:   '#FF2D78',
  other:     '#888888',
}

const GRADIENT: Record<string, string> = {
  fashion:   'linear-gradient(145deg, #1a0030 0%, rgba(155,48,255,0.6) 50%, rgba(255,45,120,0.4) 100%)',
  lifestyle: 'linear-gradient(145deg, #1a1000 0%, rgba(201,168,76,0.55) 50%, rgba(255,45,120,0.25) 100%)',
  fitness:   'linear-gradient(145deg, #001a1a 0%, rgba(105,201,208,0.55) 50%, rgba(155,48,255,0.35) 100%)',
  bts:       'linear-gradient(145deg, #001020 0%, rgba(0,175,240,0.55) 50%, rgba(155,48,255,0.4) 100%)',
  travel:    'linear-gradient(145deg, #001a0d 0%, rgba(52,211,153,0.55) 50%, rgba(0,175,240,0.3) 100%)',
  premium:   'linear-gradient(145deg, #200010 0%, rgba(255,45,120,0.65) 50%, rgba(201,168,76,0.4) 100%)',
  other:     'linear-gradient(145deg, #111111 0%, rgba(100,100,100,0.4) 100%)',
}

const HEIGHTS = [300, 380, 260, 360, 280, 340]

// ── Card component ────────────────────────────────────────────────────────────
function TeaserCard({ item, index, heightPx }: { item: MediaItem; index: number; heightPx: number }) {
  const accent   = ACCENT[item.category]   ?? ACCENT.other
  const gradient = GRADIENT[item.category] ?? GRADIENT.other
  const imageUrl = item.thumbnailUrl || item.cloudinaryUrl

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.85, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative mb-3 overflow-hidden rounded-2xl cursor-pointer"
    >
      <div
        className="relative w-full overflow-hidden rounded-2xl"
        style={{ background: gradient, height: `${heightPx}px` }}
      >
        {/* Real Cloudinary image — overlays the gradient when loaded */}
        {imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={item.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        )}

        {/* Noise texture for depth on gradient cards */}
        {!imageUrl && (
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            }}
          />
        )}

        {/* Ambient light spot on gradient cards */}
        {!imageUrl && (
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(ellipse 60% 50% at 30% 30%, rgba(255,255,255,0.08) 0%, transparent 70%),
                                radial-gradient(ellipse 40% 40% at 70% 70%, rgba(255,255,255,0.04) 0%, transparent 70%)`,
            }}
          />
        )}

        {/* Premium lock overlay */}
        {item.isPremium && !item.isTeaser && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center backdrop-blur-xl bg-black/35">
            <motion.div
              animate={{ boxShadow: [`0 0 15px ${accent}40`, `0 0 40px ${accent}80`, `0 0 15px ${accent}40`] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-12 w-12 items-center justify-center rounded-full border"
              style={{ borderColor: `${accent}60`, background: 'rgba(0,0,0,0.6)' }}
            >
              <Lock className="h-5 w-5" style={{ color: accent }} />
            </motion.div>
            <p className="mt-3 text-xs tracking-[0.2em] uppercase text-white/60" style={{ fontFamily: 'var(--font-inter)' }}>
              Premium Only
            </p>
          </div>
        )}

        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-36 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

        {/* Category pill */}
        <div className="absolute left-3 top-3 z-20">
          <span
            className="inline-flex items-center rounded-full px-2.5 py-1 text-[10px] tracking-[0.15em] uppercase backdrop-blur-[10px]"
            style={{
              background: 'rgba(0,0,0,0.55)',
              border: `1px solid ${accent}35`,
              color: accent,
              fontFamily: 'var(--font-inter)',
            }}
          >
            {item.category}
          </span>
        </div>

        {/* Hover CTA slides up */}
        <div className="absolute bottom-0 left-0 right-0 z-20 flex items-center justify-between px-4 py-4 translate-y-full opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <p className="text-white" style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.1rem', fontWeight: 300 }}>
            {item.title}
          </p>
          {item.isPremium && !item.isTeaser ? (
            <span
              className="rounded-full px-3 py-1 text-[10px] tracking-[0.15em] uppercase whitespace-nowrap"
              style={{ background: 'linear-gradient(135deg, #FF2D78, #9B30FF)', color: '#fff', fontFamily: 'var(--font-inter)' }}
            >
              Unlock →
            </span>
          ) : (
            <Eye className="h-4 w-4 text-white/60 shrink-0" />
          )}
        </div>

        {/* Glow border on hover */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{ boxShadow: `inset 0 0 0 1px ${accent}30` }}
        />
      </div>
    </motion.div>
  )
}

// ── Main component ────────────────────────────────────────────────────────────
export function FeaturedContent() {
  // Start with fallback cards immediately — no blank flash ever
  const [items, setItems] = useState<MediaItem[]>(FALLBACK_CARDS)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    // Fetch with a 35s timeout (to survive Neon cold-start retries)
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 35000)

    fetch('/api/gallery?limit=6&page=1', { signal: controller.signal })
      .then(r => r.json())
      .then(d => {
        if (Array.isArray(d.items) && d.items.length > 0) {
          setItems(d.items)
        }
        // If DB returned empty or error, keep the fallback cards — always looks good
      })
      .catch(() => {
        // Network error or timeout — keep fallback, silent fail
      })
      .finally(() => {
        clearTimeout(timeout)
        setLoaded(true)
      })

    return () => {
      clearTimeout(timeout)
      controller.abort()
    }
  }, [])

  // Split into 3 columns
  const col1 = items.filter((_, i) => i % 3 === 0)
  const col2 = items.filter((_, i) => i % 3 === 1)
  const col3 = items.filter((_, i) => i % 3 === 2)
  const getHeight = (i: number) => HEIGHTS[i % HEIGHTS.length]

  return (
    <section className="relative bg-[#000000] py-[120px]">
      {/* Ambient bottom glow */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full opacity-20"
        style={{ background: 'radial-gradient(ellipse, rgba(255,45,120,0.35) 0%, transparent 70%)' }}
      />
      {/* Top purple glow */}
      <div
        className="pointer-events-none absolute -top-20 right-0 h-[400px] w-[400px] rounded-full opacity-15"
        style={{ background: 'radial-gradient(circle, rgba(155,48,255,0.4) 0%, transparent 70%)' }}
      />

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-4 text-xs tracking-[0.4em] uppercase text-[#FF2D78]"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            ✦ Exclusive Content
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-light text-white"
            style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.05 }}
          >
            A Taste of What{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #FF2D78 0%, #9B30FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Awaits
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 max-w-md text-sm leading-relaxed"
            style={{ fontFamily: 'var(--font-inter)', color: 'rgba(255,255,255,0.65)' }}
          >
            Premium content, behind-the-scenes moments, and exclusive drops — available only on my platforms.
          </motion.p>
        </div>

        {/* 3-column masonry — always shows cards (fallback or real) */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {/* Desktop columns */}
          <div className="hidden lg:flex flex-col gap-3">
            {col1.map((item, i) => (
              <TeaserCard key={item.id} item={item} index={i * 3} heightPx={getHeight(i * 3)} />
            ))}
          </div>
          <div className="hidden lg:flex flex-col gap-3">
            {col2.map((item, i) => (
              <TeaserCard key={item.id} item={item} index={i * 3 + 1} heightPx={getHeight(i * 3 + 1)} />
            ))}
          </div>
          <div className="hidden lg:flex flex-col gap-3">
            {col3.map((item, i) => (
              <TeaserCard key={item.id} item={item} index={i * 3 + 2} heightPx={getHeight(i * 3 + 2)} />
            ))}
          </div>
          {/* Mobile flat list */}
          {items.map((item, i) => (
            <div key={item.id} className="lg:hidden">
              <TeaserCard item={item} index={i} heightPx={getHeight(i)} />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-16 flex flex-col items-center gap-4"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-white/50" style={{ fontFamily: 'var(--font-inter)' }}>
            Don&apos;t miss out
          </p>
          <MagneticButton>
            <GlowButton href={CREATOR_CONFIG.onlyfansUrl} external size="lg" variant="primary">
              See All Exclusive Content ✦
            </GlowButton>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}
