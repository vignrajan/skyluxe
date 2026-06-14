#!/usr/bin/env node
// scripts/keep-alive.mjs
// Pings the Neon DB every 4 minutes during local development
// Run alongside your dev server: node scripts/keep-alive.mjs

const PING_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'
const INTERVAL_MS = 4 * 60 * 1000 // 4 minutes

async function ping() {
  try {
    const res = await fetch(`${PING_URL}/api/ping`)
    const data = await res.json()
    console.log(`[keep-alive] ${new Date().toLocaleTimeString()} — DB ${data.ok ? '✅ awake' : '❌ unreachable'}`)
  } catch (e) {
    console.log(`[keep-alive] ${new Date().toLocaleTimeString()} — ⚠️  fetch failed (is the dev server running?)`)
  }
}

console.log(`[keep-alive] Starting — pinging ${PING_URL}/api/ping every 4 min`)
ping() // ping immediately on start
setInterval(ping, INTERVAL_MS)
