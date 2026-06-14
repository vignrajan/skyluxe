import type { Metadata } from 'next'
import { Inter, Cormorant_Garamond } from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'
import { SessionProvider } from '@/components/providers/SessionProvider'
import { CREATOR_CONFIG } from '@/constants/creator-config'
import './globals.css'

/* ─── Font Loading ─────────────────────────────────────────────────────── */
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
  weight: ['300', '400', '500', '600', '700', '800', '900'],
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
})

/* ─── Metadata ─────────────────────────────────────────────────────────── */
export const metadata: Metadata = {
  title: {
    default: CREATOR_CONFIG.seo.title,
    template: `%s | ${CREATOR_CONFIG.name}`,
  },
  description: CREATOR_CONFIG.seo.description,
  metadataBase: new URL(CREATOR_CONFIG.siteUrl),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: CREATOR_CONFIG.siteUrl,
    siteName: CREATOR_CONFIG.name,
    title: CREATOR_CONFIG.seo.title,
    description: CREATOR_CONFIG.seo.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: CREATOR_CONFIG.seo.title,
    description: CREATOR_CONFIG.seo.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

/* ─── Root Layout ──────────────────────────────────────────────────────── */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} dark`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen bg-black text-white antialiased"
        style={{
          fontFamily: '-apple-system, BlinkMacSystemFont, var(--font-inter), "Helvetica Neue", Arial, sans-serif',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
          textRendering: 'optimizeLegibility',
        }}
      >
        <SessionProvider>
          {children}
        </SessionProvider>
        <Toaster
          theme="dark"
          toastOptions={{
            style: {
              background: 'rgba(28, 28, 30, 0.95)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              backdropFilter: 'blur(20px)',
              fontFamily: '-apple-system, BlinkMacSystemFont, var(--font-inter), sans-serif',
              fontSize: '14px',
              fontWeight: '400',
            },
          }}
        />
      </body>
    </html>
  )
}
