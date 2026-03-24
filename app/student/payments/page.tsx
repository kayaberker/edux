import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { Card } from '@/frontend/components/ui/card'
import { Table, Th, Td } from '@/frontend/components/ui/table'
import { Badge } from '@/frontend/components/ui/badge'
import Link from 'next/link'

export default async function StudentPaymentsPage() {
  const session = await auth()
  if (!session) return null

  const userId = BigInt(session.user.id)

  const paymentRequests = await prisma.paymentRequest.findMany({
    where: {
      application: {
        OR: [{ userId }, { applicantEmail: session.user.email }],
      },
    },
    include: {
      application: {
        select: { applicantName: true, course: { select: { title: true } } },
      },
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// ÖDEMELERİM</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Ödemelerim</h1>
      </div>

      <Card>
        {paymentRequests.length === 0 ? (
          <p className="font-mono text-xs text-cyber-muted text-center py-6">Ödeme talebi bulunmuyor.</p>
        ) : (
          <Table>
            <thead>
              <tr>
                <Th>Referans</Th>
                <Th>Kurs</Th>
                <Th>Tutar</Th>
                <Th>Kanal</Th>
                <Th>Durum</Th>
                <Th>Vade</Th>
              </tr>
            </thead>
            <tbody>
              {paymentRequests.map((pr) => (
                <tr key={pr.id.toString()}>
                  <Td className="font-mono text-xs text-cyber-green">{pr.referenceCode}</Td>
                  <Td className="font-mono text-xs text-cyber-muted">{pr.application.course.title}</Td>
                  <Td className="font-mono text-xs text-cyber-text">{Number(pr.amount).toLocaleString('tr-TR')} ₺</Td>
                  <Td><Badge status={pr.paymentChannel} /></Td>
                  <Td><Badge status={pr.status} /></Td>
                  <Td className="font-mono text-[10px] text-cyber-muted">
                    {pr.dueDate ? new Date(pr.dueDate).toLocaleDateString('tr-TR') : '—'}
                  </Td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>

      {paymentRequests.some(pr => pr.status === 'SENT') && (
        <Link href="/student/upload-proof"
              className="font-mono text-[10px] text-cyber-blue hover:text-cyber-green uppercase tracking-widest transition-colors">
          Dekont Yükle →
        </Link>
      )}
    </div>
  )
}
