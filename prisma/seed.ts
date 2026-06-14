// prisma/seed.ts
// One-time admin account seeder
// Usage: npx tsx prisma/seed.ts

import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const email = process.env.ADMIN_EMAIL ?? 'admin@skyluxe.com'
  const password = process.env.ADMIN_PASSWORD ?? 'changeme123!'
  const displayName = process.env.ADMIN_DISPLAY_NAME ?? 'Skyluxe'

  if (!email || !password) {
    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env.local before seeding')
  }

  const hashedPassword = await bcrypt.hash(password, 12)

  const admin = await prisma.adminUser.upsert({
    where: { email },
    update: { hashedPassword, displayName },
    create: {
      email,
      hashedPassword,
      displayName,
      tagline: 'Luxury. Elegance. Exclusivity.',
    },
  })

  // Seed default social links
  const defaultSocials = [
    { platform: 'onlyfans', label: 'OnlyFans', url: '', sortOrder: 0, isPrimary: true, glowColor: '#00AFF0', isActive: false },
    { platform: 'fansly', label: 'Fansly', url: '', sortOrder: 1, isPrimary: true, glowColor: '#FF2D78', isActive: false },
    { platform: 'instagram', label: 'Instagram', url: '', sortOrder: 2, isPrimary: false, glowColor: '#E1306C', isActive: false },
    { platform: 'tiktok', label: 'TikTok', url: '', sortOrder: 3, isPrimary: false, glowColor: '#69C9D0', isActive: false },
    { platform: 'twitter', label: 'Twitter/X', url: '', sortOrder: 4, isPrimary: false, glowColor: '#1DA1F2', isActive: false },
    { platform: 'reddit', label: 'Reddit', url: '', sortOrder: 5, isPrimary: false, glowColor: '#FF4500', isActive: false },
    { platform: 'telegram', label: 'Telegram', url: '', sortOrder: 6, isPrimary: false, glowColor: '#2CA5E0', isActive: false },
    { platform: 'snapchat', label: 'Snapchat', url: '', sortOrder: 7, isPrimary: false, glowColor: '#FFFC00', isActive: false },
    { platform: 'youtube', label: 'YouTube', url: '', sortOrder: 8, isPrimary: false, glowColor: '#FF0000', isActive: false },
  ]

  for (const social of defaultSocials) {
    await prisma.socialLink.upsert({
      where: { id: `seed-${social.platform}` },
      update: {},
      create: { id: `seed-${social.platform}`, ...social },
    })
  }

  console.log(`✅ Admin seeded: ${admin.email}`)
  console.log(`✅ Social links seeded: ${defaultSocials.length} platforms`)
  console.log(`\n🔐 Login at /login with:`)
  console.log(`   Email: ${email}`)
  console.log(`   Password: ${password}`)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
