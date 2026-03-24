import { prisma } from '@/backend/db'
import { StatCard } from '@/frontend/components/ui/stat-card'
import { Card } from '@/frontend/components/ui/card'
import { Table, Th, Td } from '@/frontend/components/ui/table'
import { Badge } from '@/frontend/components/ui/badge'

export default async function AdminReportsPage() {
  const [appStats, payStats, enrollStats, courseStats] = await Promise.all([
    prisma.application.groupBy({ by: ['status'], _count: true }),
    prisma.paymentRequest.groupBy({ by: ['status'], _count: true }),
    prisma.courseEnrollment.groupBy({ by: ['accessStatus'], _count: true }),
    prisma.course.findMany({
      select: {
        title: true,
        _count: { select: { enrollments: true } },
      },
      orderBy: { enrollments: { _count: 'desc' } },
      take: 5,
    }),
  ])

  const aMap = Object.fromEntries(appStats.map(s => [s.status, s._count]))
  const pMap = Object.fromEntries(payStats.map(s => [s.status, s._count]))
  const eMap = Object.fromEntries(enrollStats.map(s => [s.accessStatus, s._count]))

  const totalApps = Object.values(aMap).reduce((a, b) => a + b, 0)
  const approvedApps = aMap['APPROVED'] ?? 0
  const confirmedPayments = pMap['CONFIRMED'] ?? 0
  const activeEnrollments = eMap['ACTIVE'] ?? 0

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// RAPORLAR</div>
          <h1 className="text-xl font-mono font-bold text-cyber-text">Raporlar</h1>
        </div>
        <div className="flex gap-2">
          <a href="/api/admin/export?type=applications"
             className="font-mono text-[10px] text-cyber-green border border-cyber-green/40 px-3 py-1.5 hover:bg-cyber-green/10 transition-colors uppercase tracking-widest">
            ↓ Başvurular CSV
          </a>
          <a href="/api/admin/export?type=payments"
             className="font-mono text-[10px] text-cyber-blue border border-cyber-blue/40 px-3 py-1.5 hover:bg-cyber-blue/10 transition-colors uppercase tracking-widest">
            ↓ Ödemeler CSV
          </a>
          <a href="/api/admin/export?type=users"
             className="font-mono text-[10px] text-cyber-muted border border-cyber-border px-3 py-1.5 hover:bg-cyber-card transition-colors uppercase tracking-widest">
            ↓ Kullanıcılar CSV
          </a>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Toplam Başvuru"    value={totalApps}         color="blue"   />
        <StatCard label="Onaylanan"         value={approvedApps}      color="green"  />
        <StatCard label="Ödeme Onaylanan"   value={confirmedPayments} color="yellow" />
        <StatCard label="Aktif Kayıt"       value={activeEnrollments} color="pink"   />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Başvuru dağılımı */}
        <div>
          <div className="cyber-section-title">Başvuru Durumları</div>
          <Card>
            <Table>
              <thead><tr><Th>Durum</Th><Th>Sayı</Th></tr></thead>
              <tbody>
                {appStats.map(s => (
                  <tr key={s.status}>
                    <Td><Badge status={s.status} /></Td>
                    <Td className="font-mono text-xs text-cyber-text">{s._count}</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </div>

        {/* En çok kayıt alan kurslar */}
        <div>
          <div className="cyber-section-title">En Popüler Kurslar</div>
          <Card>
            <Table>
              <thead><tr><Th>Kurs</Th><Th>Kayıt</Th></tr></thead>
              <tbody>
                {courseStats.map((c, i) => (
                  <tr key={i}>
                    <Td className="font-mono text-xs text-cyber-text">{c.title}</Td>
                    <Td className="font-mono text-xs text-cyber-green">{c._count.enrollments}</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </div>

        {/* Kayıt dağılımı */}
        <div>
          <div className="cyber-section-title">Kayıt Durumları</div>
          <Card>
            <Table>
              <thead><tr><Th>Durum</Th><Th>Sayı</Th></tr></thead>
              <tbody>
                {enrollStats.map(s => (
                  <tr key={s.accessStatus}>
                    <Td><Badge status={s.accessStatus} /></Td>
                    <Td className="font-mono text-xs text-cyber-text">{s._count}</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </div>

        {/* Ödeme dağılımı */}
        <div>
          <div className="cyber-section-title">Ödeme Talep Durumları</div>
          <Card>
            <Table>
              <thead><tr><Th>Durum</Th><Th>Sayı</Th></tr></thead>
              <tbody>
                {payStats.map(s => (
                  <tr key={s.status}>
                    <Td><Badge status={s.status} /></Td>
                    <Td className="font-mono text-xs text-cyber-text">{s._count}</Td>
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
