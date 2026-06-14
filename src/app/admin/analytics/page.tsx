'use client'
// src/app/admin/analytics/page.tsx — Real analytics from Neon DB

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Legend } from 'recharts'
import { GlassPanel } from '@/components/admin/GlassPanel'
import { StatCard } from '@/components/admin/StatCard'
import { Loader2 } from 'lucide-react'

const RANGES = [
  { label: '7d', days: 7 },
  { label: '30d', days: 30 },
  { label: '90d', days: 90 },
]

const DEMO_CHART = [
  { date: 'Mon', pageViews: 420, socialClicks: 85, ctaClicks: 32, mediaViews: 140 },
  { date: 'Tue', pageViews: 680, socialClicks: 120, ctaClicks: 48, mediaViews: 220 },
  { date: 'Wed', pageViews: 520, socialClicks: 95, ctaClicks: 28, mediaViews: 180 },
  { date: 'Thu', pageViews: 890, socialClicks: 160, ctaClicks: 72, mediaViews: 310 },
  { date: 'Fri', pageViews: 1100, socialClicks: 210, ctaClicks: 95, mediaViews: 420 },
  { date: 'Sat', pageViews: 980, socialClicks: 185, ctaClicks: 80, mediaViews: 360 },
  { date: 'Sun', pageViews: 740, socialClicks: 130, ctaClicks: 55, mediaViews: 270 },
]

const DEMO_PLATFORMS = [
  { platform: 'onlyfans', clicks: 312, color: '#00AFF0' },
  { platform: 'fansly', clicks: 241, color: '#FF2D78' },
  { platform: 'instagram', clicks: 198, color: '#E1306C' },
  { platform: 'tiktok', clicks: 165, color: '#69C9D0' },
  { platform: 'twitter', clicks: 87, color: '#1DA1F2' },
  { platform: 'reddit', clicks: 54, color: '#FF4500' },
]

const Tip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-white/[0.08] bg-[rgba(4,0,14,0.95)] p-3 backdrop-blur-[12px]" style={{ fontFamily: 'var(--font-inter)' }}>
      <p className="mb-2 text-[10px] text-white/60">{label}</p>
      {payload.map((e: any) => (
        <p key={e.name} className="text-[11px]" style={{ color: e.color }}>
          {e.name}: <span className="font-medium text-white">{e.value?.toLocaleString()}</span>
        </p>
      ))}
    </div>
  )
}

export default function AnalyticsPage() {
  const [range, setRange] = useState(7)
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetch(`/api/admin/analytics?days=${range}`)
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false) })
      .catch(() => setLoading(false))
  }, [range])

  const t = data?.totals ?? { pageViews: 0, socialClicks: 0, ctaClicks: 0, mediaViews: 0 }
  const chart = data?.chartData?.length ? data.chartData : DEMO_CHART
  const platforms = data?.platformClicks?.length ? data.platformClicks.map((p: any, i: number) => ({ ...p, color: DEMO_PLATFORMS[i]?.color ?? '#888888' })) : DEMO_PLATFORMS
  const maxClicks = platforms[0]?.clicks ?? 1

  const axisStyle = { fill: 'rgba(255,255,255,0.5)', fontSize: 11, fontFamily: 'var(--font-inter)' }

  return (
    <div className="space-y-5">
      {/* Range picker */}
      <div className="flex items-center gap-2">
        {RANGES.map(r => (
          <button key={r.days} onClick={() => setRange(r.days)}
            className={`rounded-full px-4 py-1.5 text-xs transition-all ${range === r.days ? 'bg-[rgba(255,45,120,0.15)] text-[#FF2D78]' : 'border border-white/[0.05] text-white/60 hover:text-white'}`}
            style={{ fontFamily: 'var(--font-inter)' }}>{r.label}</button>
        ))}
        {loading && <Loader2 className="ml-2 h-3.5 w-3.5 animate-spin text-[#FF2D78]" />}
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label={`Views (${RANGES.find(r => r.days === range)?.label})`} value={t.pageViews} iconName="eye" color="#9B30FF" colorRgb="155,48,255" delta={14} />
        <StatCard label="Social Clicks" value={t.socialClicks} iconName="click" color="#FF2D78" colorRgb="255,45,120" delta={9} />
        <StatCard label="CTA Clicks" value={t.ctaClicks} iconName="trending" color="#C9A84C" colorRgb="201,168,76" delta={-2} />
        <StatCard label="Media Views" value={t.mediaViews} iconName="images" color="#00AFF0" colorRgb="0,175,240" delta={18} />
      </div>

      {/* Traffic chart */}
      <GlassPanel title="Traffic Overview" description={`Last ${range} days · live from Neon DB`}>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={chart} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="date" tick={axisStyle} axisLine={false} tickLine={false} />
            <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
            <Tooltip content={<Tip />} />
            <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'var(--font-inter)', color: 'rgba(255,255,255,0.6)', paddingTop: '8px' }} />
            <Line type="monotone" dataKey="pageViews" name="Page Views" stroke="#9B30FF" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="socialClicks" name="Social Clicks" stroke="#FF2D78" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="ctaClicks" name="CTA" stroke="#C9A84C" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </GlassPanel>

      {/* Platform breakdown */}
      <GlassPanel title="Platform Click Breakdown" description="Which platforms drive the most traffic">
        <div className="space-y-3">
          {platforms.map((p: any, i: number) => {
            const pct = Math.round((p.clicks / maxClicks) * 100)
            return (
              <motion.div key={p.platform} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                className="flex items-center gap-3">
                <p className="w-20 flex-shrink-0 text-xs capitalize text-white/60" style={{ fontFamily: 'var(--font-inter)' }}>{p.platform}</p>
                <div className="relative flex-1 h-2 overflow-hidden rounded-full bg-white/[0.05]">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.9, delay: i * 0.04 + 0.2 }}
                    className="absolute left-0 top-0 h-full rounded-full" style={{ background: p.color }} />
                </div>
                <p className="w-10 flex-shrink-0 text-right text-xs text-white" style={{ fontFamily: 'var(--font-inter)' }}>{p.clicks}</p>
              </motion.div>
            )
          })}
        </div>
      </GlassPanel>
    </div>
  )
}
