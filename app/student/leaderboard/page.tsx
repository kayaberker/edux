import { prisma } from '@/backend/db'
import { auth } from '@/backend/auth'
import { Card } from '@/frontend/components/ui/card'

export default async function LeaderboardPage() {
  const session = await auth()

  const topUsers = await prisma.user.findMany({
    where: { role: 'STUDENT', xp: { gt: 0 } },
    orderBy: { xp: 'desc' },
    take: 20,
    select: {
      id: true,
      name: true,
      xp: true,
      _count: { select: { enrollments: true, certificates: true } },
      badges: { include: { badge: { select: { icon: true } } }, orderBy: { earnedAt: 'desc' }, take: 3 },
    },
  })

  const currentUserId = session!.user.id

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// LİDERLİK TABLOSU</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Liderlik Tablosu</h1>
      </div>

      <Card className="p-0">
        <div className="divide-y divide-cyber-border/40">
          {topUsers.length === 0 && (
            <p className="font-mono text-xs text-cyber-muted text-center py-8">Henüz XP yok.</p>
          )}
          {topUsers.map((user, idx) => {
            const isMe = user.id.toString() === currentUserId
            const rank = idx + 1
            const rankColor = rank === 1 ? 'text-yellow-400' : rank === 2 ? 'text-gray-300' : rank === 3 ? 'text-amber-600' : 'text-cyber-muted'
            return (
              <div
                key={user.id.toString()}
                className={`flex items-center gap-4 px-4 py-3 ${isMe ? 'bg-cyber-green/5 border-l-2 border-cyber-green' : ''}`}
              >
                <span className={`font-mono text-sm font-bold w-6 text-center ${rankColor}`}>
                  {rank <= 3 ? (['🥇', '🥈', '🥉'] as const)[rank - 1] : rank}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-xs font-medium text-cyber-text truncate">
                    {user.name}{isMe && <span className="ml-2 text-cyber-green text-[10px]">(Sen)</span>}
                  </div>
                  <div className="font-mono text-[10px] text-cyber-muted mt-0.5">
                    {user._count.enrollments} kurs · {user._count.certificates} sertifika
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm">
                  {user.badges.map(ub => ub.badge.icon).join(' ')}
                </div>
                <span className="font-mono text-sm font-bold text-cyber-green whitespace-nowrap">
                  {user.xp} XP
                </span>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
