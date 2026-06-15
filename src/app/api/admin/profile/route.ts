// src/app/api/admin/profile/route.ts — GET + PATCH creator profile

export const dynamic = 'force-dynamic'
import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const profile = await prisma.adminUser.findFirst()
  if (!profile) return NextResponse.json({ error: 'No profile found' }, { status: 404 })

  // Never return hashed password
  const { hashedPassword: _, ...safe } = profile
  return NextResponse.json(safe)
}

export async function PATCH(req: NextRequest) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const {
    displayName, tagline, bio, location,
    avatarUrl, avatarCloudId,
    ctaPrimaryLabel, ctaSecondaryLabel,
  } = body

  const profile = await prisma.adminUser.findFirst()
  if (!profile) return NextResponse.json({ error: 'No profile found' }, { status: 404 })

  const updated = await prisma.adminUser.update({
    where: { id: profile.id },
    data: {
      ...(displayName !== undefined && { displayName }),
      ...(tagline !== undefined && { tagline }),
      ...(bio !== undefined && { bio }),
      ...(location !== undefined && { location }),
      ...(avatarUrl !== undefined && { avatarUrl }),
      ...(avatarCloudId !== undefined && { avatarCloudId }),
      ...(ctaPrimaryLabel !== undefined && { ctaPrimaryLabel }),
      ...(ctaSecondaryLabel !== undefined && { ctaSecondaryLabel }),
    },
  })

  const { hashedPassword: _, ...safe } = updated
  return NextResponse.json({ success: true, profile: safe })
}
