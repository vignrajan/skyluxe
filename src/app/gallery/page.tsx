// src/app/gallery/page.tsx
// Gallery page — SSR initial data fetch + client shell for infinite scroll
// Public page — no auth required
export const dynamic = 'force-dynamic'

import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import { GalleryClient } from './GalleryClient'
import { Navbar } from '@/components/layout/Navbar'
import { getPublicData } from '@/lib/public-profile'
import type { MediaItem } from '@/components/gallery/types'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Exclusive photography and video content — fashion, lifestyle, and premium collections.',
  openGraph: {
    title: 'Gallery | Skyluxe',
    description: 'Exclusive photography and video content.',
    type: 'website',
  },
}

// Revalidate every 30 seconds (ISR)
export const revalidate = 30

async function getInitialItems(): Promise<{ items: MediaItem[]; total: number }> {
  try {
    const [items, total] = await Promise.all([
      prisma.mediaItem.findMany({
        where: { isDraft: false },
        orderBy: [{ sortOrder: 'asc' }, { publishedAt: 'desc' }],
        take: 12,
        select: {
          id: true, title: true, description: true,
          cloudinaryUrl: true, thumbnailUrl: true,
          mediaType: true, category: true, tags: true,
          isPremium: true, isTeaser: true,
          width: true, height: true, duration: true,
          publishedAt: true, viewCount: true,
        },
      }),
      prisma.mediaItem.count({ where: { isDraft: false } }),
    ])
    return { items: items as MediaItem[], total }
  } catch {
    return { items: [], total: 0 }
  }
}

export default async function GalleryPage() {
  const [{ items, total }, { profile }] = await Promise.all([
    getInitialItems(),
    getPublicData(),
  ])

  return (
    <>
      <Navbar name={profile.name} ctaUrl={profile.onlyfansUrl} />
      <main className="min-h-screen bg-black">
      {/* ── Hero Header ───────────────────────────────────────────────── */}
      <div className="relative overflow-hidden border-b border-white/[0.04] pb-8 pt-28">
        {/* Ambient orbs */}
        <div className="pointer-events-none absolute -left-32 top-0 h-[400px] w-[400px] rounded-full opacity-[0.07]"
          style={{ background: 'radial-gradient(circle, #9B30FF 0%, transparent 70%)' }} />
        <div className="pointer-events-none absolute -right-32 top-10 h-[300px] w-[300px] rounded-full opacity-[0.05]"
          style={{ background: 'radial-gradient(circle, #FF2D78 0%, transparent 70%)' }} />

        <div className="mx-auto max-w-7xl px-4">
          <p className="text-eyebrow mb-3">Skyluxe</p>
          <h1
            className="font-display text-white"
            style={{ fontSize: 'clamp(3.5rem, 10vw, 7rem)' }}
          >
            Gallery
          </h1>
          <p
            className="mt-4 max-w-md font-body"
            style={{ fontSize: '1.0625rem', color: '#86868B', letterSpacing: '-0.01em' }}
          >
            Fashion · Lifestyle · Exclusive Content
          </p>
        </div>
      </div>

      {/* ── Gallery Content ─────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-6">
        <GalleryClient initialItems={items} initialTotal={total} />
      </div>
    </main>
    </>
  )
}
