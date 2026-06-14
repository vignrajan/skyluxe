// src/app/page.tsx
// Full luxury home page — all 7 sections assembled
// Profile data and social links fetched from DB on every request (ISR via layout revalidation)

import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/home/HeroSection'
import { AboutSection } from '@/components/home/AboutSection'
import { FeaturedContent } from '@/components/home/FeaturedContent'
import { SocialHub } from '@/components/home/SocialHub'
import { VIPSection } from '@/components/home/VIPSection'
import { NewsletterSection } from '@/components/home/NewsletterSection'
import { getPublicData } from '@/lib/public-profile'

export default async function HomePage() {
  const { profile, socialLinks } = await getPublicData()

  return (
    <>
      <Navbar name={profile.name} ctaUrl={profile.onlyfansUrl} />

      <main className="relative overflow-x-hidden bg-black">
        {/* 1. Cinematic hero */}
        <HeroSection profile={profile} socialLinks={socialLinks} />

        {/* 2. About / bio / stats */}
        <AboutSection profile={profile} />

        {/* 3. Featured teaser gallery */}
        <FeaturedContent />

        {/* 4. Social hub — all platforms from DB */}
        <SocialHub socialLinks={socialLinks} />

        {/* 5. VIP conversion section */}
        <VIPSection profile={profile} />

        {/* 6. Newsletter capture */}
        <NewsletterSection />
      </main>

      <Footer />
    </>
  )
}
