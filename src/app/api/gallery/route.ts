// src/app/api/gallery/route.ts

export const dynamic = 'force-dynamic'


// Public gallery API — no auth required, only returns published items


import { NextRequest, NextResponse } from 'next/server'
import { prisma, withRetry } from '@/lib/prisma'

export const runtime = 'nodejs'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const page     = Math.max(1, parseInt(searchParams.get('page')     ?? '1'))
  const limit    = Math.min(24, parseInt(searchParams.get('limit')   ?? '12'))
  const category = searchParams.get('category')?.toLowerCase() ?? undefined

  const where = {
    isDraft: false,
    ...(category && category !== 'all' && { category }),
  }

  try {
    const [items, total] = await withRetry(() =>
      Promise.all([
        prisma.mediaItem.findMany({
          where,
          orderBy: [{ sortOrder: 'asc' }, { publishedAt: 'desc' }],
          skip: (page - 1) * limit,
          take: limit,
          select: {
            id:           true,
            title:        true,
            description:  true,
            cloudinaryUrl: true,
            thumbnailUrl: true,
            mediaType:    true,
            category:     true,
            tags:         true,
            isPremium:    true,
            isTeaser:     true,
            width:        true,
            height:       true,
            duration:     true,
            publishedAt:  true,
            viewCount:    true,
          },
        }),
        prisma.mediaItem.count({ where }),
      ])
    )

    return NextResponse.json(
      { items, total, page, pages: Math.ceil(total / limit), hasMore: page * limit < total },
      { headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=120' } }
    )
  } catch (error) {
    console.error('[Gallery API]', error)
    // Return error flag so client can show fallback, not silent empty
    return NextResponse.json(
      { items: [], total: 0, page: 1, pages: 0, hasMore: false, dbError: true },
      { status: 503 }
    )
  }
}

// Track view count

export async function POST(req: NextRequest) {
  try {
    const { id } = await req.json()
    if (!id) return NextResponse.json({ ok: false })
    await withRetry(() =>
      prisma.mediaItem.update({ where: { id }, data: { viewCount: { increment: 1 } } })
    )
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false })
  }
}
