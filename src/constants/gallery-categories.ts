// src/constants/gallery-categories.ts

export const GALLERY_CATEGORIES = [
  { id: 'all',       label: 'All',       emoji: '✦' },
  { id: 'fashion',   label: 'Fashion',   emoji: '👗' },
  { id: 'lifestyle', label: 'Lifestyle', emoji: '🌿' },
  { id: 'fitness',   label: 'Fitness',   emoji: '💪' },
  { id: 'bts',       label: 'BTS',       emoji: '🎬' },
  { id: 'travel',    label: 'Travel',    emoji: '✈️' },
  { id: 'premium',   label: 'Premium',   emoji: '🔒' },
] as const

export type GalleryCategoryId = (typeof GALLERY_CATEGORIES)[number]['id']
export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number]

/** Map category id to display label */
export function getCategoryLabel(id: GalleryCategoryId): string {
  return GALLERY_CATEGORIES.find((c) => c.id === id)?.label ?? id
}

/** All category ids for Prisma query filtering (excluding 'all') */
export const GALLERY_CATEGORY_IDS = GALLERY_CATEGORIES.filter(
  (c) => c.id !== 'all'
).map((c) => c.id)

export const GALLERY_PAGE_SIZE = 12
