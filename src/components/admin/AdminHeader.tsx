'use client'
// src/components/admin/AdminHeader.tsx

import { motion } from 'framer-motion'
import { Bell, LogOut, ExternalLink } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import { signOut } from 'next-auth/react'
import Link from 'next/link'

const TITLES: Record<string, string> = {
  '/admin': 'Overview',
  '/admin/media': 'Media Manager',
  '/admin/profile': 'Profile Editor',
  '/admin/scheduler': 'Content Scheduler',
  '/admin/analytics': 'Analytics',
  '/admin/social': 'Social Links',
  '/admin/settings': 'Settings',
}

interface Props { userName: string; userEmail: string }

export function AdminHeader({ userName, userEmail }: Props) {
  const pathname = usePathname()
  const router = useRouter()

  const getTitle = () => {
    for (const [key, val] of Object.entries(TITLES)) {
      if (pathname === key || pathname.startsWith(key + '/')) return val
    }
    return 'Admin'
  }

  const handleLogout = async () => {
    await signOut({ redirect: false })
    router.push('/login')
  }

  return (
    <header className="flex h-16 flex-shrink-0 items-center justify-between border-b border-white/[0.04] px-5 md:px-7 backdrop-blur-[12px] bg-[rgba(2,0,10,0.4)]">
      {/* Animated page title */}
      <motion.h1
        key={pathname}
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="font-light text-white"
        style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.3rem', letterSpacing: '0.04em' }}
      >
        {getTitle()}
      </motion.h1>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        {/* View live site */}
        <Link
          href="/"
          target="_blank"
          className="hidden sm:flex items-center gap-1.5 rounded-full border border-white/[0.05] bg-white/[0.02] px-3 py-1.5 text-[10px] tracking-[0.1em] text-[#2a2a2a] transition-all hover:border-white/[0.1] hover:text-white"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          <ExternalLink className="h-3 w-3" />
          Site
        </Link>

        {/* Bell */}
        <button className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.05] bg-white/[0.02] text-[#2a2a2a] transition-colors hover:text-white">
          <Bell className="h-3.5 w-3.5" />
        </button>

        {/* Avatar */}
        <div
          className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#FF2D78] to-[#9B30FF] text-xs font-medium text-white cursor-default select-none"
          title={userEmail}
        >
          {userName[0]?.toUpperCase() ?? 'A'}
        </div>

        {/* Sign out */}
        <button
          onClick={handleLogout}
          title="Sign out"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.05] bg-white/[0.02] text-[#2a2a2a] transition-colors hover:border-red-500/25 hover:text-red-400"
        >
          <LogOut className="h-3.5 w-3.5" />
        </button>
      </div>
    </header>
  )
}
