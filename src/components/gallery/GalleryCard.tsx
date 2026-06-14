'use client'
// src/components/gallery/GalleryCard.tsx
// Single gallery item — image/video, premium blur, hover reveal, click to open lightbox

import { useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Lock, Play, Eye } from 'lucide-react'
import type { MediaItem } from './types'

interface Props {
  item: MediaItem
  index: number
  onOpen: (item: MediaItem) => void
}

export function GalleryCard({ item, index, onOpen }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoReady, setVideoReady] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)

  const isVideo = item.mediaType === 'video'
  const isLocked = item.isPremium && !item.isTeaser
  const isBlurred = item.isTeaser

  // Aspect ratio from Cloudinary metadata (fallback 3/4 portrait)
  const aspectRatio = item.width && item.height
    ? item.height / item.width
    : 1.3

  const handleMouseEnter = useCallback(() => {
    if (isVideo && videoRef.current && !isLocked) {
      videoRef.current.play().catch(() => {})
    }
  }, [isVideo, isLocked])

  const handleMouseLeave = useCallback(() => {
    if (isVideo && videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }, [isVideo])

  const handleClick = () => {
    if (!isLocked) onOpen(item)
  }

  return (
    <motion.div
      className="masonry-item"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.04, 0.4), ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="group relative overflow-hidden rounded-xl cursor-pointer"
        style={{ paddingBottom: `${aspectRatio * 100}%` }}
      >
        {/* Background placeholder */}
        <div
          className="absolute inset-0"
          style={{
            background: isLocked
              ? 'linear-gradient(135deg, rgba(201,168,76,0.12) 0%, rgba(155,48,255,0.08) 100%)'
              : 'rgba(255,255,255,0.04)',
          }}
        />

        {/* Shimmer while loading */}
        {!imgLoaded && !isVideo && (
          <div className="absolute inset-0 shimmer rounded-xl" />
        )}

        {/* Image */}
        {!isVideo && item.cloudinaryUrl && (
          <img
            src={isBlurred || isLocked
              ? item.cloudinaryUrl.replace('/upload/', '/upload/w_400,q_40,e_blur:800/')
              : item.cloudinaryUrl.replace('/upload/', '/upload/w_600,q_auto,f_auto/')
            }
            alt={item.title}
            loading={index < 6 ? 'eager' : 'lazy'}
            onLoad={() => setImgLoaded(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ${
              (isBlurred || isLocked) ? 'blur-xl scale-110' : 'group-hover:scale-105'
            } ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
          />
        )}

        {/* Video */}
        {isVideo && (
          <>
            {/* Poster thumbnail */}
            {item.thumbnailUrl && (
              <img
                src={item.thumbnailUrl}
                alt={item.title}
                loading="lazy"
                onLoad={() => setImgLoaded(true)}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-300 ${
                  isLocked ? 'blur-xl scale-110' : ''
                } ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
              />
            )}
            {!isLocked && (
              <video
                ref={videoRef}
                src={item.cloudinaryUrl}
                muted
                loop
                playsInline
                preload="none"
                onCanPlay={() => setVideoReady(true)}
                className="absolute inset-0 h-full w-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            )}
            {/* Play icon at rest */}
            {!isLocked && (
              <div className="absolute bottom-3 left-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 backdrop-blur-sm group-hover:opacity-0 transition-opacity">
                <Play className="h-3.5 w-3.5 fill-white text-white" />
              </div>
            )}
          </>
        )}

        {/* ── Hover gradient overlay ── */}
        {!isLocked && (
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: 'linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.75) 100%)' }}
          />
        )}

        {/* ── Hover title reveal ── */}
        {!isLocked && (
          <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
            <p className="text-sm font-light text-white leading-tight line-clamp-1"
              style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1rem' }}>
              {item.title}
            </p>
            {item.category && (
              <p className="text-[9px] tracking-[0.15em] uppercase text-white/50 mt-0.5"
                style={{ fontFamily: 'var(--font-inter)' }}>
                {item.category}
              </p>
            )}
          </div>
        )}

        {/* ── Premium locked overlay ── */}
        {isLocked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/40 backdrop-blur-[2px] z-20">
            <motion.div
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(201,168,76,0.4)] bg-[rgba(201,168,76,0.08)]"
            >
              <Lock className="h-4 w-4 text-[#C9A84C]" />
            </motion.div>
            <p className="text-[9px] tracking-[0.2em] uppercase text-[#C9A84C]"
              style={{ fontFamily: 'var(--font-inter)' }}>Premium</p>
          </div>
        )}

        {/* ── Teaser badge ── */}
        {isBlurred && !isLocked && (
          <div className="absolute top-2 right-2 z-20 rounded-full border border-[rgba(155,48,255,0.3)] bg-[rgba(155,48,255,0.1)] px-2 py-0.5">
            <p className="text-[8px] tracking-[0.15em] uppercase text-[#9B30FF]"
              style={{ fontFamily: 'var(--font-inter)' }}>Preview</p>
          </div>
        )}

        {/* ── View count ── */}
        {item.viewCount > 0 && !isLocked && (
          <div className="absolute top-2 left-2 z-10 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Eye className="h-2.5 w-2.5 text-white/40" />
            <span className="text-[9px] text-white/40" style={{ fontFamily: 'var(--font-inter)' }}>
              {item.viewCount > 999 ? `${(item.viewCount / 1000).toFixed(1)}k` : item.viewCount}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  )
}
