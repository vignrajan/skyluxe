// src/types/admin.ts

export interface AdminUser {
  id: string
  email: string
  username: string
  avatarUrl: string | null
  bio: string | null
  heroText: string | null
  createdAt: Date
  updatedAt: Date
}

export interface SocialLink {
  id: string
  platform: string
  url: string
  label: string | null
  clicks: number
  sortOrder: number
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface MediaUpload {
  file: File
  title: string
  description?: string
  category: string
  tags?: string[]
  isPremium?: boolean
  isDraft?: boolean
}

export interface ScheduledItem {
  id: string
  title: string
  category: string
  mediaUrl: string
  mediaType: string
  isDraft: boolean
  publishedAt: Date | null
  sortOrder: number
}

export interface UpdateProfileInput {
  username?: string
  bio?: string
  heroText?: string
  avatarUrl?: string
}

export interface UpdateSocialLinkInput {
  id?: string
  platform: string
  url: string
  label?: string
  sortOrder?: number
  isActive?: boolean
}

export type StatCardVariant = 'pink' | 'purple' | 'gold' | 'white'

export interface StatCardData {
  title: string
  value: number | string
  delta?: number
  icon: string
  variant?: StatCardVariant
}
