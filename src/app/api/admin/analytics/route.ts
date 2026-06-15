// src/app/api/admin/analytics/route.ts — Dashboard analytics aggregation

export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(req: Request) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const range = parseInt(searchParams.get('days') ?? '7')

  const since = new Date()
  since.setDate(since.getDate() - range)

  try {
    const [dailyStats, socialClicks, galleryCount, subscriberCount, mediaCount] = await Promise.all([
      prisma.dailyStats.findMany({
        where: { date: { gte: since } },
        orderBy: { date: 'asc' },
      }),
      prisma.analyticsEvent.groupBy({
        by: ['target'],
        where: { type: 'social_click', createdAt: { gte: since }, target: { not: null } },
        _count: { _all: true },
        orderBy: { _count: { target: 'desc' } },
        take: 10,
      }),
      prisma.mediaItem.count(),
      prisma.newsletterSubscriber.count({ where: { isActive: true } }),
      prisma.mediaItem.count({ where: { isDraft: false } }),
    ])

    const totals = dailyStats.reduce(
      (acc, d) => ({
        pageViews: acc.pageViews + d.pageViews,
        socialClicks: acc.socialClicks + d.socialClicks,
        ctaClicks: acc.ctaClicks + d.ctaClicks,
        mediaViews: acc.mediaViews + d.mediaViews,
      }),
      { pageViews: 0, socialClicks: 0, ctaClicks: 0, mediaViews: 0 }
    )

    return NextResponse.json({
      totals,
      galleryCount,
      mediaCount,
      subscriberCount,
      chartData: dailyStats.map((d) => ({
        date: d.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        pageViews: d.pageViews,
        socialClicks: d.socialClicks,
        ctaClicks: d.ctaClicks,
        mediaViews: d.mediaViews,
      })),
      platformClicks: socialClicks.map((c) => ({
        platform: c.target,
        clicks: c._count._all,
      })),
    })
  } catch {
    // Return empty data if DB not connected yet
    return NextResponse.json({
      totals: { pageViews: 0, socialClicks: 0, ctaClicks: 0, mediaViews: 0 },
      galleryCount: 0, mediaCount: 0, subscriberCount: 0,
      chartData: [], platformClicks: [],
    })
  }
}
