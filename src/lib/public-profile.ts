// src/lib/public-profile.ts
// Server-side helper — fetches public profile + social links from DB
// Uses React cache() for per-request deduplication (called from multiple pages)

import { cache } from 'react'
import { prisma } from '@/lib/prisma'
import { CREATOR_CONFIG } from '@/constants/creator-config'

export interface PublicProfile {
  name: string
  tagline: string
  bio: string
  location: string
  ctaPrimaryLabel: string
  ctaSecondaryLabel: string
  onlyfansUrl: string
  fanslyUrl: string
  avatarUrl: string | null
}

export interface PublicSocialLink {
  id: string
  platform: string
  label: string | null
  url: string
  isPrimary: boolean
  glowColor: string
}

export const getPublicData = cache(async (): Promise<{
  profile: PublicProfile
  socialLinks: PublicSocialLink[]
}> => {
  try {
    const [adminUser, socialLinks] = await Promise.all([
      prisma.adminUser.findFirst({
        select: {
          displayName: true,
          tagline: true,
          bio: true,
          location: true,
          ctaPrimaryLabel: true,
          ctaSecondaryLabel: true,
          avatarUrl: true,
        },
      }),
      prisma.socialLink.findMany({
        where: { isActive: true },
        orderBy: { sortOrder: 'asc' },
        select: { id: true, platform: true, label: true, url: true, isPrimary: true, glowColor: true },
      }),
    ])

    const onlyfansUrl = socialLinks.find(l => l.platform === 'onlyfans')?.url ?? CREATOR_CONFIG.onlyfansUrl
    const fanslyUrl = socialLinks.find(l => l.platform === 'fansly')?.url ?? CREATOR_CONFIG.fanslyUrl

    return {
      profile: {
        name: adminUser?.displayName ?? CREATOR_CONFIG.name,
        tagline: adminUser?.tagline ?? CREATOR_CONFIG.tagline,
        bio: adminUser?.bio ?? CREATOR_CONFIG.bio,
        location: adminUser?.location ?? CREATOR_CONFIG.location,
        ctaPrimaryLabel: adminUser?.ctaPrimaryLabel ?? 'Join OnlyFans',
        ctaSecondaryLabel: adminUser?.ctaSecondaryLabel ?? 'VIP Access',
        onlyfansUrl,
        fanslyUrl,
        avatarUrl: adminUser?.avatarUrl ?? null,
      },
      socialLinks,
    }
  } catch {
    return {
      profile: {
        name: CREATOR_CONFIG.name,
        tagline: CREATOR_CONFIG.tagline,
        bio: CREATOR_CONFIG.bio,
        location: CREATOR_CONFIG.location,
        ctaPrimaryLabel: 'Join OnlyFans',
        ctaSecondaryLabel: 'VIP Access',
        onlyfansUrl: CREATOR_CONFIG.onlyfansUrl,
        fanslyUrl: CREATOR_CONFIG.fanslyUrl,
        avatarUrl: null,
      },
      socialLinks: [],
    }
  }
})
