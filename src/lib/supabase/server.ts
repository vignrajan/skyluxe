// src/lib/supabase/server.ts
// DEPRECATED — Supabase has been replaced with NextAuth + Neon + Cloudinary
// This file is kept as a placeholder to avoid import errors from old references
// All auth is now handled via src/lib/auth.ts (NextAuth v5)

export async function createServerSupabaseClient() {
  throw new Error(
    'Supabase has been removed. Use NextAuth for authentication.\n' +
    'See src/lib/auth.ts for the current auth implementation.'
  )
}
