'use client'
// src/components/gallery/GalleryLightbox.tsx
// Full-screen cinematic lightbox — image/video, prev/next, swipe, ESC, view tracking

import { useEffect, useCallback, useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Lock, ExternalLink, Play, Pause } from 'lucide-react'
import type { MediaItem } from './types'

interface Props {
  items: MediaItem[]             // full filtered list for navigation
  initialIndex: number
  onClose: () => void
}

export function GalleryLightbox({ items, initialIndex, onClose }: Props) {
  const [idx, setIdx] = useState(initialIndex)
  const [direction, setDirection] = useState(0)
  const [playing, setPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const item = items[idx]

  // Track view count once per open
  useEffect(() => {
    if (!item?.id || item.isPremium) return
    fetch('/api/gallery', { method: 'POST', body: JSON.stringify({ id: item.id }), headers: { 'Content-Type': 'application/json' } }).catch(() => {})
  }, [item?.id])

  // ESC to close, arrow keys to navigate
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') navigate(1)
      if (e.key === 'ArrowLeft') navigate(-1)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [idx])

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  // Pause video on nav
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
      setPlaying(false)
    }
  }, [idx])

  const navigate = useCallback((dir: number) => {
    const next = idx + dir
    if (next < 0 || next >= items.length) return
    setDirection(dir)
    setIdx(next)
  }, [idx, items.length])

  const togglePlay = () => {
    if (!videoRef.current) return
    if (playing) { videoRef.current.pause(); setPlaying(false) }
    else { videoRef.current.play(); setPlaying(true) }
  }

  // Framer drag swipe
  const dragX = useMotionValue(0)
  const opacity = useTransform(dragX, [-200, 0, 200], [0, 1, 0])

  const handleDragEnd = (_: any, info: any) => {
    if (info.offset.x < -60) navigate(1)
    else if (info.offset.x > 60) navigate(-1)
    dragX.set(0)
  }

  if (!item) return null

  const isVideo = item.mediaType === 'video'
  const isLocked = item.isPremium && !item.isTeaser

  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? '30%' : '-30%', opacity: 0, scale: 0.94 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({ x: d < 0 ? '30%' : '-30%', opacity: 0, scale: 0.94 }),
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.96)', backdropFilter: 'blur(20px)' }}
      onClick={onClose}
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 opacity-20"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(155,48,255,0.2) 0%, transparent 60%)' }} />

      {/* Close */}
      <button onClick={onClose}
        className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.05] text-white/60 backdrop-blur-sm transition-all hover:bg-white/[0.1] hover:text-white"
        aria-label="Close">
        <X className="h-4 w-4" />
      </button>

      {/* Counter */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 rounded-full border border-white/[0.08] bg-white/[0.04] px-4 py-1.5 backdrop-blur-sm">
        <p className="text-[11px] text-white/50" style={{ fontFamily: 'var(--font-inter)' }}>
          {idx + 1} / {items.length}
        </p>
      </div>

      {/* Prev */}
      {idx > 0 && (
        <button onClick={(e) => { e.stopPropagation(); navigate(-1) }}
          className="absolute left-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.05] text-white backdrop-blur-sm transition-all hover:bg-white/[0.12] md:left-6 md:h-14 md:w-14"
          aria-label="Previous">
          <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
        </button>
      )}

      {/* Next */}
      {idx < items.length - 1 && (
        <button onClick={(e) => { e.stopPropagation(); navigate(1) }}
          className="absolute right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.05] text-white backdrop-blur-sm transition-all hover:bg-white/[0.12] md:right-6 md:h-14 md:w-14"
          aria-label="Next">
          <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
        </button>
      )}

      {/* Media */}
      <motion.div
        key={item.id}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={handleDragEnd}
        style={{ x: dragX, opacity }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-full w-full max-w-5xl flex-col items-center justify-center px-16 md:px-24"
      >
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={item.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex max-h-[78vh] max-w-full items-center justify-center"
          >
            {isLocked ? (
              /* Locked premium content */
              <div className="flex flex-col items-center gap-6 rounded-2xl border border-[rgba(201,168,76,0.2)] bg-[rgba(201,168,76,0.04)] p-12 text-center">
                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="flex h-16 w-16 items-center justify-center rounded-full border border-[rgba(201,168,76,0.4)] bg-[rgba(201,168,76,0.08)]"
                >
                  <Lock className="h-7 w-7 text-[#C9A84C]" />
                </motion.div>
                <div>
                  <p className="text-2xl text-[#C9A84C]" style={{ fontFamily: 'var(--font-cormorant)' }}>
                    Premium Content
                  </p>
                  <p className="mt-2 text-sm text-white/40" style={{ fontFamily: 'var(--font-inter)' }}>
                    Subscribe for exclusive access
                  </p>
                </div>
                <a href="#vip" onClick={onClose}
                  className="flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium text-white"
                  style={{ background: 'linear-gradient(135deg,#C9A84C,#f0d585,#C9A84C)', fontFamily: 'var(--font-inter)', color: '#000' }}>
                  <ExternalLink className="h-3.5 w-3.5" /> Unlock VIP Access
                </a>
              </div>
            ) : isVideo ? (
              /* Video player */
              <div className="relative">
                <video
                  ref={videoRef}
                  src={item.cloudinaryUrl}
                  playsInline
                  loop
                  className="max-h-[74vh] max-w-full rounded-xl object-contain"
                  style={{ boxShadow: '0 0 80px rgba(0,0,0,0.8)' }}
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                />
                <button onClick={togglePlay}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm hover:bg-black/80">
                  {playing ? <Pause className="h-4 w-4 fill-white" /> : <Play className="h-4 w-4 fill-white" />}
                </button>
              </div>
            ) : (
              /* Image */
              <img
                src={item.cloudinaryUrl.replace('/upload/', '/upload/w_1200,q_auto,f_auto/')}
                alt={item.title}
                className="max-h-[74vh] max-w-full rounded-xl object-contain"
                style={{ boxShadow: '0 0 80px rgba(0,0,0,0.8)' }}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Caption */}
        {!isLocked && (
          <motion.div
            key={`caption-${item.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-center"
          >
            <p className="text-lg text-white/80" style={{ fontFamily: 'var(--font-cormorant)', letterSpacing: '0.02em' }}>
              {item.title}
            </p>
            {item.category && (
              <p className="mt-0.5 text-[10px] tracking-[0.2em] uppercase text-white/30"
                style={{ fontFamily: 'var(--font-inter)' }}>{item.category}</p>
            )}
          </motion.div>
        )}
      </motion.div>

      {/* Filmstrip thumbnails (desktop only) */}
      <div className="absolute bottom-4 left-0 right-0 hidden justify-center gap-1.5 px-4 md:flex">
        {items.slice(Math.max(0, idx - 4), idx + 5).map((t, i) => {
          const realIdx = Math.max(0, idx - 4) + i
          return (
            <button key={t.id} onClick={(e) => { e.stopPropagation(); setDirection(realIdx > idx ? 1 : -1); setIdx(realIdx) }}
              className={`h-10 w-10 flex-shrink-0 overflow-hidden rounded-md border-2 transition-all ${realIdx === idx ? 'border-[#FF2D78] opacity-100' : 'border-transparent opacity-40 hover:opacity-70'}`}>
              <img src={(t.thumbnailUrl ?? t.cloudinaryUrl).replace('/upload/', '/upload/w_80,h_80,c_fill,q_60/')}
                alt={t.title} className="h-full w-full object-cover" />
            </button>
          )
        })}
      </div>
    </motion.div>
  )
}
