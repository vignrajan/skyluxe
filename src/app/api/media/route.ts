// src/app/api/media/route.ts — GET list, DELETE bulk

export const dynamic = 'force-dynamic'


import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma, withRetry } from '@/lib/prisma'
import { deleteFromCloudinary } from '@/lib/cloudinary'

// GET /api/media?page=1&limit=20&category=&isPremium=&search=

export async function GET(req: NextRequest) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const page = parseInt(searchParams.get('page') ?? '1')
  const limit = parseInt(searchParams.get('limit') ?? '20')
  const category = searchParams.get('category') ?? undefined
  const isPremium = searchParams.get('isPremium') === 'true' ? true : searchParams.get('isPremium') === 'false' ? false : undefined
  const search = searchParams.get('search') ?? undefined

  const where = {
    ...(category && { category }),
    ...(isPremium !== undefined && { isPremium }),
    ...(search && { title: { contains: search, mode: 'insensitive' as const } }),
  }

  try {
    const [items, total] = await withRetry(() =>
      Promise.all([
        prisma.mediaItem.findMany({
          where,
          orderBy: { createdAt: 'desc' },
          skip: (page - 1) * limit,
          take: limit,
        }),
        prisma.mediaItem.count({ where }),
      ])
    )
    return NextResponse.json({ items, total, page, pages: Math.ceil(total / limit) })
  } catch (err) {
    console.error('[Media GET]', err)
    return NextResponse.json({ error: 'Database unavailable — please try again in a moment' }, { status: 503 })
  }
}

// DELETE /api/media — bulk delete by ids[]

export async function DELETE(req: NextRequest) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { ids } = await req.json() as { ids: string[] }
  if (!ids?.length) return NextResponse.json({ error: 'No IDs provided' }, { status: 400 })

  try {
    // Fetch cloudinary IDs before deletion
    const items = await withRetry(() =>
      prisma.mediaItem.findMany({
        where: { id: { in: ids } },
        select: { cloudinaryId: true, mediaType: true },
      })
    )

    // Delete from Cloudinary
    await Promise.allSettled(
      items.map(i => deleteFromCloudinary(i.cloudinaryId, i.mediaType as 'image' | 'video'))
    )

    // Delete from DB
    await withRetry(() => prisma.mediaItem.deleteMany({ where: { id: { in: ids } } }))

    return NextResponse.json({ success: true, deleted: ids.length })
  } catch (err) {
    console.error('[Media DELETE]', err)
    return NextResponse.json({ error: 'Database unavailable — please try again in a moment' }, { status: 503 })
  }
}

