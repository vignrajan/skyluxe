'use client'
// src/components/gallery/GalleryFilterBar.tsx
// Sticky category filter pills with animated active indicator

import { motion } from 'framer-motion'
import { CATEGORIES, type GalleryCategory } from './types'

interface Props {
  active: GalleryCategory
  onChange: (c: GalleryCategory) => void
  counts?: Partial<Record<GalleryCategory, number>>
}

export function GalleryFilterBar({ active, onChange, counts }: Props) {
  return (
    <div className="sticky top-16 z-40 -mx-4 px-4 md:-mx-0 md:px-0">
      {/* Glass background */}
      <div className="border-b border-white/[0.04] bg-black/80 backdrop-blur-[20px] py-3">
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
          {CATEGORIES.map((cat) => {
            const isActive = active === cat.value
            return (
              <motion.button
                key={cat.value}
                onClick={() => onChange(cat.value)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className={`relative flex-shrink-0 rounded-full px-4 py-1.5 text-xs transition-all duration-200 ${
                  isActive
                    ? 'text-white'
                    : 'border border-white/[0.06] text-white/50 hover:text-white/80'
                }`}
                style={{ fontFamily: 'var(--font-inter)', letterSpacing: '0.06em' }}
              >
                {/* Active gradient background */}
                {isActive && (
                  <motion.div
                    layoutId="filterActive"
                    className="absolute inset-0 rounded-full"
                    style={{ background: 'linear-gradient(135deg, #FF2D78 0%, #9B30FF 100%)' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
                {counts && counts[cat.value] !== undefined && (
                  <span className={`relative z-10 ml-1.5 text-[9px] ${isActive ? 'text-white/60' : 'text-white/40'}`}>
                    {counts[cat.value]}
                  </span>
                )}
              </motion.button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
