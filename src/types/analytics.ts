// src/types/analytics.ts

export type AnalyticsEventType =
  | 'page_view'
  | 'social_click'
  | 'cta_click'
  | 'gallery_view'
  | 'newsletter_subscribe'

export interface AnalyticsEvent {
  id: string
  type: AnalyticsEventType
  target: string | null
  metadata: Record<string, unknown> | null
  createdAt: Date
}

export interface DailyStats {
  id: string
  date: Date
  pageViews: number
  socialClicks: number
  ctaClicks: number
  galleryViews: number
  createdAt: Date
}

export interface NewsletterSubscriber {
  id: string
  email: string
  isActive: boolean
  subscribedAt: Date
}

export interface TrackEventInput {
  type: AnalyticsEventType
  target?: string
  metadata?: Record<string, unknown>
}

export interface AnalyticsSummary {
  pageViews: number
  socialClicks: number
  ctaClicks: number
  galleryViews: number
  newsletterSubscribers: number
  galleryItemCount: number
}

export interface ChartDataPoint {
  date: string
  pageViews: number
  socialClicks: number
  ctaClicks: number
}

export interface SocialClickBreakdown {
  platform: string
  clicks: number
}
