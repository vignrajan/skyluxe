'use client'
// src/app/login/page.tsx

import { Suspense, useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, Lock, Mail, Sparkles, Loader2, AlertCircle } from 'lucide-react'

// Inner component that uses useSearchParams — must be inside <Suspense>
function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get('callbackUrl') ?? '/admin'
  const authError = searchParams.get('error')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(authError === 'CredentialsSignin' ? 'Invalid email or password' : '')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const res = await signIn('credentials', {
      email: email.toLowerCase().trim(),
      password,
      redirect: false,
    })

    if (res?.error) {
      setError('Invalid email or password')
      setLoading(false)
      return
    }

    router.push(callbackUrl)
    router.refresh()
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#02000a]">
      {/* Animated ambient orbs */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.12, 0.18, 0.12] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-1/4 top-1/4 h-[600px] w-[600px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(155,48,255,0.5) 0%, transparent 65%)' }}
      />
      <motion.div
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.08, 0.14, 0.08] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="pointer-events-none absolute right-1/4 bottom-1/3 h-[500px] w-[500px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,45,120,0.4) 0%, transparent 65%)' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-md px-4"
      >
        {/* Glass card */}
        <div
          className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.03] p-8 backdrop-blur-[30px]"
          style={{ boxShadow: '0 0 100px rgba(155,48,255,0.07), 0 0 40px rgba(0,0,0,0.6)' }}
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-8 flex flex-col items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.08] bg-[rgba(255,45,120,0.1)]">
              <Sparkles className="h-5 w-5 text-[#FF2D78]" />
            </div>
            <div className="text-center">
              <h1
                className="text-[2rem] font-light tracking-[0.06em] text-white"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                Admin Access
              </h1>
              <p className="mt-1 text-[11px] tracking-[0.15em] uppercase text-white/50"
                style={{ fontFamily: 'var(--font-inter)' }}>
                Skyluxe Control Panel
              </p>
            </div>
          </motion.div>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            {/* Email */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="relative"
            >
              <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50 pointer-events-none" />
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className="w-full rounded-xl border border-white/[0.07] bg-white/[0.03] py-3.5 pl-11 pr-4 text-sm text-white placeholder-white/30 outline-none transition-all duration-200 focus:border-[rgba(255,45,120,0.5)] focus:bg-white/[0.05]"
                style={{ fontFamily: 'var(--font-inter)' }}
              />
            </motion.div>

            {/* Password */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.38 }}
              className="relative"
            >
              <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50 pointer-events-none" />
              <input
                type={showPw ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className="w-full rounded-xl border border-white/[0.07] bg-white/[0.03] py-3.5 pl-11 pr-11 text-sm text-white placeholder-white/30 outline-none transition-all duration-200 focus:border-[rgba(255,45,120,0.5)] focus:bg-white/[0.05]"
                style={{ fontFamily: 'var(--font-inter)' }}
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 transition-colors hover:text-white"
              >
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </motion.div>

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -8, height: 0 }}
                  className="flex items-center gap-2 overflow-hidden rounded-xl border border-red-500/20 bg-red-500/[0.07] px-4 py-3"
                >
                  <AlertCircle className="h-3.5 w-3.5 flex-shrink-0 text-red-400" />
                  <p className="text-xs text-red-400" style={{ fontFamily: 'var(--font-inter)' }}>
                    {error}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit */}
            <motion.button
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.46 }}
              type="submit"
              disabled={loading || !email || !password}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="relative mt-1 flex items-center justify-center gap-2 overflow-hidden rounded-xl py-3.5 text-sm font-medium tracking-[0.05em] text-white transition-all disabled:opacity-50"
              style={{
                background: 'linear-gradient(135deg, #FF2D78 0%, #9B30FF 60%, #6B30FF 100%)',
                fontFamily: 'var(--font-inter)',
                boxShadow: '0 0 30px rgba(255,45,120,0.25)',
              }}
            >
              <motion.div
                className="absolute inset-0 -skew-x-12 bg-white/10"
                animate={{ x: ['-200%', '200%'] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'linear', repeatDelay: 1.5 }}
              />
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                'Sign In'
              )}
            </motion.button>
          </form>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-6 text-center text-[10px] tracking-[0.1em] uppercase text-white/35"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Access restricted to authorized creators only
          </motion.p>
        </div>
      </motion.div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-[#02000a]">
        <Loader2 className="h-6 w-6 animate-spin text-[#FF2D78]" />
      </div>
    }>
      <LoginForm />
    </Suspense>
  )
}
