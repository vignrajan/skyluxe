// src/lib/prisma.ts
// Global Prisma client singleton with Neon cold-start retry logic
// Neon free tier suspends after ~5 min — first query can timeout while waking up
// We retry up to 3 times with exponential backoff to handle this transparently

import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
    datasources: {
      db: {
        url: process.env.DATABASE_URL,
      },
    },
  })

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}

// ─── Retry wrapper for Neon cold-start tolerance ───────────────────────────────
// Wraps any Prisma query with automatic retry on connection pool timeout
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
        String(err).includes('Can\'t reach database') ||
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
