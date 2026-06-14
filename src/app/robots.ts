// src/app/robots.ts
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://skyluxe.com'
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/gallery'],
        disallow: ['/admin', '/admin/', '/api/', '/login'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
