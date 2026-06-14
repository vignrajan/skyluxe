'use client'
// src/app/error.tsx
// Global error boundary — catches unhandled RSC errors in production

import { useEffect } from 'react'
import Link from 'next/link'

interface Props {
  error: Error & { digest?: string }
  reset: () => void
}

export default function GlobalError({ error, reset }: Props) {
  useEffect(() => {
    console.error('[Global Error]', error)
  }, [error])

  const isDbError = error.message?.toLowerCase().includes('connection') ||
    error.message?.toLowerCase().includes('database') ||
    error.message?.toLowerCase().includes('neon') ||
    error.message?.toLowerCase().includes('prisma')

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black px-4 text-center">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.04]"
          style={{ background: 'radial-gradient(circle, #FF2D78 0%, transparent 70%)' }} />
      </div>

      <p className="text-eyebrow mb-4">Error</p>
      <h1 className="mb-3 text-4xl text-white" style={{ fontFamily: 'var(--font-cormorant)' }}>
        {isDbError ? 'Service Temporarily Unavailable' : 'Something went wrong'}
      </h1>
      <p className="mb-8 max-w-sm text-sm text-white/50" style={{ fontFamily: 'var(--font-inter)' }}>
        {isDbError
          ? 'The database is waking up. Please try again in a moment.'
          : 'An unexpected error occurred. Please try again or return home.'}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={reset}
          className="rounded-full px-6 py-2.5 text-sm font-medium text-white"
          style={{ background: 'linear-gradient(135deg,#FF2D78,#9B30FF)', fontFamily: 'var(--font-inter)' }}>
          Try Again
        </button>
        <Link href="/"
          className="rounded-full border border-white/[0.08] px-6 py-2.5 text-sm text-white/60 transition-all hover:text-white"
          style={{ fontFamily: 'var(--font-inter)' }}>
          Go Home
        </Link>
      </div>

      {process.env.NODE_ENV === 'development' && error.digest && (
        <p className="mt-6 text-[10px] text-white/35" style={{ fontFamily: 'monospace' }}>
          Digest: {error.digest}
        </p>
      )}
    </main>
  )
}
