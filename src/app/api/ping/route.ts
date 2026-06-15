// src/app/api/ping/route.ts

export const dynamic = 'force-dynamic'


// Keep-alive endpoint — pings the DB to prevent Neon free-tier suspension

// Called every 4 minutes by an external cron (UptimeRobot / cron-job.org)


import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const runtime = 'nodejs'

export async function GET() {
  try {
    // Lightweight query — just enough to wake the compute
    await prisma.$queryRaw`SELECT 1`
    return NextResponse.json({ ok: true, ts: new Date().toISOString() })
  } catch {
    return NextResponse.json({ ok: false }, { status: 503 })
  }
}
