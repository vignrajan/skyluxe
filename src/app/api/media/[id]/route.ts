// src/app/api/media/[id]/route.ts — PATCH (update), DELETE (single)

export const dynamic = 'force-dynamic'
import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { deleteFromCloudinary } from '@/lib/cloudinary'

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  const body = await req.json()

  const { title, description, category, tags, isPremium, isTeaser, isDraft, scheduledAt } = body

  const updated = await prisma.mediaItem.update({
    where: { id },
    data: {
      ...(title !== undefined && { title }),
      ...(description !== undefined && { description }),
      ...(category !== undefined && { category }),
      ...(tags !== undefined && { tags }),
      ...(isPremium !== undefined && { isPremium }),
      ...(isTeaser !== undefined && { isTeaser }),
      ...(isDraft !== undefined && {
        isDraft,
        publishedAt: isDraft ? null : new Date(),
      }),
      ...(scheduledAt !== undefined && { scheduledAt: scheduledAt ? new Date(scheduledAt) : null }),
    },
  })

  return NextResponse.json({ success: true, item: updated })
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params

  const item = await prisma.mediaItem.findUnique({ where: { id } })
  if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  // Delete from Cloudinary first
  await deleteFromCloudinary(item.cloudinaryId, item.mediaType as 'image' | 'video')

  // Delete from DB
  await prisma.mediaItem.delete({ where: { id } })

  return NextResponse.json({ success: true })
}
