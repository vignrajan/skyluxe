// src/types/gallery.ts

import type { GalleryCategoryId } from '@/constants/gallery-categories'

export interface GalleryItem {
  id: string
  title: string
  description: string | null
  mediaUrl: string
  mediaType: 'image' | 'video'
  category: GalleryCategoryId
  tags: string[]
  isPremium: boolean
  isDraft: boolean
  publishedAt: Date | null
  sortOrder: number
  createdAt: Date
  updatedAt: Date
}

export interface GalleryFilter {
  category?: GalleryCategoryId
  page?: number
  limit?: number
  isPremium?: boolean
}

export interface GalleryResponse {
  items: GalleryItem[]
  total: number
  hasMore: boolean
  page: number
}

export interface CreateGalleryItemInput {
  title: string
  description?: string
  mediaUrl: string
  mediaType: 'image' | 'video'
  category: GalleryCategoryId
  tags?: string[]
  isPremium?: boolean
  isDraft?: boolean
  publishedAt?: Date
  sortOrder?: number
}

export interface UpdateGalleryItemInput extends Partial<CreateGalleryItemInput> {
  id: string
}
