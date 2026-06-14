// src/components/gallery/types.ts
// Shared types for gallery components

export interface MediaItem {
  id: string
  title: string
  description?: string | null
  cloudinaryUrl: string
  thumbnailUrl?: string | null
  mediaType: string       // 'image' | 'video'
  category: string
  tags: string[]
  isPremium: boolean
  isTeaser: boolean
  width?: number | null
  height?: number | null
  duration?: number | null
  publishedAt?: string | null
  viewCount: number
}

export type GalleryCategory =
  | 'all'
  | 'fashion'
  | 'lifestyle'
  | 'fitness'
  | 'bts'
  | 'travel'
  | 'premium'
  | 'other'

export const CATEGORIES: { value: GalleryCategory; label: string }[] = [
  { value: 'all',       label: 'All' },
  { value: 'fashion',   label: 'Fashion' },
  { value: 'lifestyle', label: 'Lifestyle' },
  { value: 'fitness',   label: 'Fitness' },
  { value: 'bts',       label: 'BTS' },
  { value: 'travel',    label: 'Travel' },
  { value: 'premium',   label: '💎 Premium' },
]
