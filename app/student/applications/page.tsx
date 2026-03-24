import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { Card } from '@/frontend/components/ui/card'
import { Table, Th, Td } from '@/frontend/components/ui/table'
import { Badge } from '@/frontend/components/ui/badge'
import Link from 'next/link'

export default async function StudentApplicationsPage() {
  const session = await auth()
  if (!session) return null

  const applications = await prisma.application.findMany({
    where: {
      OR: [
        { userId: BigInt(session.user.id) },
        { applicantEmail: session.user.email },
      ],
    },
    include: { course: { select: { title: true, category: true } } },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// BAŞVURULARIM</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Başvurularım</h1>
      </div>

      <Card>
        {applications.length === 0 ? (
          <div className="text-center py-8">
            <p className="font-mono text-xs text-cyber-muted mb-4">Henüz başvurunuz yok.</p>
            <Link href="/application/apply" className="cyber-btn text-[10px] px-4 py-2">
              BAŞVURU YAP
            </Link>
          </div>
        ) : (
          <Table>
            <thead>
              <tr>
                <Th>Kurs</Th>
                <Th>Kategori</Th>
                <Th>Durum</Th>
                <Th>Notlar</Th>
                <Th>Tarih</Th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app.id.toString()}>
                  <Td className="font-mono text-xs text-cyber-text">{app.course.title}</Td>
                  <Td><Badge status={app.course.category} /></Td>
                  <Td><Badge status={app.status} /></Td>
                  <Td className="font-mono text-[10px] text-cyber-muted max-w-xs truncate">{app.notes ?? '—'}</Td>
                  <Td className="font-mono text-[10px] text-cyber-muted">
                    {new Date(app.createdAt).toLocaleDateString('tr-TR')}
                  </Td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>

      <Link href="/application/apply"
            className="font-mono text-[10px] text-cyber-muted hover:text-cyber-green uppercase tracking-widest transition-colors">
        + Yeni Başvuru
      </Link>
    </div>
  )
}
