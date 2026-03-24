import { auth } from '@/backend/auth'
import { redirect } from 'next/navigation'
import { AdminSidebar } from '@/frontend/components/layout/admin-sidebar'
import { AdminTopbar } from '@/frontend/components/layout/admin-topbar'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') redirect('/')

  return (
    <div className="flex h-screen overflow-hidden bg-cyber-bg">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <AdminTopbar />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
