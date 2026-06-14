'use client'
// src/app/admin/media/page.tsx — Full Cloudinary media manager

import { useState, useCallback, useEffect } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Upload, Trash2, Edit3, CheckSquare, X, Loader2,
  Image as Img, Video, Lock, Search, Filter, RefreshCw,
} from 'lucide-react'
import { GlassPanel } from '@/components/admin/GlassPanel'
import { toast } from 'sonner'

type Category = 'all' | 'fashion' | 'lifestyle' | 'fitness' | 'bts' | 'travel' | 'premium' | 'other'

interface MediaItem {
  id: string; title: string; cloudinaryUrl: string; thumbnailUrl?: string
  mediaType: string; category: string; isPremium: boolean; isTeaser: boolean
  isDraft: boolean; tags: string[]; fileSize?: number; createdAt: string
}

interface UploadJob { name: string; progress: number; done: boolean; error?: string }

const CATEGORY_COLORS: Record<string, string> = {
  fashion: 'rgba(155,48,255,0.5)',
  lifestyle: 'rgba(201,168,76,0.4)',
  fitness: 'rgba(105,201,208,0.4)',
  bts: 'rgba(0,175,240,0.4)',
  travel: 'rgba(34,197,94,0.4)',
  premium: 'rgba(255,45,120,0.5)',
  other: 'rgba(100,100,100,0.3)',
}

// ── Upload dropzone ───────────────────────────────────────────────────────────
function UploadZone({ onUpload }: { onUpload: (files: File[]) => void }) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: onUpload,
    accept: { 'image/*': [], 'video/*': [] },
    maxFiles: 10,
    maxSize: 200 * 1024 * 1024,
  })

  return (
    <div {...getRootProps()} className={`group flex cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed py-10 transition-all duration-300 ${isDragActive ? 'border-[rgba(255,45,120,0.5)] bg-[rgba(255,45,120,0.04)]' : 'border-white/[0.07] hover:border-white/[0.13] hover:bg-white/[0.02]'}`}>
      <input {...getInputProps()} />
      <motion.div
        animate={{ y: isDragActive ? -4 : 0 }}
        className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.08]"
        style={{ background: isDragActive ? 'rgba(255,45,120,0.1)' : 'rgba(255,255,255,0.03)' }}
      >
        <Upload className={`h-6 w-6 transition-colors ${isDragActive ? 'text-[#FF2D78]' : 'text-white/40 group-hover:text-white/70'}`} />
      </motion.div>
      <div className="text-center">
        <p className="text-sm text-white" style={{ fontFamily: 'var(--font-inter)' }}>
          {isDragActive ? 'Drop files to upload' : 'Drag files here or click to browse'}
        </p>
        <p className="mt-1 text-xs text-white/40" style={{ fontFamily: 'var(--font-inter)' }}>
          Images & videos · up to 10 files · max 200MB each
        </p>
      </div>
    </div>
  )
}

// ── Edit Modal ────────────────────────────────────────────────────────────────
function EditModal({ item, onClose, onSave }: { item: MediaItem; onClose: () => void; onSave: (updated: Partial<MediaItem>) => void }) {
  const [title, setTitle] = useState(item.title)
  const [category, setCategory] = useState(item.category)
  const [isPremium, setIsPremium] = useState(item.isPremium)
  const [isTeaser, setIsTeaser] = useState(item.isTeaser)
  const [isDraft, setIsDraft] = useState(item.isDraft)
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    const res = await fetch(`/api/media/${item.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, category, isPremium, isTeaser, isDraft }),
    })
    setSaving(false)
    if (res.ok) { onSave({ title, category, isPremium, isTeaser, isDraft }); onClose(); toast.success('Item updated') }
    else toast.error('Failed to update')
  }

  const inputCls = "w-full rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-2.5 text-sm text-white outline-none transition-all focus:border-[rgba(255,45,120,0.4)]"
  const Toggle = ({ val, set, label }: { val: boolean; set: (v: boolean) => void; label: string }) => (
    <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
      <span className="text-xs text-white/60" style={{ fontFamily: 'var(--font-inter)' }}>{label}</span>
      <button onClick={() => set(!val)} className={`relative h-5 w-9 rounded-full transition-colors duration-200 ${val ? 'bg-[#FF2D78]' : 'bg-white/[0.08]'}`}>
        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform duration-200 ${val ? 'translate-x-4' : 'translate-x-0.5'}`} />
      </button>
    </div>
  )

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" onClick={onClose}>
      <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-white/[0.08] bg-[#060010] p-6 shadow-2xl">
        <div className="mb-5 flex items-center justify-between">
          <h3 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.4rem' }} className="text-white">Edit Item</h3>
          <button onClick={onClose} className="text-white/50 hover:text-white"><X className="h-4 w-4" /></button>
        </div>
        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-[10px] tracking-[0.15em] uppercase text-white/60" style={{ fontFamily: 'var(--font-inter)' }}>Title</label>
            <input value={title} onChange={e => setTitle(e.target.value)} className={inputCls} style={{ fontFamily: 'var(--font-inter)' }} />
          </div>
          <div>
            <label className="mb-1 block text-[10px] tracking-[0.15em] uppercase text-white/60" style={{ fontFamily: 'var(--font-inter)' }}>Category</label>
            <select value={category} onChange={e => setCategory(e.target.value)} className={`${inputCls} bg-[#060010]`} style={{ fontFamily: 'var(--font-inter)' }}>
              {['fashion', 'lifestyle', 'fitness', 'bts', 'travel', 'premium', 'other'].map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
            </select>
          </div>
          <Toggle val={isPremium} set={setIsPremium} label="💎 Premium only" />
          <Toggle val={isTeaser} set={setIsTeaser} label="👁 Show as teaser (blurred)" />
          <Toggle val={!isDraft} set={(v) => setIsDraft(!v)} label="✅ Published" />
          <button onClick={handleSave} disabled={saving}
            className="mt-2 w-full rounded-xl py-3 text-sm font-medium text-white disabled:opacity-60"
            style={{ background: 'linear-gradient(135deg, #FF2D78, #9B30FF)', fontFamily: 'var(--font-inter)' }}>
            {saving ? <Loader2 className="mx-auto h-4 w-4 animate-spin" /> : 'Save Changes'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ── Main page ────────────────────────────────────────────────────────────────
export default function MediaManagerPage() {
  const [items, setItems] = useState<MediaItem[]>([])
  const [loading, setLoading] = useState(true)
  const [uploads, setUploads] = useState<UploadJob[]>([])
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [editItem, setEditItem] = useState<MediaItem | null>(null)
  const [category, setCategory] = useState<Category>('all')
  const [search, setSearch] = useState('')

  const fetchMedia = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ limit: '40', ...(category !== 'all' && { category }), ...(search && { search }) })
      const res = await fetch(`/api/media?${params}`)
      const data = await res.json()
      setItems(data.items ?? [])
    } catch { toast.error('Failed to load media') }
    setLoading(false)
  }, [category, search])

  useEffect(() => { fetchMedia() }, [fetchMedia])

  const handleUpload = async (files: File[]) => {
    const newJobs: UploadJob[] = files.map(f => ({ name: f.name, progress: 0, done: false }))
    setUploads(prev => [...prev, ...newJobs])
    const offset = uploads.length

    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      const fd = new FormData()
      fd.append('file', file)
      fd.append('title', file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '))
      fd.append('category', 'other')

      const update = (patch: Partial<UploadJob>) =>
        setUploads(prev => prev.map((u, idx) => idx === offset + i ? { ...u, ...patch } : u))

      update({ progress: 20 })
      try {
        const res = await fetch('/api/upload', { method: 'POST', body: fd })
        if (res.ok) { update({ progress: 100, done: true }); fetchMedia() }
        else { const e = await res.json(); update({ progress: 100, done: true, error: e.error }) }
      } catch (e: unknown) { update({ progress: 100, done: true, error: 'Upload failed' }) }
    }
  }

  const handleBulkDelete = async () => {
    if (!selected.size) return
    const ids = [...selected]
    const res = await fetch('/api/media', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ids }) })
    if (res.ok) { setItems(prev => prev.filter(i => !selected.has(i.id))); setSelected(new Set()); toast.success(`Deleted ${ids.length} item(s)`) }
    else toast.error('Bulk delete failed')
  }

  const toggleSelect = (id: string) => setSelected(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })

  const CATEGORIES: Category[] = ['all', 'fashion', 'lifestyle', 'fitness', 'bts', 'travel', 'premium', 'other']

  return (
    <div className="space-y-5">
      {/* Upload zone */}
      <GlassPanel title="Upload Media" description="Cloudinary CDN · auto-optimized for web">
        <UploadZone onUpload={handleUpload} />
        <AnimatePresence>
          {uploads.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 space-y-2">
              {uploads.slice(-5).map((u, i) => (
                <div key={i} className="rounded-lg border border-white/[0.04] bg-white/[0.02] p-3">
                  <div className="mb-1.5 flex items-center justify-between">
                    <p className="truncate text-xs text-white/50" style={{ fontFamily: 'var(--font-inter)' }}>{u.name}</p>
                    {u.done && !u.error && <span className="text-[10px] text-emerald-400">✓ Done</span>}
                    {u.error && <span className="text-[10px] text-red-400">{u.error}</span>}
                  </div>
                  <div className="h-0.5 overflow-hidden rounded-full bg-white/[0.05]">
                    <motion.div animate={{ width: `${u.progress}%` }} className="h-full rounded-full" style={{ background: 'linear-gradient(90deg,#FF2D78,#9B30FF)' }} />
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </GlassPanel>

      {/* Media library */}
      <GlassPanel
        title="Media Library"
        description={`${items.length} items`}
        actions={
          <div className="flex items-center gap-2">
            {selected.size > 0 && (
              <button onClick={handleBulkDelete} className="flex items-center gap-1.5 rounded-full border border-red-500/20 bg-red-500/[0.06] px-3 py-1.5 text-xs text-red-400 hover:bg-red-500/[0.1]" style={{ fontFamily: 'var(--font-inter)' }}>
                <Trash2 className="h-3 w-3" /> Delete {selected.size}
              </button>
            )}
            <button onClick={fetchMedia} className="flex h-7 w-7 items-center justify-center rounded-lg text-white/50 hover:text-white">
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>
        }
      >
        {/* Filters */}
        <div className="mb-5 flex flex-wrap items-center gap-2">
          {/* Search */}
          <div className="relative flex-1 min-w-40">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/40" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..."
              className="w-full rounded-xl border border-white/[0.06] bg-white/[0.02] py-2 pl-9 pr-4 text-xs text-white placeholder-white/30 outline-none focus:border-[rgba(255,45,120,0.3)]"
              style={{ fontFamily: 'var(--font-inter)' }} />
          </div>
          {/* Category pills */}
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setCategory(c)}
                className={`rounded-full px-3 py-1 text-[10px] capitalize transition-all ${category === c ? 'bg-[rgba(255,45,120,0.15)] text-[#FF2D78]' : 'border border-white/[0.05] text-white/40 hover:text-white/70'}`}
                style={{ fontFamily: 'var(--font-inter)' }}>{c}</button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="flex h-40 items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-[#FF2D78]" />
          </div>
        ) : items.length === 0 ? (
          <p className="py-12 text-center text-sm text-white/40" style={{ fontFamily: 'var(--font-inter)' }}>
            No media yet. Upload your first file above.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {items.map((item) => {
              const sel = selected.has(item.id)
              const bg = CATEGORY_COLORS[item.category] ?? CATEGORY_COLORS.other
              return (
                <motion.div key={item.id} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
                  className="group relative overflow-hidden rounded-xl">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl" style={{ background: bg }}>
                    {/* Real Cloudinary thumbnail */}
                    {item.cloudinaryUrl && (
                      <img src={item.thumbnailUrl ?? item.cloudinaryUrl} alt={item.title}
                        className="absolute inset-0 h-full w-full object-cover opacity-80"
                        loading="lazy" />
                    )}

                    {/* Overlays */}
                    <div className="absolute left-2 top-2 z-10 flex gap-1">
                      {item.mediaType === 'video' ? <Video className="h-3 w-3 text-white/60" /> : <Img className="h-3 w-3 text-white/60" />}
                    </div>
                    {item.isPremium && <Lock className="absolute right-2 top-2 z-10 h-3 w-3 text-[#C9A84C]" />}
                    {item.isDraft && <span className="absolute bottom-2 right-2 z-10 rounded-full bg-black/60 px-1.5 py-0.5 text-[8px] text-white/60" style={{ fontFamily: 'var(--font-inter)' }}>Draft</span>}

                    {/* Select */}
                    <button onClick={() => toggleSelect(item.id)}
                      className={`absolute left-2 bottom-2 z-20 flex h-5 w-5 items-center justify-center rounded-md border transition-all ${sel ? 'border-[#FF2D78] bg-[#FF2D78]' : 'border-white/[0.2] bg-black/50 opacity-0 group-hover:opacity-100'}`}>
                      {sel && <CheckSquare className="h-3 w-3 text-white" />}
                    </button>

                    {/* Actions overlay */}
                    <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/55 opacity-0 transition-opacity group-hover:opacity-100">
                      <button onClick={() => setEditItem(item)} className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm hover:bg-white/20">
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button onClick={async () => {
                        const r = await fetch(`/api/media/${item.id}`, { method: 'DELETE' })
                        if (r.ok) { setItems(p => p.filter(i => i.id !== item.id)); toast.success('Deleted') }
                      }} className="flex h-8 w-8 items-center justify-center rounded-full bg-red-500/20 text-red-400 backdrop-blur-sm hover:bg-red-500/30">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="mt-1.5 truncate px-0.5 text-[11px] text-white/70" style={{ fontFamily: 'var(--font-inter)' }}>{item.title}</p>
                </motion.div>
              )
            })}
          </div>
        )}
      </GlassPanel>

      <AnimatePresence>
        {editItem && <EditModal item={editItem} onClose={() => setEditItem(null)} onSave={updated => { setItems(p => p.map(i => i.id === editItem.id ? { ...i, ...updated } : i)); setEditItem(null) }} />}
      </AnimatePresence>
    </div>
  )
}
