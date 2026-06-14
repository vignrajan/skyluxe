'use client'
// src/hooks/useAuth.ts
// NextAuth-compatible auth hook — replaces the legacy Supabase version

import { useSession, signOut as nextAuthSignOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

interface UseAuthReturn {
  user: { id?: string; email?: string | null; name?: string | null } | null
  loading: boolean
  signOut: () => Promise<void>
}

export function useAuth(): UseAuthReturn {
  const { data: session, status } = useSession()
  const router = useRouter()

  // Auto-redirect to login when session is lost
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    }
  }, [status, router])

  const signOut = async () => {
    await nextAuthSignOut({ redirect: false })
    router.push('/login')
  }

  return {
    user: session?.user ?? null,
    loading: status === 'loading',
    signOut,
  }
}
