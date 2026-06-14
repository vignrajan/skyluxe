// src/app/admin/layout.tsx
// Admin shell — server-side auth guard + sidebar + header

import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { AdminSidebar } from '@/components/admin/AdminSidebar'
import { AdminHeader } from '@/components/admin/AdminHeader'

export const metadata = {
  title: 'Admin | Skyluxe',
  robots: { index: false, follow: false },
}

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session?.user) redirect('/login')

  return (
    <div className="flex h-screen overflow-hidden bg-[#02000a]">
      {/* Subtle background mesh */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-30"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 20% 20%, rgba(155,48,255,0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 80%, rgba(255,45,120,0.05) 0%, transparent 50%)
          `,
        }}
      />

      {/* Sidebar */}
      <AdminSidebar userEmail={session.user.email ?? ''} userName={session.user.name ?? 'Admin'} />

      {/* Main content area */}
      <div className="relative z-10 flex flex-1 flex-col overflow-hidden">
        <AdminHeader userName={session.user.name ?? 'Admin'} userEmail={session.user.email ?? ''} />
        <main className="flex-1 overflow-y-auto p-5 md:p-7 pb-24 md:pb-7">
          {children}
        </main>
      </div>
    </div>
  )
}
