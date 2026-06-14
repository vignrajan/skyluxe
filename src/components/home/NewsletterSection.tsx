'use client'
// src/components/home/NewsletterSection.tsx

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, CheckCircle, Loader2 } from 'lucide-react'

import { GlassCard } from '@/components/shared/GlassCard'
import { GlowButton } from '@/components/shared/GlowButton'
import { shakeError } from '@/animations/tokens'

type FormState = 'idle' | 'loading' | 'success' | 'error'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<FormState>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes('@')) {
      setState('error')
      setErrorMsg('Please enter a valid email address.')
      setTimeout(() => setState('idle'), 2500)
      return
    }

    setState('loading')

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (!res.ok) throw new Error('Subscribe failed')
      setState('success')
    } catch {
      setState('error')
      setErrorMsg('Something went wrong. Please try again.')
      setTimeout(() => setState('idle'), 3000)
    }
  }

  return (
    <section className="relative bg-[#000000] py-[120px]">
      {/* Ambient top glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 opacity-20"
        style={{
          background: 'radial-gradient(ellipse, rgba(255,45,120,0.4) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-2xl px-5 md:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col items-center text-center">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(255,45,120,0.3)] bg-[rgba(255,45,120,0.08)]">
            <Mail className="h-5 w-5 text-[#FF2D78]" />
          </div>

          <p className="mb-3 text-xs tracking-[0.4em] uppercase text-[#FF2D78]" style={{ fontFamily: 'var(--font-inter)' }}>
            ✦ Newsletter
          </p>

          <h2
            className="font-title text-white"
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
            }}
          >
            Stay in My World
          </h2>

          <p className="mt-3 text-[1.0625rem] leading-relaxed font-body" style={{ color: 'rgba(255,255,255,0.8)' }}>
            Be first for exclusive drops, behind-the-scenes moments, and VIP announcements.
          </p>
        </div>

        {/* Form card */}
        <GlassCard size="md" glow="pink" className="relative overflow-hidden">
          <AnimatePresence mode="wait">
            {state === 'success' ? (
              /* Success state */
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center justify-center py-8 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
                >
                  <CheckCircle className="h-12 w-12 text-[#FF2D78]" />
                </motion.div>
                <h3
                  className="mt-4 font-title text-white"
                  style={{ fontSize: '1.5rem' }}
                >
                  You&apos;re In ✨
                </h3>
                <p className="mt-2 text-sm font-body" style={{ color: 'rgba(255,255,255,0.8)' }}>
                  Welcome to the inner circle. Watch your inbox.
                </p>
              </motion.div>
            ) : (
              /* Form state */
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={state === 'error' ? ['animate'] : { opacity: 1 }}
                variants={state === 'error' ? shakeError : undefined}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
              >
                <div className="flex flex-col gap-3 sm:flex-row">
                  {/* Email input */}
                  <div className="relative flex-1">
                    <input
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={state === 'loading'}
                      className="w-full rounded-full border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-5 py-3.5 text-sm font-medium text-white placeholder-white/30 outline-none transition-all duration-300 focus:border-[rgba(255,45,120,0.4)] focus:shadow-[0_0_20px_rgba(255,45,120,0.1)] disabled:opacity-50"
                      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, var(--font-inter), sans-serif', letterSpacing: '-0.01em' }}
                    />
                  </div>

                  {/* Submit button */}
                  <GlowButton
                    type="submit"
                    variant="primary"
                    size="md"
                    loading={state === 'loading'}
                    disabled={state === 'loading'}
                  >
                    {state === 'loading' ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      'Subscribe'
                    )}
                  </GlowButton>
                </div>

                {/* Error message */}
                <AnimatePresence>
                  {state === 'error' && (
                    <motion.p
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-center text-xs text-red-400"
                      style={{ fontFamily: 'var(--font-inter)' }}
                    >
                      {errorMsg}
                    </motion.p>
                  )}
                </AnimatePresence>

                <p className="text-center text-[11px] font-medium tracking-[0.05em]" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  No spam, ever. Unsubscribe any time.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </GlassCard>
      </div>
    </section>
  )
}
