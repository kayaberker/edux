import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { Card } from '@/frontend/components/ui/card'
import { Table, Th, Td } from '@/frontend/components/ui/table'
import { Badge } from '@/frontend/components/ui/badge'
import Link from 'next/link'

export default async function StudentDashboardPage() {
  const session = await auth()
  if (!session) return null

  const userId = BigInt(session.user.id)

  const [enrollments, paymentRequests, user, announcements] = await Promise.all([
    prisma.courseEnrollment.findMany({
      where: { userId },
      include: { course: { select: { id: true, title: true, category: true } } },
      orderBy: { enrolledAt: 'desc' },
    }),
    prisma.paymentRequest.findMany({
      where: {
        application: {
          OR: [{ userId }, { applicantEmail: session.user.email }],
        },
      },
      include: { application: { select: { applicantName: true } } },
      orderBy: { createdAt: 'desc' },
      take: 8,
    }),
    prisma.user.findUnique({
      where: { id: userId },
      select: {
        xp: true,
        _count: { select: { applications: true, certificates: true } },
      },
    }),
    prisma.announcement.findMany({
      where: { targetRole: { in: ['ALL', 'STUDENT'] } },
      orderBy: { createdAt: 'desc' },
      take: 3,
    }),
  ])

  const stats = [
    { label: 'Kayıtlı Kurs',  value: enrollments.length,              color: 'text-cyber-green',  border: 'border-cyber-green/20' },
    { label: 'Başvuru',        value: user?._count.applications ?? 0,  color: 'text-cyber-blue',   border: 'border-cyber-blue/20'  },
    { label: 'Sertifika',      value: user?._count.certificates ?? 0,  color: 'text-cyber-pink',   border: 'border-cyber-pink/20'  },
    { label: 'XP',             value: user?.xp ?? 0,                   color: 'text-cyber-yellow', border: 'border-cyber-yellow/20' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// ÖĞRENCİ PORTALI</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">
          Merhaba, <span className="text-cyber-green">{session.user.name}</span>
        </h1>
      </div>

      {/* DUYURULAR */}
      {announcements.length > 0 && (
        <div>
          <div className="cyber-section-title">Duyurular</div>
          <div className="space-y-3">
            {announcements.map((a) => (
              <div key={a.id.toString()} className="cyber-card flex gap-3 items-start">
                <span className="text-lg mt-0.5">📢</span>
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-xs font-bold text-cyber-text">{a.title}</p>
                  <p className="font-mono text-xs text-cyber-muted mt-0.5 leading-relaxed">{a.body}</p>
                  <p className="font-mono text-[10px] text-cyber-muted/60 mt-1">
                    {new Date(a.createdAt).toLocaleDateString('tr-TR')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map((s) => (
          <div key={s.label} className={`cyber-card p-4 border ${s.border} flex flex-col gap-1`}>
            <span className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest">{s.label}</span>
            <span className={`font-mono text-2xl font-bold ${s.color}`}>{s.value}</span>
          </div>
        ))}
      </div>

      {/* Enrolled courses */}
      <div>
        <div className="cyber-section-title">Kayıtlı Kurslarım</div>
        <Card>
          {enrollments.length === 0 ? (
            <p className="font-mono text-xs text-cyber-muted text-center py-6">
              Henüz kayıtlı kursunuz yok.{' '}
              <Link href="/application/apply" className="text-cyber-green hover:underline">Başvur →</Link>
            </p>
          ) : (
            <Table>
              <thead><tr>
                <Th>Kurs</Th><Th>Kategori</Th><Th>Durum</Th><Th>İşlem</Th>
              </tr></thead>
              <tbody>
                {enrollments.map((e) => (
                  <tr key={e.id.toString()}>
                    <Td className="font-mono text-xs text-cyber-text">{e.course.title}</Td>
                    <Td><Badge status={e.course.category} /></Td>
                    <Td><Badge status={e.accessStatus} /></Td>
                    <Td>
                      {e.accessStatus === 'ACTIVE' && (
                        <Link href={`/student/course/${e.course.id}`}
                              className="font-mono text-[10px] text-cyber-green hover:text-cyber-text uppercase tracking-widest transition-colors">
                          Kursa Git →
                        </Link>
                      )}
                    </Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card>
      </div>

      {/* Payment requests */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="cyber-section-title mb-0">Ödeme Taleplerim</div>
          <Link href="/student/upload-proof"
                className="font-mono text-[10px] text-cyber-blue hover:text-cyber-green uppercase tracking-widest transition-colors">
            Dekont Yükle →
          </Link>
        </div>
        <Card>
          {paymentRequests.length === 0 ? (
            <p className="font-mono text-xs text-cyber-muted text-center py-6">Ödeme talebi bulunmuyor.</p>
          ) : (
            <Table>
              <thead><tr>
                <Th>Referans</Th><Th>Tutar</Th><Th>Kanal</Th><Th>Durum</Th>
              </tr></thead>
              <tbody>
                {paymentRequests.map((pr) => (
                  <tr key={pr.id.toString()}>
                    <Td className="font-mono text-xs text-cyber-green">{pr.referenceCode}</Td>
                    <Td className="font-mono text-xs text-cyber-text">{Number(pr.amount).toLocaleString('tr-TR')} ₺</Td>
                    <Td><Badge status={pr.paymentChannel} /></Td>
                    <Td><Badge status={pr.status} /></Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card>
      </div>

      {/* Quick links */}
      <div className="flex gap-4">
        <Link href="/application/apply"
              className="font-mono text-[10px] text-cyber-muted hover:text-cyber-green uppercase tracking-widest transition-colors">
          + Yeni Başvuru
        </Link>
        <Link href="/student/upload-proof"
              className="font-mono text-[10px] text-cyber-muted hover:text-cyber-blue uppercase tracking-widest transition-colors">
          + Dekont Yükle
        </Link>
      </div>
    </div>
  )
}
