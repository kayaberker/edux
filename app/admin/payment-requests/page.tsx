import { prisma } from '@/backend/db'
import { serialize } from '@/backend/lib/bigint'
import { Card } from '@/frontend/components/ui/card'
import { Table, Th, Td } from '@/frontend/components/ui/table'
import { Badge } from '@/frontend/components/ui/badge'
import { PaymentRequestForm } from './payment-request-form'

export default async function AdminPaymentRequestsPage() {
  const [paymentRequests, approvedApplications] = await Promise.all([
    prisma.paymentRequest.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        application: {
          select: {
            applicantName: true,
            applicantEmail: true,
            course: { select: { title: true } },
          },
        },
      },
    }),
    prisma.application.findMany({
      where: {
        status: 'APPROVED',
        paymentRequests: { none: {} },
      },
      include: {
        course: { select: { title: true } },
      },
    }),
  ])

  const requests = serialize(paymentRequests)

  const applicationOptions = approvedApplications.map((app) => ({
    id: app.id.toString(),
    applicantName: app.applicantName,
    courseTitle: app.course.title,
  }))

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">
          // ÖDEME TALEPLERİ
        </div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Ödeme Talepleri</h1>
      </div>

      {/* Create form */}
      <div>
        <div className="cyber-section-title">Yeni Ödeme Talebi</div>
        <Card>
          {applicationOptions.length === 0 ? (
            <p className="font-mono text-xs text-cyber-muted text-center py-4">
              Ödeme talebi bekleyen onaylı başvuru yok.
            </p>
          ) : (
            <PaymentRequestForm applications={applicationOptions} />
          )}
        </Card>
      </div>

      {/* Table */}
      <div>
        <div className="cyber-section-title">Gönderilen Talepler</div>
        <Card>
          <Table>
            <thead>
              <tr>
                <Th>Başvuru Sahibi</Th>
                <Th>Kurs</Th>
                <Th>Tutar</Th>
                <Th>Kanal</Th>
                <Th>Referans Kodu</Th>
                <Th>Durum</Th>
                <Th>Vade</Th>
                <Th>İşlem Tarihi</Th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req.id}>
                  <Td>
                    <div className="font-mono text-xs text-cyber-text">
                      {req.application.applicantName}
                    </div>
                    <div className="font-mono text-[10px] text-cyber-muted">
                      {req.application.applicantEmail}
                    </div>
                  </Td>
                  <Td className="font-mono text-xs text-cyber-text">
                    {req.application.course.title}
                  </Td>
                  <Td className="font-mono text-xs text-cyber-green font-bold">
                    {Number(req.amount).toLocaleString('tr-TR')} TRY
                  </Td>
                  <Td>
                    <Badge status={req.paymentChannel} />
                  </Td>
                  <Td className="font-mono text-xs text-cyber-muted">{req.referenceCode}</Td>
                  <Td>
                    <Badge status={req.status} />
                  </Td>
                  <Td className="font-mono text-xs text-cyber-muted">
                    {req.dueDate
                      ? new Date(req.dueDate).toLocaleDateString('tr-TR')
                      : '—'}
                  </Td>
                  <Td className="font-mono text-xs text-cyber-muted">
                    {req.sentAt
                      ? new Date(req.sentAt).toLocaleDateString('tr-TR')
                      : '—'}
                  </Td>
                </tr>
              ))}
              {requests.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-8 font-mono text-xs text-cyber-muted">
                    Ödeme talebi bulunamadı
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </Card>
      </div>
    </div>
  )
}
