import { auth } from '@/backend/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/backend/db'
import { StudentSidebar } from '@/frontend/components/layout/student-sidebar'

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session) redirect('/login')

  const unreadCount = await prisma.notification.count({
    where: { userId: BigInt(session.user.id), isRead: false },
  })

  return (
    <div className="flex h-screen overflow-hidden bg-cyber-bg">
      <StudentSidebar userName={session.user.name} unreadNotifications={unreadCount} />
      <main className="flex-1 overflow-y-auto p-6">
        {children}
      </main>
    </div>
  )
}
