'use client'
// src/app/admin/profile/page.tsx — Creator profile editor with Cloudinary avatar

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Save, Loader2, Upload, User, CheckCircle2 } from 'lucide-react'
import { GlassPanel } from '@/components/admin/GlassPanel'
import { toast } from 'sonner'

const PLATFORMS = [
  { id: 'onlyfans', label: 'OnlyFans', color: '#00AFF0' },
  { id: 'fansly', label: 'Fansly', color: '#FF2D78' },
  { id: 'instagram', label: 'Instagram', color: '#E1306C' },
  { id: 'tiktok', label: 'TikTok', color: '#69C9D0' },
  { id: 'twitter', label: 'Twitter / X', color: '#1DA1F2' },
  { id: 'reddit', label: 'Reddit', color: '#FF4500' },
  { id: 'telegram', label: 'Telegram', color: '#2CA5E0' },
  { id: 'snapchat', label: 'Snapchat', color: '#FFFC00' },
  { id: 'youtube', label: 'YouTube', color: '#FF0000' },
]

function Field({ label, value, onChange, placeholder = '', type = 'text', multiline = false }: {
  label: string; value: string; onChange: (v: string) => void
  placeholder?: string; type?: string; multiline?: boolean
}) {
  const cls = "w-full rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-all focus:border-[rgba(255,45,120,0.45)] focus:bg-white/[0.04]"
  return (
    <div>
      <label className="mb-1.5 block text-[10px] tracking-[0.15em] uppercase text-white/60" style={{ fontFamily: 'var(--font-inter)' }}>{label}</label>
      {multiline
        ? <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={4} className={`${cls} resize-none`} style={{ fontFamily: 'var(--font-inter)' }} />
        : <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className={cls} style={{ fontFamily: 'var(--font-inter)' }} />}
    </div>
  )
}

export default function ProfileEditorPage() {
  const [displayName, setDisplayName] = useState('')
  const [tagline, setTagline] = useState('')
  const [bio, setBio] = useState('')
  const [location, setLocation] = useState('')
  const [ctaPrimary, setCtaPrimary] = useState('')
  const [ctaSecondary, setCtaSecondary] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('')
  const [avatarUploading, setAvatarUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(true)
  const avatarRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    fetch('/api/admin/profile').then(r => r.json()).then(p => {
      if (p.error) return
      setDisplayName(p.displayName ?? '')
      setTagline(p.tagline ?? '')
      setBio(p.bio ?? '')
      setLocation(p.location ?? '')
      setCtaPrimary(p.ctaPrimaryLabel ?? '')
      setCtaSecondary(p.ctaSecondaryLabel ?? '')
      setAvatarUrl(p.avatarUrl ?? '')
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const handleAvatarUpload = async (file: File) => {
    setAvatarUploading(true)
    const fd = new FormData()
    fd.append('file', file)
    fd.append('title', 'avatar')
    fd.append('category', 'other')
    const res = await fetch('/api/upload', { method: 'POST', body: fd })
    const data = await res.json()
    if (data.item) { setAvatarUrl(data.item.cloudinaryUrl); toast.success('Avatar uploaded') }
    else toast.error('Avatar upload failed')
    setAvatarUploading(false)
  }

  const handleSave = async () => {
    setSaving(true)
    const res = await fetch('/api/admin/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ displayName, tagline, bio, location, avatarUrl, ctaPrimaryLabel: ctaPrimary, ctaSecondaryLabel: ctaSecondary }),
    })
    setSaving(false)
    if (res.ok) { setSaved(true); setTimeout(() => setSaved(false), 2500); toast.success('Profile saved') }
    else toast.error('Save failed')
  }

  if (loading) return <div className="flex h-64 items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-[#FF2D78]" /></div>

  return (
    <div className="space-y-5">
      {/* Avatar */}
      <GlassPanel title="Profile Photo">
        <div className="flex items-center gap-5">
          <div className="relative h-20 w-20 flex-shrink-0">
            {avatarUrl
              ? <img src={avatarUrl} alt="avatar" className="h-20 w-20 rounded-2xl object-cover" />
              : <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF2D78]/20 to-[#9B30FF]/20 border border-white/[0.08]"><User className="h-8 w-8 text-white/40" /></div>}
            {avatarUploading && <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/60"><Loader2 className="h-5 w-5 animate-spin text-white" /></div>}
          </div>
          <div>
            <button onClick={() => avatarRef.current?.click()}
              className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-2.5 text-xs text-white transition-all hover:bg-white/[0.06]"
              style={{ fontFamily: 'var(--font-inter)' }}>
              <Upload className="h-3.5 w-3.5" /> Upload Photo
            </button>
            <input ref={avatarRef} type="file" accept="image/*" className="hidden" onChange={e => e.target.files?.[0] && handleAvatarUpload(e.target.files[0])} />
            <p className="mt-1.5 text-[10px] text-white/40" style={{ fontFamily: 'var(--font-inter)' }}>JPG, PNG, WebP · uploaded to Cloudinary CDN</p>
          </div>
        </div>
      </GlassPanel>

      {/* Basic info */}
      <GlassPanel title="Basic Information">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Display Name" value={displayName} onChange={setDisplayName} placeholder="Skyluxe" />
          <Field label="Location" value={location} onChange={setLocation} placeholder="Los Angeles, CA" />
          <div className="sm:col-span-2">
            <Field label="Hero Tagline" value={tagline} onChange={setTagline} placeholder="Luxury. Elegance. Exclusivity." />
          </div>
          <div className="sm:col-span-2">
            <Field label="About Bio" value={bio} onChange={setBio} placeholder="Tell your story..." multiline />
          </div>
        </div>
      </GlassPanel>

      {/* CTA */}
      <GlassPanel title="CTA Button Labels">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Primary CTA" value={ctaPrimary} onChange={setCtaPrimary} placeholder="Join OnlyFans" />
          <Field label="Secondary CTA" value={ctaSecondary} onChange={setCtaSecondary} placeholder="VIP Access" />
        </div>
      </GlassPanel>

      {/* Save */}
      <div className="flex justify-end">
        <motion.button onClick={handleSave} disabled={saving} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium text-white disabled:opacity-60 transition-all"
          style={{ background: saved ? 'linear-gradient(135deg,#22c55e,#16a34a)' : 'linear-gradient(135deg,#FF2D78,#9B30FF)', fontFamily: 'var(--font-inter)' }}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : saved ? <CheckCircle2 className="h-4 w-4" /> : <Save className="h-4 w-4" />}
          {saved ? 'Saved!' : saving ? 'Saving...' : 'Save Profile'}
        </motion.button>
      </div>
    </div>
  )
}
