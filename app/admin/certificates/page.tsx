import { prisma } from '@/backend/db'
import { Card } from '@/frontend/components/ui/card'
import { Table, Th, Td } from '@/frontend/components/ui/table'
import { CertificateActions } from './certificate-actions'

export default async function AdminCertificatesPage() {
  const [certificates, users, courses] = await Promise.all([
    prisma.certificate.findMany({
      orderBy: { issuedAt: 'desc' },
      include: {
        user:   { select: { name: true, email: true } },
        course: { select: { title: true } },
      },
    }),
    prisma.user.findMany({ select: { id: true, name: true, email: true }, orderBy: { name: 'asc' } }),
    prisma.course.findMany({ select: { id: true, title: true }, orderBy: { title: 'asc' } }),
  ])

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// SERTİFİKA YÖNETİMİ</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Sertifikalar</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div>
          <div className="cyber-section-title">Manuel Sertifika Ver</div>
          <CertificateActions
            users={users.map(u => ({ id: u.id.toString(), name: u.name, email: u.email }))}
            courses={courses.map(c => ({ id: c.id.toString(), title: c.title }))}
          />
        </div>
        <div className="lg:col-span-2">
          <div className="cyber-section-title">Verilen Sertifikalar ({certificates.length})</div>
          <Card>
            <Table>
              <thead>
                <tr>
                  <Th>Öğrenci</Th>
                  <Th>Kurs</Th>
                  <Th>Doğrulama Kodu</Th>
                  <Th>Verilme Tarihi</Th>
                </tr>
              </thead>
              <tbody>
                {certificates.length === 0 ? (
                  <tr><Td colSpan={4} className="text-center font-mono text-xs text-cyber-muted py-6">Sertifika yok</Td></tr>
                ) : certificates.map(cert => (
                  <tr key={cert.id.toString()}>
                    <Td>
                      <div className="font-mono text-xs text-cyber-text">{cert.user.name}</div>
                      <div className="font-mono text-[10px] text-cyber-muted">{cert.user.email}</div>
                    </Td>
                    <Td className="font-mono text-xs text-cyber-muted">{cert.course.title}</Td>
                    <Td className="font-mono text-xs text-cyber-green">{cert.verificationCode}</Td>
                    <Td className="font-mono text-xs text-cyber-muted">
                      {new Date(cert.issuedAt).toLocaleDateString('tr-TR')}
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
