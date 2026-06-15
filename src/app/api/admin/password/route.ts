// src/app/api/admin/password/route.ts — Secure password change

export const dynamic = 'force-dynamic'
import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function PATCH(req: NextRequest) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { currentPassword, newPassword } = await req.json()

  if (!currentPassword || !newPassword) {
    return NextResponse.json({ error: 'Both passwords required' }, { status: 400 })
  }
  if (newPassword.length < 8) {
    return NextResponse.json({ error: 'New password must be ≥ 8 characters' }, { status: 400 })
  }

  const admin = await prisma.adminUser.findUnique({
    where: { email: session.user.email! },
  })
  if (!admin) return NextResponse.json({ error: 'Admin not found' }, { status: 404 })

  const valid = await bcrypt.compare(currentPassword, admin.hashedPassword)
  if (!valid) return NextResponse.json({ error: 'Current password is incorrect' }, { status: 400 })

  const hashed = await bcrypt.hash(newPassword, 12)
  await prisma.adminUser.update({ where: { id: admin.id }, data: { hashedPassword: hashed } })

  return NextResponse.json({ success: true })
}
