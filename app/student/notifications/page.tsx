import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { serialize } from '@/backend/lib/bigint'
import { NotificationList } from './notification-list'

export default async function StudentNotificationsPage() {
  const session = await auth()
  if (!session) return null

  const notifications = await prisma.notification.findMany({
    where: { userId: BigInt(session.user.id) },
    orderBy: { createdAt: 'desc' },
    take: 50,
  })

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// BİLDİRİMLER</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Bildirimler</h1>
      </div>
      <NotificationList notifications={serialize(notifications) as unknown as Parameters<typeof NotificationList>[0]['notifications']} />
    </div>
  )
}
