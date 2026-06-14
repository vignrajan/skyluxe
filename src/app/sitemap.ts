// src/app/sitemap.ts
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://skyluxe.com'
  const now = new Date()
  return [
    { url: baseUrl,                 lastModified: now, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${baseUrl}/gallery`,    lastModified: now, changeFrequency: 'daily',   priority: 0.9 },
  ]
}
