// src/constants/social-links.ts
// All 9 social platforms with glow colors, icons, and type definitions

export const SOCIAL_PLATFORMS = [
  {
    id: 'instagram',
    label: 'Instagram',
    icon: 'SiInstagram',
    glowColor: '#E1306C',
    glowColorRgb: '225, 48, 108',
    placeholder: 'https://instagram.com/yourhandle',
    isPrimary: false,
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    icon: 'SiTiktok',
    glowColor: '#69C9D0',
    glowColorRgb: '105, 201, 208',
    placeholder: 'https://tiktok.com/@yourhandle',
    isPrimary: false,
  },
  {
    id: 'twitter',
    label: 'Twitter / X',
    icon: 'SiX',
    glowColor: '#1DA1F2',
    glowColorRgb: '29, 161, 242',
    placeholder: 'https://x.com/yourhandle',
    isPrimary: false,
  },
  {
    id: 'onlyfans',
    label: 'OnlyFans',
    icon: 'SiOnlyfans',
    glowColor: '#00AFF0',
    glowColorRgb: '0, 175, 240',
    placeholder: 'https://onlyfans.com/yourhandle',
    isPrimary: true,
  },
  {
    id: 'fansly',
    label: 'Fansly',
    icon: 'FaFire', // closest icon — no Fansly icon in react-icons
    glowColor: '#FF2D78',
    glowColorRgb: '255, 45, 120',
    placeholder: 'https://fansly.com/yourhandle',
    isPrimary: true,
  },
  {
    id: 'reddit',
    label: 'Reddit',
    icon: 'SiReddit',
    glowColor: '#FF4500',
    glowColorRgb: '255, 69, 0',
    placeholder: 'https://reddit.com/u/yourhandle',
    isPrimary: false,
  },
  {
    id: 'telegram',
    label: 'Telegram',
    icon: 'SiTelegram',
    glowColor: '#2CA5E0',
    glowColorRgb: '44, 165, 224',
    placeholder: 'https://t.me/yourhandle',
    isPrimary: false,
  },
  {
    id: 'snapchat',
    label: 'Snapchat',
    icon: 'SiSnapchat',
    glowColor: '#FFFC00',
    glowColorRgb: '255, 252, 0',
    placeholder: 'https://snapchat.com/add/yourhandle',
    isPrimary: false,
    borderOnly: true, // Too bright for bg fill — border glow only
  },
  {
    id: 'youtube',
    label: 'YouTube',
    icon: 'SiYoutube',
    glowColor: '#FF0000',
    glowColorRgb: '255, 0, 0',
    placeholder: 'https://youtube.com/@yourhandle',
    isPrimary: false,
  },
] as const

export type SocialPlatformId = (typeof SOCIAL_PLATFORMS)[number]['id']
export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number]

/** Get platform config by id */
export function getPlatform(id: SocialPlatformId) {
  return SOCIAL_PLATFORMS.find((p) => p.id === id)
}

/** Get only primary platforms (OnlyFans + Fansly) */
export const PRIMARY_PLATFORMS = SOCIAL_PLATFORMS.filter((p) => p.isPrimary)
