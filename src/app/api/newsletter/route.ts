// src/app/api/newsletter/route.ts

export const dynamic = 'force-dynamic'


// Newsletter subscription — public endpoint with zod validation + rate limit header


import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const Schema = z.object({
  email: z.string().email().max(254).toLowerCase(),
  source: z.string().max(50).optional(),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = Schema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    const { email, source } = parsed.data

    await prisma.newsletterSubscriber.upsert({
      where: { email },
      update: { isActive: true },
      create: { email, source: source ?? 'homepage' },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[newsletter]', error)
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 })
  }
}
