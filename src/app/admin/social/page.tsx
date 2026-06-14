'use client'
// src/app/admin/social/page.tsx — Social links editor (real DB save)

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Save, Loader2, GripVertical } from 'lucide-react'
import { GlassPanel } from '@/components/admin/GlassPanel'
import { toast } from 'sonner'

const PLATFORM_META: Record<string, { emoji: string; color: string }> = {
  onlyfans: { emoji: '🔵', color: '#00AFF0' },
  fansly: { emoji: '🔥', color: '#FF2D78' },
  instagram: { emoji: '📸', color: '#E1306C' },
  tiktok: { emoji: '🎵', color: '#69C9D0' },
  twitter: { emoji: '🐦', color: '#1DA1F2' },
  reddit: { emoji: '🤖', color: '#FF4500' },
  telegram: { emoji: '✈️', color: '#2CA5E0' },
  snapchat: { emoji: '👻', color: '#FFFC00' },
  youtube: { emoji: '▶️', color: '#FF0000' },
}

interface SocialLink {
  id: string; platform: string; label?: string; url: string
  isActive: boolean; isPrimary: boolean; sortOrder: number; glowColor: string
}

export default function SocialLinksPage() {
  const [links, setLinks] = useState<SocialLink[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    fetch('/api/admin/social').then(r => r.json()).then(d => { setLinks(d); setLoading(false) }).catch(() => setLoading(false))
  }, [])

  const update = (id: string, field: keyof SocialLink, value: string | boolean) => {
    setLinks(p => p.map(l => l.id === id ? { ...l, [field]: value } : l))
  }

  const handleSave = async () => {
    setSaving(true)
    const res = await fetch('/api/admin/social', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(links),
    })
    setSaving(false)
    if (res.ok) { setSaved(true); setTimeout(() => setSaved(false), 2500); toast.success('Social links saved') }
    else toast.error('Save failed')
  }

  if (loading) return <div className="flex h-64 items-center justify-center"><Loader2 className="h-5 w-5 animate-spin text-[#FF2D78]" /></div>

  const Toggle = ({ val, set }: { val: boolean; set: (v: boolean) => void }) => (
    <button onClick={() => set(!val)} className={`relative flex-shrink-0 h-5 w-9 rounded-full transition-colors duration-200 ${val ? 'bg-[#FF2D78]' : 'bg-white/[0.08]'}`}>
      <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform duration-200 ${val ? 'translate-x-4' : 'translate-x-0.5'}`} />
    </button>
  )

  return (
    <div className="space-y-5">
      <GlassPanel title="Social Platform Links"
        description="Configure which platforms appear on your public profile"
        actions={
          <button onClick={handleSave} disabled={saving}
            className="flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-white disabled:opacity-60"
            style={{ background: saved ? 'linear-gradient(135deg,#22c55e,#16a34a)' : 'linear-gradient(135deg,#FF2D78,#9B30FF)', fontFamily: 'var(--font-inter)' }}>
            {saving ? <Loader2 className="h-3 w-3 animate-spin" /> : <Save className="h-3 w-3" />}
            {saved ? 'Saved!' : 'Save'}
          </button>
        }
      >
        <div className="space-y-2">
          {links.map(link => {
            const meta = PLATFORM_META[link.platform] ?? { emoji: '🔗', color: '#888888' }
            return (
              <motion.div key={link.id} layout
                className={`flex items-center gap-3 rounded-xl border p-3 transition-all ${link.isActive ? 'border-white/[0.06] bg-white/[0.025]' : 'border-white/[0.02] opacity-50'}`}>

                {/* Drag handle */}
                <GripVertical className="h-4 w-4 flex-shrink-0 cursor-grab text-white/30" />

                {/* Platform icon */}
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-base" style={{ background: `${meta.color}14` }}>
                  {meta.emoji}
                </div>

                {/* Label */}
                <div className="flex w-20 flex-shrink-0 flex-col">
                  <p className="text-xs capitalize text-white" style={{ fontFamily: 'var(--font-inter)' }}>{link.label ?? link.platform}</p>
                  {link.isPrimary && <span className="mt-0.5 text-[8px] tracking-[0.1em] text-[#FF2D78]" style={{ fontFamily: 'var(--font-inter)' }}>VIP</span>}
                </div>

                {/* URL */}
                <input type="url" value={link.url} onChange={e => update(link.id, 'url', e.target.value)}
                  placeholder={`https://${link.platform}.com/...`} disabled={!link.isActive}
                  className="flex-1 min-w-0 rounded-lg border border-white/[0.04] bg-white/[0.02] px-3 py-2 text-xs text-white placeholder-white/30 outline-none focus:border-[rgba(255,45,120,0.3)] disabled:cursor-not-allowed"
                  style={{ fontFamily: 'var(--font-inter)' }} />

                {/* Enable toggle */}
                <Toggle val={link.isActive} set={v => update(link.id, 'isActive', v)} />
              </motion.div>
            )
          })}
        </div>
      </GlassPanel>
    </div>
  )
}
