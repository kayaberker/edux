import { prisma } from '@/backend/db'
import { Card } from '@/frontend/components/ui/card'
import { Table, Th, Td } from '@/frontend/components/ui/table'
import { Badge } from '@/frontend/components/ui/badge'
import { AnnouncementForm } from './announcement-form'

export default async function AdminAnnouncementsPage() {
  const [announcements, courses] = await Promise.all([
    prisma.announcement.findMany({
      orderBy: { createdAt: 'desc' },
      include: { course: { select: { title: true } } },
    }),
    prisma.course.findMany({ select: { id: true, title: true }, orderBy: { title: 'asc' } }),
  ])

  const coursesData = courses.map(c => ({ id: c.id.toString(), title: c.title }))

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// DUYURU YÖNETİMİ</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Duyurular</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div>
          <div className="cyber-section-title">Yeni Duyuru</div>
          <AnnouncementForm courses={coursesData} />
        </div>
        <div className="lg:col-span-2">
          <div className="cyber-section-title">Tüm Duyurular ({announcements.length})</div>
          <Card>
            <Table>
              <thead>
                <tr>
                  <Th>Başlık</Th>
                  <Th>Hedef</Th>
                  <Th>Kurs</Th>
                  <Th>Gönderim</Th>
                </tr>
              </thead>
              <tbody>
                {announcements.length === 0 ? (
                  <tr><Td colSpan={4} className="text-center font-mono text-xs text-cyber-muted py-6">Duyuru yok</Td></tr>
                ) : announcements.map(a => (
                  <tr key={a.id.toString()}>
                    <Td className="font-mono text-xs text-cyber-text">{a.title}</Td>
                    <Td><Badge status={a.targetRole} label={a.targetRole} /></Td>
                    <Td className="font-mono text-xs text-cyber-muted">{a.course?.title ?? '—'}</Td>
                    <Td className="font-mono text-xs text-cyber-muted">
                      {a.sentAt ? new Date(a.sentAt).toLocaleDateString('tr-TR') : '—'}
                    </Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </div>
      </div>
    </div>
  )
}
