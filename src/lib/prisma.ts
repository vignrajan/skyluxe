// src/lib/prisma.ts
// Lazy Prisma singleton — defers new PrismaClient() to the first actual query.
// This prevents Vercel build failures: DATABASE_URL is absent at module-import
// time on build servers, but always present at runtime. Without lazy init,
// any route that imports this module throws during "collect page data" phase.

import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

function createPrismaClient() {
  return new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  })
}

// Proxy intercepts the first property access and initializes PrismaClient then.
// From the caller's perspective prisma.user.findMany() works identically.
export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_, prop: string | symbol) {
    if (!globalForPrisma.prisma) {
      globalForPrisma.prisma = createPrismaClient()
    }
    return Reflect.get(globalForPrisma.prisma, prop, globalForPrisma.prisma)
  },
})

// ─── Retry wrapper for Neon cold-start tolerance ──────────────────────────────
const RETRYABLE_CODES = ['P1001', 'P1008', 'P1017', 'P2024']

export async function withRetry<T>(
  fn: () => Promise<T>,
  retries = 3,
  delayMs = 2000
): Promise<T> {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await fn()
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code
      const isRetryable =
        RETRYABLE_CODES.includes(code ?? '') ||
        String(err).includes('connection pool') ||
        String(err).includes("Can't reach database") ||
        String(err).includes('Timed out fetching')

      if (isRetryable && attempt < retries) {
        console.warn(`[Prisma] DB cold-start detected. Retry ${attempt}/${retries - 1} in ${delayMs}ms...`)
        await new Promise(r => setTimeout(r, delayMs * attempt))
        continue
      }
      throw err
    }
  }
  throw new Error('Unreachable')
}
