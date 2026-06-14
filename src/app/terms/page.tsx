// src/app/terms/page.tsx
import Link from 'next/link'
import type { Metadata } from 'next'
import { CREATOR_CONFIG } from '@/constants/creator-config'

export const metadata: Metadata = {
  title: `Terms of Service — ${CREATOR_CONFIG.name}`,
  description: 'Terms of service for the Skyluxe creator platform.',
}

const LAST_UPDATED = 'June 15, 2025'

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#000000] px-5 py-20 md:px-8">
      {/* Ambient glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 opacity-[0.07]"
          style={{ background: 'radial-gradient(ellipse, rgba(255,45,120,1) 0%, transparent 70%)' }}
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
          <p className="mb-3 text-xs tracking-[0.4em] uppercase text-[#FF2D78]" style={{ fontFamily: 'var(--font-inter)' }}>
            Legal
          </p>
          <h1
            className="font-light text-white"
            style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.05 }}
          >
            Terms of Service
          </h1>
          <p className="mt-4 text-sm text-white/40" style={{ fontFamily: 'var(--font-inter)' }}>
            Last updated: {LAST_UPDATED}
          </p>
        </div>

        {/* Body */}
        <div className="space-y-10 text-white/70" style={{ fontFamily: 'var(--font-inter)', fontSize: '0.9375rem', lineHeight: '1.8' }}>

          <Section title="1. Acceptance of Terms">
            <p>
              By accessing or using the {CREATOR_CONFIG.name} website (&quot;Site&quot;), you agree to be bound by these Terms
              of Service (&quot;Terms&quot;). If you do not agree with any part of these Terms, please do not use the Site.
              These Terms apply to all visitors and users of the Site.
            </p>
          </Section>

          <Section title="2. Age Restriction">
            <p>
              This Site is intended for adults only. You must be at least <strong className="text-white">18 years of age</strong> (or the age of majority
              in your jurisdiction, whichever is greater) to access this Site. By using this Site, you represent and
              warrant that you meet this age requirement. We reserve the right to terminate access for any user we
              believe to be underage.
            </p>
          </Section>

          <Section title="3. Nature of Content">
            <p>
              This Site is a portfolio and marketing platform for the creator known as {CREATOR_CONFIG.name}. The Site
              itself does not host adult content — it links to third-party subscription platforms including OnlyFans
              and Fansly, where exclusive content is distributed under those platforms&apos; own terms and conditions.
            </p>
            <p className="mt-4">
              Access to content on third-party platforms is governed by the respective platform&apos;s terms of service and
              requires a separate account and subscription with that platform.
            </p>
          </Section>

          <Section title="4. Permitted Use">
            <p>You agree to use this Site only for lawful purposes. You must not:</p>
            <ul className="mt-3 space-y-2 pl-4">
              <li className="flex gap-2"><span className="mt-1 text-[#FF2D78] flex-shrink-0">◈</span> Copy, reproduce, distribute, or republish any content from this Site without express written permission.</li>
              <li className="flex gap-2"><span className="mt-1 text-[#FF2D78] flex-shrink-0">◈</span> Use this Site to harass, defame, or harm others.</li>
              <li className="flex gap-2"><span className="mt-1 text-[#FF2D78] flex-shrink-0">◈</span> Attempt to gain unauthorized access to any part of the Site or its infrastructure.</li>
              <li className="flex gap-2"><span className="mt-1 text-[#FF2D78] flex-shrink-0">◈</span> Scrape, crawl, or systematically download content from the Site.</li>
              <li className="flex gap-2"><span className="mt-1 text-[#FF2D78] flex-shrink-0">◈</span> Use the Site in any way that violates applicable local, national, or international law.</li>
            </ul>
          </Section>

          <Section title="5. Intellectual Property">
            <p>
              All content on this Site — including but not limited to text, graphics, photographs, logos, and design —
              is the property of {CREATOR_CONFIG.name} or its licensors and is protected by applicable copyright and
              intellectual property laws. Unauthorized use is strictly prohibited.
            </p>
          </Section>

          <Section title="6. Newsletter & Communications">
            <p>
              By subscribing to our newsletter, you consent to receive periodic emails containing updates,
              announcements, and promotional content. You may unsubscribe at any time by clicking the unsubscribe
              link in any email. We will not send unsolicited commercial messages.
            </p>
          </Section>

          <Section title="7. Third-Party Links">
            <p>
              This Site contains links to third-party websites and platforms. These links are provided for convenience
              only. We have no control over the content or practices of third-party sites and accept no responsibility
              for them. Visiting third-party links is at your own risk.
            </p>
          </Section>

          <Section title="8. Disclaimers">
            <p>
              This Site is provided &quot;as is&quot; without warranties of any kind, express or implied. We do not warrant
              that the Site will be uninterrupted, error-free, or free of viruses or other harmful components.
              We reserve the right to modify, suspend, or discontinue the Site at any time without notice.
            </p>
          </Section>

          <Section title="9. Limitation of Liability">
            <p>
              To the fullest extent permitted by law, {CREATOR_CONFIG.name} shall not be liable for any indirect,
              incidental, special, consequential, or punitive damages arising from your use of or inability to
              use this Site, even if advised of the possibility of such damages.
            </p>
          </Section>

          <Section title="10. Governing Law">
            <p>
              These Terms shall be governed by and construed in accordance with the laws of the State of California,
              United States, without regard to its conflict of law provisions. Any disputes arising under these Terms
              shall be subject to the exclusive jurisdiction of the courts located in Los Angeles County, California.
            </p>
          </Section>

          <Section title="11. Changes to Terms">
            <p>
              We reserve the right to update these Terms at any time. The &quot;Last updated&quot; date at the top of this
              page will reflect changes. Your continued use of the Site after any changes constitutes acceptance of
              the new Terms. It is your responsibility to review these Terms periodically.
            </p>
          </Section>

          <Section title="12. Contact">
            <p>
              If you have any questions regarding these Terms, please contact us through our social platform profiles
              or via the contact information provided on our subscription platforms.
            </p>
          </Section>
        </div>

        {/* Footer nav */}
        <div className="mt-16 flex flex-wrap items-center gap-4 border-t border-white/[0.06] pt-8">
          <Link href="/privacy" className="text-xs text-white/40 transition-colors hover:text-white" style={{ fontFamily: 'var(--font-inter)' }}>
            Privacy Policy →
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
        className="mb-4 font-light text-white"
        style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.4rem' }}
      >
        {title}
      </h2>
      <div>{children}</div>
    </div>
  )
}
