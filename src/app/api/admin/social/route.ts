// src/app/api/admin/social/route.ts — GET + PUT all social links

export const dynamic = 'force-dynamic'
import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const links = await prisma.socialLink.findMany({ orderBy: { sortOrder: 'asc' } })
  return NextResponse.json(links)
}

export async function PUT(req: NextRequest) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const links = await req.json() as Array<{
    id: string; platform: string; url: string; label?: string;
    isActive: boolean; isPrimary: boolean; sortOrder: number; glowColor: string
  }>

  // Upsert all links atomically
  await prisma.$transaction(
    links.map((l) =>
      prisma.socialLink.upsert({
        where: { id: l.id },
        update: { url: l.url, label: l.label, isActive: l.isActive, isPrimary: l.isPrimary, sortOrder: l.sortOrder, glowColor: l.glowColor },
        create: { id: l.id, platform: l.platform, url: l.url, label: l.label, isActive: l.isActive, isPrimary: l.isPrimary, sortOrder: l.sortOrder, glowColor: l.glowColor },
      })
    )
  )

  return NextResponse.json({ success: true })
}
