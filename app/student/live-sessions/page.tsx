import { prisma } from '@/backend/db'
import { serialize } from '@/backend/lib/bigint'

export default async function StudentLiveSessionsPage() {
  const now = new Date()
  const upcoming = await prisma.liveSession.findMany({
    where: { isPublished: true, scheduledAt: { gte: new Date(now.getTime() - 1000 * 60 * 60 * 2) } },
    include: { course: { select: { id: true, title: true } } },
    orderBy: { scheduledAt: 'asc' },
    take: 30,
  })

  const past = await prisma.liveSession.findMany({
    where: { isPublished: true, scheduledAt: { lt: new Date(now.getTime() - 1000 * 60 * 60 * 2) } },
    include: { course: { select: { id: true, title: true } } },
    orderBy: { scheduledAt: 'desc' },
    take: 10,
  })

  const serializedUpcoming = JSON.parse(JSON.stringify(serialize(upcoming)))
  const serializedPast = JSON.parse(JSON.stringify(serialize(past)))

  function SessionCard({ s, isPast }: { s: any; isPast?: boolean }) {
    const date = new Date(s.scheduledAt)
    const isLive = !isPast && date <= now && new Date(date.getTime() + s.durationMin * 60000) >= now
    return (
      <div className={`cyber-card space-y-2 ${isLive ? 'border-cyber-green/60' : ''}`}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              {isLive && (
                <span className="font-mono text-[10px] text-cyber-green border border-cyber-green/30 px-1.5 py-0.5 rounded animate-pulse">
                  CANLI
                </span>
              )}
              {s.course && (
                <span className="font-mono text-[10px] text-cyber-blue border border-cyber-blue/30 px-1.5 py-0.5 rounded">
                  {s.course.title}
                </span>
              )}
            </div>
            <div className="font-mono text-sm font-bold text-cyber-text">{s.title}</div>
            <div className="font-mono text-[10px] text-cyber-muted mt-1">
              Host: {s.hostName} · {s.durationMin} dk
            </div>
            {s.description && (
              <div className="font-mono text-xs text-cyber-muted mt-1 line-clamp-2">{s.description}</div>
            )}
          </div>
          <div className="text-right shrink-0">
            <div className="font-mono text-xs text-cyber-green font-bold">
              {date.toLocaleDateString('tr-TR', { day: '2-digit', month: 'short' })}
            </div>
            <div className="font-mono text-[10px] text-cyber-muted">
              {date.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        </div>
        {(isLive || !isPast) && (
          <a
            href={s.meetingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-block font-mono text-xs px-4 py-1.5 border rounded transition-colors ${
              isLive
                ? 'text-cyber-bg bg-cyber-green border-cyber-green hover:bg-cyber-green/80'
                : 'text-cyber-green border-cyber-green/40 hover:bg-cyber-green/10'
            }`}
          >
            {isLive ? '→ Katıl' : '→ Bağlantıyı Kopyala'}
          </a>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// TAKVİM</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Canlı Oturumlar</h1>
      </div>

      <div>
        <div className="cyber-section-title">Yaklaşan Oturumlar</div>
        {serializedUpcoming.length === 0 ? (
          <div className="cyber-card text-center py-10 font-mono text-xs text-cyber-muted">
            Yaklaşan canlı oturum yok.
          </div>
        ) : (
          <div className="space-y-3">
            {serializedUpcoming.map((s: any) => <SessionCard key={s.id} s={s} />)}
          </div>
        )}
      </div>

      {serializedPast.length > 0 && (
        <div>
          <div className="cyber-section-title">Geçmiş Oturumlar</div>
          <div className="space-y-3 opacity-60">
            {serializedPast.map((s: any) => <SessionCard key={s.id} s={s} isPast />)}
          </div>
        </div>
      )}
    </div>
  )
}
