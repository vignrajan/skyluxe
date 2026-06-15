// src/app/api/analytics/route.ts

export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { type, target, metadata } = body

    if (!type) {
      return NextResponse.json({ error: 'Missing type' }, { status: 400 })
    }

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    // Create raw event
    await prisma.analyticsEvent.create({
      data: { type, target, metadata },
    })

    // Upsert daily stats
    const increment: Record<string, { increment: number }> = {}
    if (type === 'page_view') increment.pageViews = { increment: 1 }
    else if (type === 'social_click') increment.socialClicks = { increment: 1 }
    else if (type === 'cta_click') increment.ctaClicks = { increment: 1 }
    else if (type === 'gallery_view') increment.mediaViews = { increment: 1 }

    if (Object.keys(increment).length > 0) {
      await prisma.dailyStats.upsert({
        where: { date: today },
        update: increment,
        create: {
          date: today,
          pageViews: type === 'page_view' ? 1 : 0,
          socialClicks: type === 'social_click' ? 1 : 0,
          ctaClicks: type === 'cta_click' ? 1 : 0,
          mediaViews: type === 'gallery_view' ? 1 : 0,
        },
      })
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[analytics] Error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
