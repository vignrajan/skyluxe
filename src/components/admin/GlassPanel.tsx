'use client'
// src/components/admin/GlassPanel.tsx

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface GlassPanelProps {
  title?: string; description?: string
  children: React.ReactNode; className?: string; actions?: React.ReactNode
}

export function GlassPanel({ title, description, children, className, actions }: GlassPanelProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={cn('rounded-2xl border border-white/[0.05] bg-white/[0.02] backdrop-blur-[12px]', className)}>
      {(title || actions) && (
        <div className="flex items-center justify-between border-b border-white/[0.04] px-5 py-4">
          <div>
            {title && <h2 className="text-sm text-white" style={{ fontFamily: 'var(--font-inter)', letterSpacing: '0.04em' }}>{title}</h2>}
            {description && <p className="mt-0.5 text-xs text-white/50" style={{ fontFamily: 'var(--font-inter)' }}>{description}</p>}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      <div className="p-5">{children}</div>
    </motion.div>
  )
}
