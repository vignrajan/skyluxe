'use client'
// src/app/admin/settings/page.tsx — Password change + session management

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Loader2, Save, AlertTriangle, Shield } from 'lucide-react'
import { GlassPanel } from '@/components/admin/GlassPanel'
import { signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

export default function SettingsPage() {
  const router = useRouter()
  const [curPw, setCurPw] = useState('')
  const [newPw, setNewPw] = useState('')
  const [confPw, setConfPw] = useState('')
  const [pwLoading, setPwLoading] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState('')

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault()
    if (newPw !== confPw) { toast.error('Passwords do not match'); return }
    if (newPw.length < 8) { toast.error('Password must be ≥ 8 characters'); return }

    setPwLoading(true)
    const res = await fetch('/api/admin/password', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentPassword: curPw, newPassword: newPw }),
    })
    setPwLoading(false)

    if (res.ok) { toast.success('Password updated'); setCurPw(''); setNewPw(''); setConfPw('') }
    else { const d = await res.json(); toast.error(d.error ?? 'Failed to update password') }
  }

  const handleSignOutAll = async () => {
    await signOut({ redirect: false })
    router.push('/login')
    toast.success('Signed out from all devices')
  }

  const cls = "w-full rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-all focus:border-[rgba(255,45,120,0.45)]"

  return (
    <div className="space-y-5">
      {/* Change password */}
      <GlassPanel title="Change Password" description="Update your admin login credentials">
        <form onSubmit={handlePasswordChange} className="max-w-sm space-y-4">
          {[
            { label: 'Current Password', val: curPw, set: setCurPw, placeholder: '••••••••' },
            { label: 'New Password', val: newPw, set: setNewPw, placeholder: '••••••••' },
            { label: 'Confirm New Password', val: confPw, set: setConfPw, placeholder: '••••••••' },
          ].map(({ label, val, set, placeholder }) => (
            <div key={label}>
              <label className="mb-1.5 block text-[10px] tracking-[0.15em] uppercase text-white/60"
                style={{ fontFamily: 'var(--font-inter)' }}>{label}</label>
              <input type="password" value={val} onChange={e => set(e.target.value)} placeholder={placeholder}
                className={cls} style={{ fontFamily: 'var(--font-inter)' }} />
            </div>
          ))}
          <motion.button type="submit" disabled={pwLoading} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium text-white disabled:opacity-60"
            style={{ background: 'linear-gradient(135deg,#FF2D78,#9B30FF)', fontFamily: 'var(--font-inter)' }}>
            {pwLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Update Password
          </motion.button>
        </form>
      </GlassPanel>

      {/* Sessions */}
      <GlassPanel title="Session Management">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.04]">
              <Shield className="h-4 w-4 text-[#9B30FF]" />
            </div>
            <div>
              <p className="text-sm text-white" style={{ fontFamily: 'var(--font-inter)' }}>Sign out all devices</p>
              <p className="text-xs text-white/60" style={{ fontFamily: 'var(--font-inter)' }}>Revoke your JWT session</p>
            </div>
          </div>
          <button onClick={handleSignOutAll}
            className="rounded-xl border border-white/[0.07] px-4 py-2 text-xs text-white/50 transition-colors hover:border-red-500/30 hover:text-red-400"
            style={{ fontFamily: 'var(--font-inter)' }}>Sign Out</button>
        </div>
      </GlassPanel>

      {/* Environment info */}
      <GlassPanel title="System">
        <div className="space-y-2">
          {[
            { key: 'Auth Provider', val: 'NextAuth.js v5 (Credentials)' },
            { key: 'Database', val: 'Neon PostgreSQL (via Prisma)' },
            { key: 'Media Storage', val: 'Cloudinary CDN' },
            { key: 'Deployment', val: 'Vercel (Edge-compatible)' },
          ].map(({ key, val }) => (
            <div key={key} className="flex items-center justify-between rounded-xl border border-white/[0.04] bg-white/[0.02] px-4 py-3">
              <p className="text-xs text-white/60" style={{ fontFamily: 'var(--font-inter)' }}>{key}</p>
              <p className="text-xs text-white" style={{ fontFamily: 'var(--font-inter)' }}>{val}</p>
            </div>
          ))}
        </div>
      </GlassPanel>

      {/* Danger zone */}
      <GlassPanel title="Danger Zone">
        <div className="rounded-xl border border-red-500/[0.1] bg-red-500/[0.03] p-4">
          <div className="mb-3 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-red-400" />
            <p className="text-sm text-red-400" style={{ fontFamily: 'var(--font-inter)' }}>Irreversible Actions</p>
          </div>
          <p className="mb-4 text-xs text-white/60" style={{ fontFamily: 'var(--font-inter)' }}>
            Type <strong className="text-white">DELETE</strong> to confirm account deletion. All data will be permanently removed.
          </p>
          <div className="flex gap-2">
            <input value={deleteConfirm} onChange={e => setDeleteConfirm(e.target.value)} placeholder="Type DELETE"
              className="flex-1 rounded-xl border border-red-500/[0.12] bg-red-500/[0.03] px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none"
              style={{ fontFamily: 'var(--font-inter)' }} />
            <button disabled={deleteConfirm !== 'DELETE'}
              className="rounded-xl bg-red-600 px-4 py-2.5 text-xs font-medium text-white disabled:cursor-not-allowed disabled:opacity-25"
              style={{ fontFamily: 'var(--font-inter)' }}>Delete</button>
          </div>
        </div>
      </GlassPanel>
    </div>
  )
}
