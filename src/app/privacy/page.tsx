// src/app/privacy/page.tsx
import Link from 'next/link'
import type { Metadata } from 'next'
import { CREATOR_CONFIG } from '@/constants/creator-config'

export const metadata: Metadata = {
  title: `Privacy Policy — ${CREATOR_CONFIG.name}`,
  description: 'Privacy policy for the Skyluxe creator platform.',
}

const LAST_UPDATED = 'June 15, 2025'

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#000000] px-5 py-20 md:px-8">
      {/* Ambient glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 opacity-[0.07]"
          style={{ background: 'radial-gradient(ellipse, rgba(155,48,255,1) 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative mx-auto max-w-3xl">
        {/* Back */}
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-white/40 transition-colors hover:text-white"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          ← Back to Home
        </Link>

        {/* Header */}
        <div className="mb-12 border-b border-white/[0.06] pb-10">
          <p className="mb-3 text-xs tracking-[0.4em] uppercase text-[#9B30FF]" style={{ fontFamily: 'var(--font-inter)' }}>
            Legal
          </p>
          <h1
            className="font-light text-white"
            style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.05 }}
          >
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-white/40" style={{ fontFamily: 'var(--font-inter)' }}>
            Last updated: {LAST_UPDATED}
          </p>
        </div>

        {/* Body */}
        <div className="space-y-10 text-white/70" style={{ fontFamily: 'var(--font-inter)', fontSize: '0.9375rem', lineHeight: '1.8' }}>

          <Section title="1. Introduction">
            <p>
              Welcome to {CREATOR_CONFIG.name} (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;). This Privacy Policy explains how we collect,
              use, and protect your information when you visit our website and interact with our content and services.
              By accessing this site, you agree to the practices described in this policy.
            </p>
          </Section>

          <Section title="2. Information We Collect">
            <p>We may collect the following types of information:</p>
            <ul className="mt-3 space-y-2 pl-4">
              <li className="flex gap-2"><span className="mt-1 text-[#FF2D78] flex-shrink-0">◈</span> <span><strong className="text-white">Email address</strong> — when you subscribe to our newsletter or contact us.</span></li>
              <li className="flex gap-2"><span className="mt-1 text-[#FF2D78] flex-shrink-0">◈</span> <span><strong className="text-white">Usage data</strong> — pages visited, time on page, referral source, and browser/device type via analytics tools.</span></li>
              <li className="flex gap-2"><span className="mt-1 text-[#FF2D78] flex-shrink-0">◈</span> <span><strong className="text-white">Cookies</strong> — small files stored on your device to improve your experience and enable analytics.</span></li>
            </ul>
            <p className="mt-4">
              We do not collect payment information directly. Subscriptions and payments are processed exclusively through
              third-party platforms (OnlyFans, Fansly) under their own privacy policies.
            </p>
          </Section>

          <Section title="3. How We Use Your Information">
            <p>We use collected information to:</p>
            <ul className="mt-3 space-y-2 pl-4">
              <li className="flex gap-2"><span className="mt-1 text-[#9B30FF] flex-shrink-0">◈</span> Send newsletters and updates you have subscribed to.</li>
              <li className="flex gap-2"><span className="mt-1 text-[#9B30FF] flex-shrink-0">◈</span> Understand how visitors use our site and improve content.</li>
              <li className="flex gap-2"><span className="mt-1 text-[#9B30FF] flex-shrink-0">◈</span> Communicate with you if you reach out directly.</li>
              <li className="flex gap-2"><span className="mt-1 text-[#9B30FF] flex-shrink-0">◈</span> Comply with legal obligations.</li>
            </ul>
            <p className="mt-4">
              We will never sell, rent, or share your personal information with third parties for marketing purposes.
            </p>
          </Section>

          <Section title="4. Cookies">
            <p>
              This site uses cookies for analytics (e.g., page view tracking). You may disable cookies in your browser
              settings; however, some features of the site may not function correctly without them. No personally
              identifiable information is collected via cookies without your consent.
            </p>
          </Section>

          <Section title="5. Third-Party Links">
            <p>
              Our site contains links to third-party platforms including OnlyFans, Fansly, Instagram, TikTok, and
              others. These platforms have their own privacy policies, and we are not responsible for their practices.
              We encourage you to review their policies before engaging with those services.
            </p>
          </Section>

          <Section title="6. Adult Content Disclosure">
            <p>
              This website contains links to adult content platforms. You must be 18 years of age or older to access
              this site. By continuing to use this site, you confirm that you are of legal age in your jurisdiction to
              view adult content.
            </p>
          </Section>

          <Section title="7. Data Retention">
            <p>
              Newsletter subscribers&apos; email addresses are retained until they unsubscribe. You may request deletion
              of your data at any time by contacting us. Analytics data is retained in aggregate and non-identifiable form.
            </p>
          </Section>

          <Section title="8. Your Rights">
            <p>Depending on your location, you may have the right to:</p>
            <ul className="mt-3 space-y-2 pl-4">
              <li className="flex gap-2"><span className="mt-1 text-[#C9A84C] flex-shrink-0">◈</span> Access the personal data we hold about you.</li>
              <li className="flex gap-2"><span className="mt-1 text-[#C9A84C] flex-shrink-0">◈</span> Request correction or deletion of your data.</li>
              <li className="flex gap-2"><span className="mt-1 text-[#C9A84C] flex-shrink-0">◈</span> Unsubscribe from communications at any time.</li>
              <li className="flex gap-2"><span className="mt-1 text-[#C9A84C] flex-shrink-0">◈</span> Lodge a complaint with a data protection authority (EU/UK residents).</li>
            </ul>
          </Section>

          <Section title="9. Security">
            <p>
              We take reasonable technical measures to protect your information. However, no method of transmission
              over the Internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </Section>

          <Section title="10. Changes to This Policy">
            <p>
              We may update this Privacy Policy from time to time. The &quot;Last updated&quot; date at the top of this page
              will reflect any changes. Continued use of this site after changes constitutes your acceptance of the
              updated policy.
            </p>
          </Section>

          <Section title="11. Contact">
            <p>
              If you have any questions about this Privacy Policy, please reach out via our social platforms or
              through the contact method listed on our profile pages.
            </p>
          </Section>
        </div>

        {/* Footer nav */}
        <div className="mt-16 flex flex-wrap items-center gap-4 border-t border-white/[0.06] pt-8">
          <Link href="/terms" className="text-xs text-white/40 transition-colors hover:text-white" style={{ fontFamily: 'var(--font-inter)' }}>
            Terms of Service →
          </Link>
          <Link href="/" className="text-xs text-white/40 transition-colors hover:text-white" style={{ fontFamily: 'var(--font-inter)' }}>
            Home →
          </Link>
        </div>
      </div>
    </main>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2
        className="mb-4 text-lg font-light text-white"
        style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.4rem' }}
      >
        {title}
      </h2>
      <div>{children}</div>
    </div>
  )
}
