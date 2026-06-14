'use client'
// src/components/admin/OverviewCharts.tsx — Recharts line+bar with dark theme

import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Legend } from 'recharts'

interface ChartPoint { date: string; pageViews: number; socialClicks: number; ctaClicks: number }

const DEMO: ChartPoint[] = [
  { date: 'Mon', pageViews: 420, socialClicks: 85, ctaClicks: 32 },
  { date: 'Tue', pageViews: 680, socialClicks: 120, ctaClicks: 48 },
  { date: 'Wed', pageViews: 520, socialClicks: 95, ctaClicks: 28 },
  { date: 'Thu', pageViews: 890, socialClicks: 160, ctaClicks: 72 },
  { date: 'Fri', pageViews: 1100, socialClicks: 210, ctaClicks: 95 },
  { date: 'Sat', pageViews: 980, socialClicks: 185, ctaClicks: 80 },
  { date: 'Sun', pageViews: 740, socialClicks: 130, ctaClicks: 55 },
]

const Tip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-white/[0.08] bg-[rgba(4,0,14,0.96)] p-3 backdrop-blur-[12px]" style={{ fontFamily: 'var(--font-inter)' }}>
      <p className="mb-2 text-[10px] text-white/60">{label}</p>
      {payload.map((e: any) => <p key={e.name} className="text-[11px]" style={{ color: e.color }}>{e.name}: <span className="font-medium text-white">{e.value?.toLocaleString()}</span></p>)}
    </div>
  )
}

const axis = { fill: 'rgba(255,255,255,0.5)', fontSize: 11, fontFamily: 'var(--font-inter)' }

export function OverviewCharts({ data }: { data: ChartPoint[] }) {
  const d = data.length ? data : DEMO
  return (
    <div className="space-y-8">
      {/* Line chart — page views */}
      <div>
        <p className="mb-3 text-[10px] tracking-[0.12em] uppercase text-white/50" style={{ fontFamily: 'var(--font-inter)' }}>Page Views</p>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={d} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.035)" />
            <XAxis dataKey="date" tick={axis} axisLine={false} tickLine={false} />
            <YAxis tick={axis} axisLine={false} tickLine={false} />
            <Tooltip content={<Tip />} />
            <Line type="monotone" dataKey="pageViews" name="Views" stroke="#9B30FF" strokeWidth={2} dot={{ fill: '#9B30FF', strokeWidth: 0, r: 2.5 }} activeDot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bar chart — social vs CTA */}
      <div>
        <p className="mb-3 text-[10px] tracking-[0.12em] uppercase text-white/50" style={{ fontFamily: 'var(--font-inter)' }}>Clicks by Type</p>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={d} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barGap={3}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.035)" />
            <XAxis dataKey="date" tick={axis} axisLine={false} tickLine={false} />
            <YAxis tick={axis} axisLine={false} tickLine={false} />
            <Tooltip content={<Tip />} />
            <Legend wrapperStyle={{ fontSize: '10px', fontFamily: 'var(--font-inter)', color: 'rgba(255,255,255,0.6)', paddingTop: '6px' }} />
            <Bar dataKey="socialClicks" name="Social" fill="#FF2D78" radius={[3, 3, 0, 0]} />
            <Bar dataKey="ctaClicks" name="CTA" fill="#C9A84C" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
