// src/app/not-found.tsx
// Custom 404 page — luxury design matching brand

import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '404 — Page Not Found',
  description: 'The page you are looking for does not exist.',
}

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black px-4 text-center">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.06]"
          style={{ background: 'radial-gradient(circle, #FF2D78 0%, transparent 70%)' }} />
      </div>

      <p className="text-eyebrow mb-6">Error 404</p>

      <h1 className="font-display mb-4"
        style={{ fontSize: 'clamp(5rem, 20vw, 12rem)', lineHeight: 1, color: '#fff', fontFamily: 'var(--font-cormorant)' }}>
        404
      </h1>

      <p className="mb-2 text-xl text-white/40" style={{ fontFamily: 'var(--font-cormorant)' }}>
        This page does not exist
      </p>
      <p className="mb-10 text-sm text-white/40" style={{ fontFamily: 'var(--font-inter)' }}>
        The link may be broken or the page has been removed.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link href="/"
          className="rounded-full px-6 py-2.5 text-sm font-medium text-white transition-all hover:opacity-90"
          style={{ background: 'linear-gradient(135deg,#FF2D78,#9B30FF)', fontFamily: 'var(--font-inter)' }}>
          Go Home
        </Link>
        <Link href="/gallery"
          className="rounded-full border border-white/[0.08] px-6 py-2.5 text-sm text-white/60 transition-all hover:border-white/20 hover:text-white"
          style={{ fontFamily: 'var(--font-inter)' }}>
          View Gallery
        </Link>
      </div>
    </main>
  )
}
