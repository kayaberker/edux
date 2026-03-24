import { prisma } from '@/backend/db'
import { Card } from '@/frontend/components/ui/card'
import { Table, Th, Td } from '@/frontend/components/ui/table'
import { Badge } from '@/frontend/components/ui/badge'
import { ProofActions } from './proof-actions'

export default async function AdminPaymentProofsPage() {
  const proofs = await prisma.paymentProof.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      paymentRequest: {
        include: {
          application: { select: { applicantName: true, applicantEmail: true } },
        },
      },
    },
  })

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// DEKONT YÖNETİMİ</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Ödeme Dekontları</h1>
      </div>
      <Card>
        <Table>
          <thead><tr>
            <Th>Başvuran</Th><Th>Referans</Th><Th>Yüklenme</Th><Th>Durum</Th><Th>İndir</Th><Th>İşlem</Th>
          </tr></thead>
          <tbody>
            {proofs.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-8 font-mono text-xs text-cyber-muted">
                  Henüz dekont yok.
                </td>
              </tr>
            ) : proofs.map((proof) => (
              <tr key={proof.id.toString()}>
                <Td>
                  <div className="font-mono text-xs text-cyber-text">{proof.paymentRequest.application.applicantName}</div>
                  <div className="font-mono text-[10px] text-cyber-muted">{proof.paymentRequest.application.applicantEmail}</div>
                </Td>
                <Td className="font-mono text-xs text-cyber-green">{proof.paymentRequest.referenceCode}</Td>
                <Td className="font-mono text-xs text-cyber-muted">{new Date(proof.createdAt).toLocaleDateString('tr-TR')}</Td>
                <Td><Badge status={proof.status} /></Td>
                <Td>
                  <a href={`/api/admin/download-proof?id=${proof.id}`} target="_blank"
                     className="font-mono text-[10px] text-cyber-blue hover:text-cyber-green transition-colors uppercase tracking-widest">
                    İndir
                  </a>
                </Td>
                <Td><ProofActions id={proof.id.toString()} currentStatus={proof.status} /></Td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  )
}
