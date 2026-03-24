import { prisma } from '@/backend/db'
import { Card } from '@/frontend/components/ui/card'
import { Table, Th, Td } from '@/frontend/components/ui/table'
import { Badge } from '@/frontend/components/ui/badge'
import { ApplicationActions } from './application-actions'

export default async function AdminApplicationsPage() {
  const applications = await prisma.application.findMany({
    orderBy: { createdAt: 'desc' },
    include: { course: { select: { title: true } } },
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// BAŞVURU YÖNETİMİ</div>
          <h1 className="text-xl font-mono font-bold text-cyber-text">Başvurular</h1>
        </div>
        <a href="/api/admin/export?type=applications"
           className="font-mono text-[10px] text-cyber-green border border-cyber-green/40 px-3 py-1.5 hover:bg-cyber-green/10 transition-colors uppercase tracking-widest">
          ↓ CSV İndir
        </a>
      </div>
      <Card>
        <Table>
          <thead><tr>
            <Th>Ad Soyad</Th><Th>E-posta</Th><Th>Kurs</Th><Th>Tarih</Th><Th>Durum</Th><Th>İşlem</Th>
          </tr></thead>
          <tbody>
            {applications.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-8 font-mono text-xs text-cyber-muted">
                  Henüz başvuru yok.
                </td>
              </tr>
            ) : applications.map((app) => (
              <tr key={app.id.toString()}>
                <Td className="font-mono text-xs text-cyber-text">{app.applicantName}</Td>
                <Td className="font-mono text-xs text-cyber-muted">{app.applicantEmail}</Td>
                <Td className="font-mono text-xs text-cyber-muted">{app.course.title}</Td>
                <Td className="font-mono text-xs text-cyber-muted">{new Date(app.createdAt).toLocaleDateString('tr-TR')}</Td>
                <Td><Badge status={app.status} /></Td>
                <Td><ApplicationActions id={app.id.toString()} currentStatus={app.status} notes={app.notes || ''} /></Td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  )
}
