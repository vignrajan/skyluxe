'use client'
// src/app/gallery/GalleryClient.tsx
// Client shell — handles fetching, infinite scroll, filter, lightbox

import { useState, useEffect, useCallback, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { GalleryCard } from '@/components/gallery/GalleryCard'
import { GalleryFilterBar } from '@/components/gallery/GalleryFilterBar'
import { GalleryLightbox } from '@/components/gallery/GalleryLightbox'
import { Loader2 } from 'lucide-react'
import type { MediaItem, GalleryCategory } from '@/components/gallery/types'

// ── Skeleton card ────────────────────────────────────────────────────────────
function SkeletonCard({ h }: { h: number }) {
  return (
    <div className="masonry-item">
      <div className="shimmer rounded-xl" style={{ height: `${h}px` }} />
    </div>
  )
}

const SKELETON_HEIGHTS = [320, 240, 400, 280, 360, 220, 340, 260, 300, 380, 250, 310]

export function GalleryClient({ initialItems, initialTotal }: { initialItems: MediaItem[]; initialTotal: number }) {
  const [items, setItems] = useState<MediaItem[]>(initialItems)
  const [total, setTotal] = useState(initialTotal)
  const [category, setCategory] = useState<GalleryCategory>('all')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(initialTotal > 12)
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const loaderRef = useRef<HTMLDivElement>(null)
  const prevCategory = useRef<GalleryCategory>('all')

  // Fetch items (reset or append)
  const fetchItems = useCallback(async (cat: GalleryCategory, p: number, append = false) => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ page: String(p), limit: '12', category: cat.toLowerCase() })
      const res = await fetch(`/api/gallery?${params}`)
      const data = await res.json()
      setItems(prev => append ? [...prev, ...data.items] : data.items)
      setTotal(data.total)
      setHasMore(data.hasMore)
    } catch {}
    setLoading(false)
  }, [])

  // Category change — reset to page 1
  const handleCategoryChange = (cat: GalleryCategory) => {
    if (cat === category) return
    prevCategory.current = category
    setCategory(cat)
    setPage(1)
    fetchItems(cat, 1, false)
  }

  // Infinite scroll via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          const nextPage = page + 1
          setPage(nextPage)
          fetchItems(category, nextPage, true)
        }
      },
      { rootMargin: '200px' }
    )
    if (loaderRef.current) observer.observe(loaderRef.current)
    return () => observer.disconnect()
  }, [hasMore, loading, page, category, fetchItems])

  // Lightbox navigation — only non-locked items
  const openableItems = items.filter(i => !(i.isPremium && !i.isTeaser))

  const handleOpen = (item: MediaItem) => {
    const idx = openableItems.findIndex(i => i.id === item.id)
    if (idx !== -1) setLightboxIdx(idx)
  }

  const isEmpty = items.length === 0 && !loading

  return (
    <>
      {/* Filter bar */}
      <GalleryFilterBar active={category} onChange={handleCategoryChange} />

      {/* Count */}
      <AnimatePresence mode="wait">
        <motion.p
          key={category}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 mb-5 text-xs text-white/45"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          {loading && page === 1 ? 'Loading...' : `${total} items`}
          {category !== 'all' && <span className="ml-2 capitalize text-white/60">· {category}</span>}
        </motion.p>
      </AnimatePresence>

      {/* Masonry grid */}
      {isEmpty ? (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center gap-4 py-32 text-center"
        >
          <div className="text-5xl opacity-20">🖼</div>
          <p className="text-lg text-white/20" style={{ fontFamily: 'var(--font-cormorant)' }}>
            No content yet
          </p>
          <p className="text-xs text-white/40" style={{ fontFamily: 'var(--font-inter)' }}>
            Upload media from the admin dashboard
          </p>
        </motion.div>
      ) : (
        <div className="masonry-grid">
          <AnimatePresence>
            {(loading && page === 1 ? SKELETON_HEIGHTS : []).map((h, i) => (
              <SkeletonCard key={`sk-${i}`} h={h} />
            ))}
          </AnimatePresence>

          {!(loading && page === 1) && items.map((item, i) => (
            <GalleryCard
              key={item.id}
              item={item}
              index={i}
              onOpen={handleOpen}
            />
          ))}
        </div>
      )}

      {/* Infinite scroll sentinel */}
      <div ref={loaderRef} className="py-8 flex justify-center">
        {loading && page > 1 && (
          <Loader2 className="h-5 w-5 animate-spin text-[#FF2D78]" />
        )}
        {!hasMore && items.length > 0 && (
          <p className="text-[10px] tracking-[0.2em] uppercase text-white/35" style={{ fontFamily: 'var(--font-inter)' }}>
            · End of Gallery ·
          </p>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <GalleryLightbox
            items={openableItems}
            initialIndex={lightboxIdx}
            onClose={() => setLightboxIdx(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
