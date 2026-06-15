// src/app/admin/page.tsx — Overview dashboard
export const dynamic = 'force-dynamic'

import { GlassPanel } from '@/components/admin/GlassPanel'
import { StatCard } from '@/components/admin/StatCard'
import { OverviewCharts } from '@/components/admin/OverviewCharts'
import { prisma } from '@/lib/prisma'

async function getStats() {
  try {
    const since7d = new Date(); since7d.setDate(since7d.getDate() - 7)
    const [galleryCount, subCount, dailyStats] = await Promise.all([
      prisma.mediaItem.count(),
      prisma.newsletterSubscriber.count({ where: { isActive: true } }),
      prisma.dailyStats.findMany({ where: { date: { gte: since7d } }, orderBy: { date: 'asc' } }),
    ])
    const t = dailyStats.reduce((a, d) => ({ v: a.v + d.pageViews, s: a.s + d.socialClicks, c: a.c + d.ctaClicks }), { v: 0, s: 0, c: 0 })
    return {
      views: t.v, clicks: t.s, ctas: t.c, galleryCount, subCount,
      chart: dailyStats.map(d => ({ date: d.date.toLocaleDateString('en-US', { weekday: 'short' }), pageViews: d.pageViews, socialClicks: d.socialClicks, ctaClicks: d.ctaClicks })),
    }
  } catch { return { views: 0, clicks: 0, ctas: 0, galleryCount: 0, subCount: 0, chart: [] } }
}

export default async function AdminOverview() {
  const s = await getStats()
  return (
    <div className="space-y-5">
      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Page Views (7d)" value={s.views} iconName="eye" color="#9B30FF" colorRgb="155,48,255" delta={12} />
        <StatCard label="Social Clicks (7d)" value={s.clicks} iconName="click" color="#FF2D78" colorRgb="255,45,120" delta={8} />
        <StatCard label="CTA Conversions" value={s.ctas} iconName="trending" color="#C9A84C" colorRgb="201,168,76" delta={-3} />
        <StatCard label="Media Items" value={s.galleryCount} iconName="images" color="#00AFF0" colorRgb="0,175,240" />
      </div>

      {/* Charts */}
      <GlassPanel title="7-Day Activity" description="Traffic and engagement overview">
        <OverviewCharts data={s.chart} />
      </GlassPanel>

      {/* Newsletter + Quick Actions */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <GlassPanel title="Newsletter">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-4xl font-light text-white" style={{ fontFamily: 'var(--font-cormorant)' }}>
                {s.subCount.toLocaleString()}
              </p>
              <p className="mt-1 text-xs text-white/60" style={{ fontFamily: 'var(--font-inter)' }}>Active subscribers</p>
            </div>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.02] text-2xl">✉️</div>
          </div>
        </GlassPanel>

        <GlassPanel title="Quick Actions">
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Upload Media', href: '/admin/media', emoji: '🖼' },
              { label: 'Edit Profile', href: '/admin/profile', emoji: '👤' },
              { label: 'Schedule Post', href: '/admin/scheduler', emoji: '📅' },
              { label: 'Social Links', href: '/admin/social', emoji: '🔗' },
            ].map((a) => (
              <a key={a.href} href={a.href}
                className="flex items-center gap-2 rounded-xl border border-white/[0.04] bg-white/[0.02] px-3 py-3 text-xs text-white/60 transition-all hover:border-[rgba(255,45,120,0.2)] hover:text-white"
                style={{ fontFamily: 'var(--font-inter)' }}>
                <span className="text-lg">{a.emoji}</span>{a.label}
              </a>
            ))}
          </div>
        </GlassPanel>
      </div>
    </div>
  )
}
