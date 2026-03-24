import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { Card } from '@/frontend/components/ui/card'
import { Table, Th, Td } from '@/frontend/components/ui/table'

export default async function StudentCertificatesPage() {
  const session = await auth()
  if (!session) return null

  const certificates = await prisma.certificate.findMany({
    where: { userId: BigInt(session.user.id) },
    include: { course: { select: { title: true, category: true } } },
    orderBy: { issuedAt: 'desc' },
  })

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// SERTİFİKALARIM</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Sertifikalarım</h1>
      </div>

      <Card>
        {certificates.length === 0 ? (
          <div className="text-center py-8">
            <p className="font-mono text-xs text-cyber-muted">Henüz sertifikanız yok.</p>
            <p className="font-mono text-[10px] text-cyber-muted/50 mt-2">
              Bir kursu tamamladığınızda sertifikanız burada görünecek.
            </p>
          </div>
        ) : (
          <Table>
            <thead>
              <tr>
                <Th>Kurs</Th>
                <Th>Doğrulama Kodu</Th>
                <Th>Verilme Tarihi</Th>
                <Th>İndir</Th>
              </tr>
            </thead>
            <tbody>
              {certificates.map((cert) => (
                <tr key={cert.id.toString()}>
                  <Td>
                    <div className="font-mono text-xs text-cyber-text">{cert.course.title}</div>
                    <div className="font-mono text-[10px] text-cyber-muted">{cert.course.category}</div>
                  </Td>
                  <Td>
                    <span className="font-mono text-xs text-cyber-green bg-cyber-green/5 border border-cyber-green/20 px-2 py-0.5 rounded-cyber">
                      {cert.verificationCode}
                    </span>
                  </Td>
                  <Td className="font-mono text-[10px] text-cyber-muted">
                    {new Date(cert.issuedAt).toLocaleDateString('tr-TR')}
                  </Td>
                  <Td>
                    <a
                      href={`/api/student/certificates/${cert.id.toString()}/pdf`}
                      className="font-mono text-[10px] text-cyber-green hover:text-cyber-bg hover:bg-cyber-green border border-cyber-green px-2 py-1 transition-colors"
                    >
                      PDF İndir
                    </a>
                  </Td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>
    </div>
  )
}
