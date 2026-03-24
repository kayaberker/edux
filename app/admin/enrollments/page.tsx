import { prisma } from '@/backend/db'
import { serialize } from '@/backend/lib/bigint'
import { Card } from '@/frontend/components/ui/card'
import { Table, Th, Td } from '@/frontend/components/ui/table'
import { Badge } from '@/frontend/components/ui/badge'
import { EnrollmentActions } from './enrollment-actions'

export default async function AdminEnrollmentsPage() {
  const enrollments = await prisma.courseEnrollment.findMany({
    orderBy: { enrolledAt: 'desc' },
    include: {
      user: { select: { name: true, email: true } },
      course: { select: { title: true } },
    },
  })

  const data = serialize(enrollments)

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">
          // KAYIT YÖNETİMİ
        </div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Kayıtlar</h1>
      </div>

      <Card>
        <Table>
          <thead>
            <tr>
              <Th>Öğrenci</Th>
              <Th>E-posta</Th>
              <Th>Kurs</Th>
              <Th>Kayıt Tarihi</Th>
              <Th>Tamamlanma %</Th>
              <Th>Erişim</Th>
              <Th>İşlem</Th>
            </tr>
          </thead>
          <tbody>
            {data.map((enrollment) => (
              <tr key={enrollment.id}>
                <Td className="font-mono text-xs text-cyber-text">{enrollment.user.name}</Td>
                <Td className="font-mono text-xs text-cyber-muted">{enrollment.user.email}</Td>
                <Td className="font-mono text-xs text-cyber-text">{enrollment.course.title}</Td>
                <Td className="font-mono text-xs text-cyber-muted">
                  {new Date(enrollment.enrolledAt).toLocaleDateString('tr-TR')}
                </Td>
                <Td className="font-mono text-xs text-cyber-green font-bold">
                  {enrollment.completionPercent}%
                </Td>
                <Td>
                  <Badge status={enrollment.accessStatus} />
                </Td>
                <Td>
                  <EnrollmentActions
                    id={enrollment.id.toString()}
                    accessStatus={enrollment.accessStatus}
                  />
                </Td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-8 font-mono text-xs text-cyber-muted">
                  Kayıt bulunamadı
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </Card>
    </div>
  )
}
