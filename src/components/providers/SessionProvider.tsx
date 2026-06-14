'use client'
// src/components/providers/SessionProvider.tsx
// NextAuth SessionProvider wrapper for client components

import { SessionProvider as NextAuthSessionProvider } from 'next-auth/react'

export function SessionProvider({ children }: { children: React.ReactNode }) {
  return <NextAuthSessionProvider>{children}</NextAuthSessionProvider>
}
