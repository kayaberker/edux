import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { UploadProofForm } from './upload-proof-form'

export default async function UploadProofPage() {
  const session = await auth()
  if (!session) return null

  const userId = BigInt(session.user.id)

  const paymentRequests = await prisma.paymentRequest.findMany({
    where: {
      status: { in: ['SENT', 'PENDING'] },
      application: {
        OR: [{ userId }, { applicantEmail: session.user.email }],
      },
    },
    include: { application: { select: { applicantName: true } } },
    orderBy: { createdAt: 'desc' },
  })

  const prData = paymentRequests.map((pr) => ({
    id: pr.id.toString(),
    referenceCode: pr.referenceCode,
    amount: pr.amount.toString(),
    currency: pr.currency,
  }))

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// DEKONT YÜKLEMESİ</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Ödeme Dekontu Yükle</h1>
        <p className="font-mono text-xs text-cyber-muted mt-1">Banka transferi dekontu veya ekran görüntüsünü yükleyin.</p>
      </div>
      <div className="max-w-lg">
        <UploadProofForm paymentRequests={prData} />
      </div>
    </div>
  )
}
