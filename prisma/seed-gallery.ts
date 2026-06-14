// prisma/seed-gallery.ts
// Seeds demo gallery items using picsum.photos placeholder images
// Uses raw pg client (1 connection, no pool) to avoid Prisma pool exhaustion
// Run: npx tsx prisma/seed-gallery.ts

import { Client } from 'pg'
import { config } from 'dotenv'
import { resolve } from 'path'

// Load .env so env vars are available when running with tsx
config({ path: resolve(process.cwd(), '.env') })
config({ path: resolve(process.cwd(), '.env.local'), override: true })
// Strip Prisma-specific params that pg Client doesn't understand
const rawUrl = process.env.DATABASE_URL ?? ''
const connUrl = rawUrl
  .replace(/[?&]pgbouncer=[^&]*/g, '')
  .replace(/[?&]pool_timeout=[^&]*/g, '')
  .replace(/[?&]connection_limit=[^&]*/g, '')
  // Clean up any dangling ?& after removal
  .replace(/\?&/, '?')
  .replace(/&&/g, '&')
  .replace(/\?$/, '')

console.log('Using URL host:', new URL(connUrl).hostname)
const DEMO_ITEMS = [
  { id: 'demo-1',  title: 'Golden Hour',          category: 'fashion',   url: 'https://picsum.photos/seed/skylux1/800/1100',  thumb: 'https://picsum.photos/seed/skylux1/400/550',  isPremium: false, isTeaser: false, w: 800, h: 1100, sort: 0 },
  { id: 'demo-2',  title: 'Midnight Noir',         category: 'lifestyle', url: 'https://picsum.photos/seed/skylux2/800/1000',  thumb: 'https://picsum.photos/seed/skylux2/400/500',  isPremium: false, isTeaser: false, w: 800, h: 1000, sort: 1 },
  { id: 'demo-3',  title: 'Velvet Dreams',         category: 'fashion',   url: 'https://picsum.photos/seed/skylux3/800/1200',  thumb: 'https://picsum.photos/seed/skylux3/400/600',  isPremium: true,  isTeaser: true,  w: 800, h: 1200, sort: 2 },
  { id: 'demo-4',  title: 'Ocean Breeze',          category: 'travel',    url: 'https://picsum.photos/seed/skylux4/900/700',   thumb: 'https://picsum.photos/seed/skylux4/450/350',  isPremium: false, isTeaser: false, w: 900, h: 700,  sort: 3 },
  { id: 'demo-5',  title: 'Studio Session',        category: 'bts',       url: 'https://picsum.photos/seed/skylux5/800/900',   thumb: 'https://picsum.photos/seed/skylux5/400/450',  isPremium: false, isTeaser: false, w: 800, h: 900,  sort: 4 },
  { id: 'demo-6',  title: 'Exclusive',             category: 'premium',   url: 'https://picsum.photos/seed/skylux6/800/1050',  thumb: 'https://picsum.photos/seed/skylux6/400/525',  isPremium: true,  isTeaser: false, w: 800, h: 1050, sort: 5 },
  { id: 'demo-7',  title: 'Morning Light',         category: 'lifestyle', url: 'https://picsum.photos/seed/skylux7/800/1100',  thumb: 'https://picsum.photos/seed/skylux7/400/550',  isPremium: false, isTeaser: false, w: 800, h: 1100, sort: 6 },
  { id: 'demo-8',  title: 'City Lights',           category: 'travel',    url: 'https://picsum.photos/seed/skylux8/900/600',   thumb: 'https://picsum.photos/seed/skylux8/450/300',  isPremium: false, isTeaser: false, w: 900, h: 600,  sort: 7 },
  { id: 'demo-9',  title: 'Power Pose',            category: 'fitness',   url: 'https://picsum.photos/seed/skylux9/800/1000',  thumb: 'https://picsum.photos/seed/skylux9/400/500',  isPremium: false, isTeaser: false, w: 800, h: 1000, sort: 8 },
  { id: 'demo-10', title: 'Private Collection',    category: 'premium',   url: 'https://picsum.photos/seed/skylux10/800/1100', thumb: 'https://picsum.photos/seed/skylux10/400/550', isPremium: true,  isTeaser: false, w: 800, h: 1100, sort: 9 },
  { id: 'demo-11', title: 'Rooftop',               category: 'lifestyle', url: 'https://picsum.photos/seed/skylux11/800/800',  thumb: 'https://picsum.photos/seed/skylux11/400/400', isPremium: false, isTeaser: false, w: 800, h: 800,  sort: 10 },
  { id: 'demo-12', title: 'Editorial Cut',         category: 'fashion',   url: 'https://picsum.photos/seed/skylux12/800/1300', thumb: 'https://picsum.photos/seed/skylux12/400/650', isPremium: false, isTeaser: false, w: 800, h: 1300, sort: 11 },
]

async function main() {
  console.log('Connecting to Neon...')
  const client = new Client({ connectionString: connUrl, ssl: { rejectUnauthorized: false }, connectionTimeoutMillis: 30000 })
  await client.connect()
  console.log('✅ Connected. Seeding gallery items...')

  const now = new Date().toISOString()

  for (const item of DEMO_ITEMS) {
    const views = Math.floor(Math.random() * 400) + 50
    const cloudinaryId = `demo/${item.id}`   // placeholder public_id
    await client.query(`
      INSERT INTO media_items (
        id, title, category, "cloudinaryId", "cloudinaryUrl", "thumbnailUrl", "mediaType",
        "isPremium", "isTeaser", "isDraft", width, height, tags,
        "sortOrder", "viewCount", "publishedAt", "createdAt", "updatedAt"
      ) VALUES ($1,$2,$3,$4,$5,$6,'image',$7,$8,false,$9,$10,$11,$12,$13,$14,$15,$16)
      ON CONFLICT (id) DO NOTHING
    `, [item.id, item.title, item.category, cloudinaryId, item.url, item.thumb, item.isPremium, item.isTeaser, item.w, item.h, '{}', item.sort, views, now, now, now])
    process.stdout.write('.')
  }

  await client.end()
  console.log(`\n✅ Seeded ${DEMO_ITEMS.length} demo gallery items`)
}

main().catch(e => { console.error('❌', e.message); process.exit(1) })
