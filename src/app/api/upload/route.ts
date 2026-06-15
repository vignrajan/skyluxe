// src/app/api/upload/route.ts

export const dynamic = 'force-dynamic'


// Cloudinary upload handler — accepts multipart/form-data

// Protected: requires valid NextAuth session


import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { uploadToCloudinary } from '@/lib/cloudinary'
import { prisma, withRetry } from '@/lib/prisma'

export const runtime = 'nodejs'
export const maxDuration = 60 // Vercel hobby: 60s, pro: 300s

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg', 'image/jpg', 'image/png', 'image/webp',
  'image/gif', 'image/avif', 'image/heic', 'image/heif',
  'video/mp4', 'video/mov', 'video/quicktime',
  'video/webm', 'video/avi', 'video/x-msvideo',
])

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let cloudinaryResult: Awaited<ReturnType<typeof uploadToCloudinary>> | null = null

  try {
    const formData = await req.formData()
    const file = formData.get('file') as File | null
    const title = (formData.get('title') as string) ?? 'Untitled'
    const category = (formData.get('category') as string) ?? 'other'
    const isPremium = formData.get('isPremium') === 'true'
    const isTeaser = formData.get('isTeaser') === 'true'
    const isDraft = formData.get('isDraft') === 'true'
    const tags = ((formData.get('tags') as string) ?? '').split(',').map(t => t.trim()).filter(Boolean)

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json({ error: `File type not allowed: ${file.type || '(unknown)'}` }, { status: 415 })
    }

    const maxSize = 200 * 1024 * 1024
    if (file.size > maxSize) {
      return NextResponse.json({ error: 'File too large (max 200MB)' }, { status: 413 })
    }

    // Pre-warm the DB before uploading to Cloudinary.
    // If the DB is in Neon cold-start, we fail fast here rather than
    // uploading the file to Cloudinary and then failing to record it
    // (which would orphan the asset).
    await withRetry(() => prisma.$queryRaw`SELECT 1`, 5, 3000)

    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const resourceType = file.type.startsWith('video/') ? 'video' : 'image'

    cloudinaryResult = await uploadToCloudinary(buffer, {
      folder: 'skyluxe/media',
      resourceType,
    })

    const mediaItem = await withRetry(
      () =>
        prisma.mediaItem.create({
          data: {
            title,
            category,
            tags,
            isPremium,
            isTeaser,
            cloudinaryId: cloudinaryResult!.public_id,
            cloudinaryUrl: cloudinaryResult!.secure_url,
            thumbnailUrl: cloudinaryResult!.thumbnail_url,
            mediaType: resourceType,
            width: cloudinaryResult!.width,
            height: cloudinaryResult!.height,
            duration: cloudinaryResult!.duration,
            fileSize: cloudinaryResult!.bytes,
            format: cloudinaryResult!.format,
            isDraft,
            publishedAt: isDraft ? null : new Date(),
          },
        }),
      5,
      3000,
    )

    return NextResponse.json({ success: true, item: mediaItem })
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error)
    console.error('[Upload Error]', msg)

    // Distinguish DB failure from Cloudinary failure for the client
    if (cloudinaryResult) {
      // File made it to Cloudinary but DB save failed — tell the user to retry
      return NextResponse.json(
        { error: 'File uploaded but failed to save — please try again in a moment' },
        { status: 503 },
      )
    }

    if (msg.includes('SELECT 1') || msg.includes('connection') || msg.includes('Timed out')) {
      return NextResponse.json(
        { error: 'Database is waking up — please try again in a few seconds' },
        { status: 503 },
      )
    }

    return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
  }
}
