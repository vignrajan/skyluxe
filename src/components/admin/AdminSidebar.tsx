'use client'
// src/components/admin/AdminSidebar.tsx

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, ImagePlay, User, CalendarDays,
  BarChart3, Link2, Settings, ChevronLeft, ChevronRight,
  Sparkles, ExternalLink,
} from 'lucide-react'

const NAV = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/admin/media', label: 'Media Manager', icon: ImagePlay },
  { href: '/admin/profile', label: 'Profile', icon: User },
  { href: '/admin/scheduler', label: 'Scheduler', icon: CalendarDays },
  { href: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/admin/social', label: 'Social Links', icon: Link2 },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
]

interface Props {
  userEmail: string
  userName: string
}

export function AdminSidebar({ userEmail, userName }: Props) {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href)

  return (
    <>
      {/* ── Desktop sidebar ───────────────────────────────────────── */}
      <motion.aside
        animate={{ width: collapsed ? 68 : 240 }}
        transition={{ duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative hidden md:flex flex-col flex-shrink-0 border-r border-white/[0.05] bg-[rgba(255,255,255,0.015)] backdrop-blur-[24px] z-20"
      >
        {/* Logo */}
        <div className="flex h-16 items-center border-b border-white/[0.04] px-4 overflow-hidden">
          <AnimatePresence mode="wait">
            {!collapsed ? (
              <motion.div key="full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-[rgba(255,45,120,0.1)] border border-[rgba(255,45,120,0.15)]">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF2D78]" />
                </div>
                <span className="text-lg font-light tracking-[0.08em] text-white truncate"
                  style={{ fontFamily: 'var(--font-cormorant)' }}>Skyluxe</span>
                <span className="rounded-full bg-[rgba(255,45,120,0.12)] px-1.5 py-0.5 text-[9px] tracking-[0.12em] uppercase text-[#FF2D78] flex-shrink-0"
                  style={{ fontFamily: 'var(--font-inter)' }}>Admin</span>
              </motion.div>
            ) : (
              <motion.div key="icon" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Sparkles className="h-5 w-5 text-[#FF2D78]" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Nav */}
        <nav className="flex flex-1 flex-col gap-0.5 p-2.5 overflow-y-auto">
          {NAV.map((item) => {
            const active = isActive(item.href, item.exact)
            return (
              <Link
                key={item.href}
                href={item.href}
                title={collapsed ? item.label : undefined}
                className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs transition-all duration-200 ${
                  active
                    ? 'bg-[rgba(255,45,120,0.1)] text-[#FF2D78]'
                    : 'text-white/50 hover:bg-white/[0.04] hover:text-white'
                }`}
                style={{ fontFamily: 'var(--font-inter)', letterSpacing: '0.04em' }}
              >
                {/* Active indicator */}
                {active && (
                  <motion.div
                    layoutId="sidebarActive"
                    className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-[#FF2D78]"
                  />
                )}

                <item.icon className={`h-4 w-4 flex-shrink-0 transition-colors ${active ? 'text-[#FF2D78]' : 'text-white/40 group-hover:text-white'}`} />

                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className="overflow-hidden whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            )
          })}
        </nav>

        {/* User + view site */}
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="border-t border-white/[0.04] p-3 space-y-2"
          >
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-[11px] text-white/40 transition-colors hover:text-white"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View live site
            </Link>
            <div className="flex items-center gap-2 px-3 py-1">
              <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF2D78] to-[#9B30FF] text-[10px] font-medium text-white">
                {userName[0]?.toUpperCase() ?? 'A'}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] text-white" style={{ fontFamily: 'var(--font-inter)' }}>{userName}</p>
                <p className="truncate text-[9px] text-white/40" style={{ fontFamily: 'var(--font-inter)' }}>{userEmail}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-[72px] flex h-6 w-6 items-center justify-center rounded-full border border-white/[0.08] bg-[#02000a] text-white/40 transition-colors hover:text-white z-30"
        >
          {collapsed ? <ChevronRight className="h-3 w-3" /> : <ChevronLeft className="h-3 w-3" />}
        </button>
      </motion.aside>

      {/* ── Mobile bottom nav ─────────────────────────────────────── */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-white/[0.05] bg-[rgba(2,0,10,0.97)] px-1 py-2 backdrop-blur-[24px] md:hidden">
        {NAV.slice(0, 5).map((item) => {
          const active = isActive(item.href, item.exact)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 rounded-lg px-3 py-1.5 text-[9px] transition-all ${
                active ? 'text-[#FF2D78]' : 'text-white/40'
              }`}
              style={{ fontFamily: 'var(--font-inter)', letterSpacing: '0.08em' }}
            >
              <item.icon className="h-4 w-4" />
              <span>{item.label.split(' ')[0]}</span>
            </Link>
          )
        })}
      </nav>
    </>
  )
}
