'use client'
// src/components/admin/StatCard.tsx — Animated stat card (iconName string — avoids Server→Client serialization)

import { motion } from 'framer-motion'
import { Eye, MousePointerClick, TrendingUp, Images, Users, BarChart3, Mail, Star } from 'lucide-react'
import { useEffect, useState } from 'react'

const ICONS = {
  eye: Eye, click: MousePointerClick, trending: TrendingUp,
  images: Images, users: Users, chart: BarChart3, mail: Mail, star: Star,
} as const

export type IconName = keyof typeof ICONS

function useCountUp(target: number, duration = 1.6) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (target === 0) { setCount(0); return }
    let start: number | null = null
    const step = (t: number) => {
      if (!start) start = t
      const p = Math.min((t - start) / (duration * 1000), 1)
      setCount(Math.floor((1 - Math.pow(1 - p, 4)) * target))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration])
  return count
}

interface StatCardProps {
  label: string; value: number; iconName: IconName
  suffix?: string; color?: string; colorRgb?: string; delta?: number
}

export function StatCard({ label, value, iconName, suffix = '', color = '#FF2D78', colorRgb = '255,45,120', delta }: StatCardProps) {
  const count = useCountUp(value)
  const Icon = ICONS[iconName]

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden rounded-2xl border border-white/[0.05] bg-white/[0.025] p-5 backdrop-blur-[12px]">
      {/* Glow */}
      <div className="pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-full opacity-[0.08]"
        style={{ background: `radial-gradient(circle, rgba(${colorRgb},1) 0%, transparent 70%)` }} />

      {/* Icon */}
      <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl" style={{ background: `rgba(${colorRgb},0.1)` }}>
        <Icon className="h-4 w-4" style={{ color }} />
      </div>

      {/* Value */}
      <p className="text-3xl font-light text-white tabular-nums" style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2.1rem' }}>
        {count.toLocaleString()}{suffix}
      </p>

      {/* Label + delta */}
      <div className="mt-1.5 flex items-center justify-between gap-2">
        <p className="text-xs text-white/60 leading-tight" style={{ fontFamily: 'var(--font-inter)', letterSpacing: '0.05em' }}>{label}</p>
        {delta !== undefined && (
          <span className={`flex-shrink-0 text-[10px] font-medium ${delta >= 0 ? 'text-emerald-400' : 'text-red-400'}`} style={{ fontFamily: 'var(--font-inter)' }}>
            {delta >= 0 ? '↑' : '↓'} {Math.abs(delta)}%
          </span>
        )}
      </div>
    </motion.div>
  )
}
