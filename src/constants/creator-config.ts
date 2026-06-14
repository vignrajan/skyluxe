// src/constants/creator-config.ts
// Single source of truth for all creator-specific content
// All values can be overridden via environment variables

export const CREATOR_CONFIG = {
  name: process.env.NEXT_PUBLIC_CREATOR_NAME ?? 'Skyluxe',
  username: process.env.NEXT_PUBLIC_CREATOR_USERNAME ?? '@skyluxe',
  tagline: process.env.NEXT_PUBLIC_CREATOR_TAGLINE ?? 'Luxury. Elegance. Exclusivity.',
  bio: process.env.NEXT_PUBLIC_CREATOR_BIO ??
    'Model, creator, and digital icon. Welcome to my world — where luxury meets authenticity. Join millions who follow the exclusive journey.',
  location: process.env.NEXT_PUBLIC_CREATOR_LOCATION ?? 'Los Angeles, CA',

  // Primary CTAs
  onlyfansUrl: process.env.NEXT_PUBLIC_ONLYFANS_URL ?? 'https://onlyfans.com',
  fanslyUrl: process.env.NEXT_PUBLIC_FANSLY_URL ?? 'https://fansly.com',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://skyluxe.com',

  // Stats (shown in About section — update these)
  stats: [
    { label: 'Followers', value: '2.4M', suffix: '+' },
    { label: 'Posts', value: '800', suffix: '+' },
    { label: 'Countries', value: '60', suffix: '+' },
  ],

  // SEO
  seo: {
    title: process.env.NEXT_PUBLIC_CREATOR_NAME
      ? `${process.env.NEXT_PUBLIC_CREATOR_NAME} | Official`
      : 'Skyluxe | Official',
    description:
      'The official portfolio of an exclusive luxury creator. Premium content, social hub, and VIP access.',
    ogImage: '/og-image.jpg',
  },
} as const

export type CreatorConfig = typeof CREATOR_CONFIG
