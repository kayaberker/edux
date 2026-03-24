import { prisma } from '@/backend/db'
import { serialize } from '@/backend/lib/bigint'
import LiveSessionForm from './live-session-form'
import LiveSessionActions from './live-session-actions'

export default async function AdminLiveSessionsPage() {
  const sessions = await prisma.liveSession.findMany({
    include: { course: { select: { id: true, title: true } } },
    orderBy: { scheduledAt: 'asc' },
  })
  const courses = await prisma.course.findMany({
    where: { isPublished: true },
    select: { id: true, title: true },
    orderBy: { title: 'asc' },
  })

  const serialized = JSON.parse(JSON.stringify(serialize(sessions)))
  const serializedCourses = JSON.parse(JSON.stringify(serialize(courses)))

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// YÖNETİM</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Canlı Oturumlar</h1>
      </div>

      <LiveSessionForm courses={serializedCourses} />

      <div>
        <div className="cyber-section-title">Tüm Oturumlar ({sessions.length})</div>
        <div className="cyber-card p-0 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-cyber-border">
                <th className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest text-left px-4 py-3">Başlık</th>
                <th className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest text-left px-4 py-3">Tarih</th>
                <th className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest text-left px-4 py-3">Host</th>
                <th className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest text-center px-4 py-3">Süre</th>
                <th className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest text-center px-4 py-3">Yayın</th>
                <th className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest text-right px-4 py-3">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cyber-border/40">
              {sessions.length === 0 && (
                <tr><td colSpan={6} className="text-center py-8 font-mono text-xs text-cyber-muted">Oturum yok.</td></tr>
              )}
              {serialized.map((s: any) => (
                <tr key={s.id} className="hover:bg-cyber-bg-2/50 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-cyber-text max-w-xs truncate">{s.title}</td>
                  <td className="px-4 py-3 font-mono text-xs text-cyber-muted whitespace-nowrap">
                    {new Date(s.scheduledAt).toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' })}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-cyber-muted">{s.hostName}</td>
                  <td className="px-4 py-3 font-mono text-xs text-cyber-muted text-center">{s.durationMin} dk</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`font-mono text-[10px] ${s.isPublished ? 'text-cyber-green' : 'text-cyber-muted'}`}>
                      {s.isPublished ? '● Yayında' : '○ Taslak'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <LiveSessionActions sessionId={s.id} isPublished={s.isPublished} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
