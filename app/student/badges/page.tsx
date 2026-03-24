import { prisma } from '@/backend/db'
import { auth } from '@/backend/auth'
import { Card } from '@/frontend/components/ui/card'

export default async function StudentBadgesPage() {
  const session = await auth()
  const user = await prisma.user.findUnique({
    where: { id: BigInt(session!.user.id) },
    select: {
      xp: true,
      badges: {
        include: { badge: true },
        orderBy: { earnedAt: 'asc' },
      },
    },
  })

  const allBadges = await prisma.badge.findMany({ orderBy: { xpRequired: 'asc' } })
  const earnedIds = new Set(user?.badges.map(ub => ub.badgeId.toString()) ?? [])

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// BAŞARILAR</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Rozetler &amp; XP</h1>
      </div>

      {/* XP Bar */}
      <Card>
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-xs text-cyber-muted uppercase tracking-widest">Toplam XP</span>
          <span className="font-mono text-2xl font-bold text-cyber-green">{user?.xp ?? 0}</span>
        </div>
        <div className="h-2 bg-cyber-border rounded-full overflow-hidden">
          <div
            className="h-full bg-cyber-green transition-all"
            style={{ width: `${Math.min(((user?.xp ?? 0) / 1000) * 100, 100)}%` }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="font-mono text-[10px] text-cyber-muted">0</span>
          <span className="font-mono text-[10px] text-cyber-muted">1000 XP (Elite)</span>
        </div>
      </Card>

      {/* Badges grid */}
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-3">
          Rozetler ({earnedIds.size}/{allBadges.length})
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {allBadges.map(badge => {
            const earned = earnedIds.has(badge.id.toString())
            return (
              <div
                key={badge.id.toString()}
                className={`cyber-card p-4 text-center flex flex-col items-center gap-2 ${earned ? 'border-cyber-green/40' : 'opacity-40'}`}
              >
                <span className="text-3xl">{badge.icon}</span>
                <div className="font-mono text-xs font-bold text-cyber-text">{badge.name}</div>
                <div className="font-mono text-[10px] text-cyber-muted">{badge.description}</div>
                {earned && (
                  <span className="font-mono text-[10px] text-cyber-green">✓ Kazanıldı</span>
                )}
                {!earned && (
                  <span className="font-mono text-[10px] text-cyber-muted">{badge.xpRequired} XP gerekli</span>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
