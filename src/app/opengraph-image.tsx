// src/app/opengraph-image.tsx
// Dynamic OG image — replaces the missing /og-image.jpg
// Served at /opengraph-image by Next.js App Router

import { ImageResponse } from 'next/og'
import { CREATOR_CONFIG } from '@/constants/creator-config'

export const runtime = 'edge'
export const alt = `${CREATOR_CONFIG.name} — Official`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #050008 0%, #0d0015 40%, #080005 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Purple glow top-left */}
        <div
          style={{
            position: 'absolute',
            top: -100,
            left: -100,
            width: 600,
            height: 600,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(155,48,255,0.4) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
        {/* Pink glow bottom-right */}
        <div
          style={{
            position: 'absolute',
            bottom: -80,
            right: -80,
            width: 500,
            height: 500,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,45,120,0.35) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />

        {/* Content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            zIndex: 1,
          }}
        >
          {/* Eyebrow */}
          <div
            style={{
              fontSize: 14,
              fontFamily: 'sans-serif',
              letterSpacing: '0.35em',
              textTransform: 'uppercase',
              color: 'rgba(255,45,120,0.9)',
            }}
          >
            Official Portfolio
          </div>

          {/* Name */}
          <div
            style={{
              fontSize: 96,
              fontFamily: 'serif',
              fontWeight: 300,
              color: '#ffffff',
              letterSpacing: '-0.03em',
              lineHeight: 1,
            }}
          >
            {CREATOR_CONFIG.name}
          </div>

          {/* Divider */}
          <div
            style={{
              width: 120,
              height: 1,
              background: 'linear-gradient(90deg, transparent, rgba(255,45,120,0.7), transparent)',
              marginTop: 8,
              marginBottom: 8,
            }}
          />

          {/* Tagline */}
          <div
            style={{
              fontSize: 20,
              fontFamily: 'sans-serif',
              fontWeight: 300,
              color: 'rgba(255,255,255,0.5)',
              letterSpacing: '0.04em',
            }}
          >
            {CREATOR_CONFIG.tagline}
          </div>
        </div>

        {/* Bottom gradient bar */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 3,
            background: 'linear-gradient(90deg, #9B30FF, #FF2D78, #C9A84C)',
          }}
        />
      </div>
    ),
    { ...size }
  )
}
