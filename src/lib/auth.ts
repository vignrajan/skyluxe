// src/lib/auth.ts
// NextAuth v5 (Auth.js beta) — Credentials provider + Prisma session adapter
// Single-admin: no signup, only DB seeded account can sign in

import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import { PrismaAdapter } from '@auth/prisma-adapter'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import { z } from 'zod'

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma) as any,
  session: { strategy: 'jwt' }, // JWT strategy — no DB session table needed
  pages: {
    signIn: '/login',
    error: '/login',
  },
  providers: [
    Credentials({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const parsed = LoginSchema.safeParse(credentials)
        if (!parsed.success) return null

        const { email, password } = parsed.data

        // Find admin — must exist in DB (seeded separately)
        const admin = await prisma.adminUser.findUnique({
          where: { email: email.toLowerCase() },
        })
        if (!admin) return null

        const isValid = await bcrypt.compare(password, admin.hashedPassword)
        if (!isValid) return null

        return {
          id: admin.id,
          email: admin.email,
          name: admin.displayName,
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.email = user.email
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string
        session.user.email = token.email as string
      }
      return session
    },
  },
})
