'use client'
// src/app/admin/scheduler/page.tsx — Content scheduler with draft/publish management

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { format, parseISO } from 'date-fns'
import { CalendarDays, Clock, Eye, EyeOff, Plus, Trash2, Lock, Loader2, Filter } from 'lucide-react'
import { GlassPanel } from '@/components/admin/GlassPanel'
import { toast } from 'sonner'

type Status = 'draft' | 'scheduled' | 'published'

interface ContentItem {
  id: string; title: string; category: string; mediaType: string
  isPremium: boolean; isTeaser: boolean; isDraft: boolean
  scheduledAt: string | null; publishedAt: string | null; createdAt: string
}

const STATUS = (item: ContentItem): Status => {
  if (!item.isDraft) return 'published'
  if (item.scheduledAt) return 'scheduled'
  return 'draft'
}

const STYLE: Record<Status, { label: string; bg: string; color: string }> = {
  published: { label: 'Published', bg: 'rgba(34,197,94,0.1)', color: '#22c55e' },
  scheduled: { label: 'Scheduled', bg: 'rgba(201,168,76,0.1)', color: '#C9A84C' },
  draft: { label: 'Draft', bg: 'rgba(80,80,80,0.12)', color: '#555555' },
}

export default function SchedulerPage() {
  const [items, setItems] = useState<ContentItem[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<Status | 'all'>('all')

  const fetch_ = async () => {
    setLoading(true)
    const res = await fetch('/api/media?limit=50')
    const data = await res.json()
    setItems(data.items ?? [])
    setLoading(false)
  }

  useEffect(() => { fetch_() }, [])

  const toggle = async (item: ContentItem) => {
    const res = await fetch(`/api/media/${item.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isDraft: !item.isDraft }),
    })
    if (res.ok) {
      setItems(p => p.map(i => i.id === item.id ? { ...i, isDraft: !i.isDraft, publishedAt: i.isDraft ? new Date().toISOString() : null } : i))
      toast.success(item.isDraft ? 'Published' : 'Moved to draft')
    }
  }

  const remove = async (id: string) => {
    const res = await fetch(`/api/media/${id}`, { method: 'DELETE' })
    if (res.ok) { setItems(p => p.filter(i => i.id !== id)); toast.success('Deleted') }
  }

  const filtered = filter === 'all' ? items : items.filter(i => STATUS(i) === filter)

  const counts = {
    published: items.filter(i => STATUS(i) === 'published').length,
    scheduled: items.filter(i => STATUS(i) === 'scheduled').length,
    draft: items.filter(i => STATUS(i) === 'draft').length,
  }

  return (
    <div className="space-y-5">
      {/* Status summary */}
      <div className="grid grid-cols-3 gap-3">
        {(['published', 'scheduled', 'draft'] as Status[]).map(s => {
          const st = STYLE[s]
          return (
            <motion.button key={s} onClick={() => setFilter(filter === s ? 'all' : s)}
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              className={`rounded-2xl border p-4 text-center transition-all ${filter === s ? 'border-[rgba(255,45,120,0.2)]' : 'border-white/[0.05]'} bg-white/[0.02]`}>
              <p className="text-3xl font-light" style={{ fontFamily: 'var(--font-cormorant)', color: st.color }}>{counts[s]}</p>
              <p className="mt-1 text-[10px] tracking-[0.15em] uppercase" style={{ color: st.color, fontFamily: 'var(--font-inter)' }}>{st.label}</p>
            </motion.button>
          )
        })}
      </div>

      {/* Content list */}
      <GlassPanel title="Content Items" description="Manage publish state and scheduling"
        actions={
          <div className="flex gap-2">
            <button onClick={() => setFilter('all')}
              className={`rounded-full px-3 py-1 text-[10px] transition-all ${filter === 'all' ? 'bg-[rgba(255,45,120,0.15)] text-[#FF2D78]' : 'text-white/60 hover:text-white'}`}
              style={{ fontFamily: 'var(--font-inter)' }}>All</button>
          </div>
        }
      >
        {loading ? (
          <div className="flex h-40 items-center justify-center"><Loader2 className="h-5 w-5 animate-spin text-[#FF2D78]" /></div>
        ) : filtered.length === 0 ? (
          <p className="py-10 text-center text-sm text-white/40" style={{ fontFamily: 'var(--font-inter)' }}>No items. Upload media first.</p>
        ) : (
          <div className="space-y-2">
            <AnimatePresence>
              {filtered.map(item => {
                const st = STATUS(item)
                const s = STYLE[st]
                return (
                  <motion.div key={item.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                    className="flex items-center gap-3 rounded-xl border border-white/[0.04] bg-white/[0.02] p-3 transition-colors hover:bg-white/[0.03]">
                    {/* Icon */}
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-white/[0.04]">
                      {item.isPremium ? <Lock className="h-3.5 w-3.5 text-[#C9A84C]" /> : <CalendarDays className="h-3.5 w-3.5 text-white/40" />}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-sm text-white" style={{ fontFamily: 'var(--font-inter)' }}>{item.title}</p>
                      <div className="mt-0.5 flex items-center gap-2">
                        <span className="text-[10px] capitalize text-white/60" style={{ fontFamily: 'var(--font-inter)' }}>{item.category}</span>
                        {item.scheduledAt && (
                          <span className="flex items-center gap-1 text-[10px] text-[#C9A84C]" style={{ fontFamily: 'var(--font-inter)' }}>
                            <Clock className="h-2.5 w-2.5" />
                            {format(parseISO(item.scheduledAt), 'MMM d')}
                          </span>
                        )}
                        {item.isTeaser && <span className="text-[10px] text-white/50" style={{ fontFamily: 'var(--font-inter)' }}>· Teaser</span>}
                      </div>
                    </div>

                    {/* Status */}
                    <span className="flex-shrink-0 rounded-full px-2.5 py-0.5 text-[9px] tracking-[0.1em] uppercase" style={{ background: s.bg, color: s.color, fontFamily: 'var(--font-inter)' }}>{s.label}</span>

                    {/* Actions */}
                    <div className="flex flex-shrink-0 gap-1">
                      <button onClick={() => toggle(item)} title={item.isDraft ? 'Publish' : 'Unpublish'}
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-white/50 hover:bg-white/[0.06] hover:text-white">
                        {item.isDraft ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                      </button>
                      <button onClick={() => remove(item.id)}
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-white/50 hover:bg-red-500/[0.1] hover:text-red-400">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        )}
      </GlassPanel>
    </div>
  )
}
