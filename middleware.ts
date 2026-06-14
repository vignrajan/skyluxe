// middleware.ts
// Route protection — JWT session check via NextAuth v5
// Protects /admin/* and redirects /login when already authed
// Handles DB cold starts gracefully — auth() can fail on Neon free tier

import { auth } from '@/lib/auth'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname

  let session = null
  try {
    session = await auth()
  } catch (error) {
    // DB unreachable (Neon cold start) — fail open for public routes, deny admin
    console.error('[middleware] auth() failed:', error)
    if (pathname.startsWith('/admin')) {
      // Can't verify session — redirect to login to be safe
      const loginUrl = new URL('/login', req.url)
      loginUrl.searchParams.set('callbackUrl', pathname)
      loginUrl.searchParams.set('error', 'ServiceUnavailable')
      return NextResponse.redirect(loginUrl)
    }
    return NextResponse.next()
  }

  // Protect /admin/* — redirect to /login if no session
  if (pathname.startsWith('/admin') && !session?.user) {
    const loginUrl = new URL('/login', req.url)
    loginUrl.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Redirect authenticated user away from /login
  if (pathname === '/login' && session?.user) {
    return NextResponse.redirect(new URL('/admin', req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/login'],
}
