// src/lib/cloudinary.ts
// Cloudinary server-side SDK wrapper — upload, delete, transform helpers

import { v2 as cloudinary } from 'cloudinary'

// Auto-configure from env (called at module load — safe for server only)
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
})

export { cloudinary }

// ─── Upload from buffer (for API route) ───────────────────────────────────────
export async function uploadToCloudinary(
  buffer: Buffer,
  options: {
    folder?: string
    resourceType?: 'image' | 'video' | 'auto'
    publicId?: string
    transformation?: object[]
  } = {}
): Promise<{
  public_id: string
  secure_url: string
  width?: number
  height?: number
  duration?: number
  format: string
  bytes: number
  resource_type: string
  thumbnail_url?: string
}> {
  const {
    folder = 'skyluxe/media',
    resourceType = 'auto',
    publicId,
    transformation,
  } = options

  return new Promise((resolve, reject) => {
    const uploadOptions: Record<string, unknown> = {
      folder,
      resource_type: resourceType,
      ...(publicId && { public_id: publicId }),
      ...(transformation && { transformation }),
    }

    const stream = cloudinary.uploader.upload_stream(
      uploadOptions,
      (error, result) => {
        if (error || !result) reject(error ?? new Error('Upload failed'))
        else {
          resolve({
            public_id: result.public_id,
            secure_url: result.secure_url,
            width: result.width,
            height: result.height,
            duration: result.duration,
            format: result.format,
            bytes: result.bytes,
            resource_type: result.resource_type,
            // Generate thumbnail for videos
            thumbnail_url:
              result.resource_type === 'video'
                ? cloudinary.url(result.public_id, {
                    resource_type: 'video',
                    format: 'jpg',
                    transformation: [{ width: 400, crop: 'fill', quality: 'auto' }],
                  })
                : undefined,
          })
        }
      }
    )
    stream.end(buffer)
  })
}

// ─── Delete asset ──────────────────────────────────────────────────────────────
export async function deleteFromCloudinary(
  publicId: string,
  resourceType: 'image' | 'video' | 'raw' = 'image'
): Promise<void> {
  await cloudinary.uploader.destroy(publicId, { resource_type: resourceType })
}

// ─── Generate optimized URL ────────────────────────────────────────────────────
export function getOptimizedUrl(
  publicId: string,
  options: {
    width?: number
    height?: number
    quality?: number | 'auto'
    format?: string | 'auto'
    crop?: string
    blur?: number
  } = {}
): string {
  const { width, height, quality = 'auto', format = 'auto', crop = 'fill', blur } = options
  return cloudinary.url(publicId, {
    transformation: [
      {
        ...(width && { width }),
        ...(height && { height }),
        crop,
        quality,
        fetch_format: format,
        ...(blur && { effect: `blur:${blur}` }),
      },
    ],
  })
}

// ─── Generate signed upload preset URL (for client-side uploads) ───────────
export function getSignedUploadParams(folder = 'skyluxe/media') {
  const timestamp = Math.round(new Date().getTime() / 1000)
  const paramsToSign = `folder=${folder}&timestamp=${timestamp}`
  const signature = cloudinary.utils.api_sign_request(
    { folder, timestamp },
    process.env.CLOUDINARY_API_SECRET!
  )
  return {
    signature,
    timestamp,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME!,
    apiKey: process.env.CLOUDINARY_API_KEY!,
    folder,
  }
}
