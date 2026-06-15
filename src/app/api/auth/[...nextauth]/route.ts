// src/app/api/auth/[...nextauth]/route.ts

export const dynamic = 'force-dynamic'


// NextAuth v5 catch-all route handler


import { handlers } from '@/lib/auth'

export const { GET, POST } = handlers
