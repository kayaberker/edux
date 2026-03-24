import { prisma } from '@/backend/db'
import { StatCard } from '@/frontend/components/ui/stat-card'
import { Card } from '@/frontend/components/ui/card'
import { Badge } from '@/frontend/components/ui/badge'
import Link from 'next/link'

export default async function AdminDashboardPage() {
  const [appStats, payStats, enrollCount, userCount, recentApps, pendingProofCount] = await Promise.all([
    prisma.application.groupBy({ by: ['status'], _count: true }),
    prisma.paymentRequest.groupBy({ by: ['status'], _count: true }),
    prisma.courseEnrollment.count({ where: { accessStatus: 'ACTIVE' } }),
    prisma.user.count(),
    prisma.application.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: { course: { select: { title: true } } },
    }),
    prisma.paymentProof.count({ where: { status: 'PENDING' } }),
  ])

  const aMap = Object.fromEntries(appStats.map(s => [s.status, s._count]))
  const pMap = Object.fromEntries(payStats.map(s => [s.status, s._count]))

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">
          // SİSTEM ÖZET
        </div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Dashboard</h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Bekleyen Başvuru"  value={aMap['PENDING']  ?? 0} color="yellow" />
        <StatCard label="Aktif Kayıt"       value={enrollCount}           color="green"  />
        <StatCard label="Bekleyen Ödeme"    value={(pMap['SENT'] ?? 0) + (pMap['PENDING'] ?? 0)} color="blue" />
        <StatCard label="Toplam Kullanıcı"  value={userCount}             color="pink"   />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick access */}
        <div>
          <div className="cyber-section-title">Hızlı Erişim</div>
          <div className="space-y-2">
            {[
              { href: '/admin/applications',     label: 'Başvuruları İncele',   badge: aMap['PENDING'] ?? 0 },
              { href: '/admin/payment-proofs',   label: 'Dekontları İncele',    badge: pendingProofCount },
              { href: '/admin/payment-requests', label: 'Ödeme Talebi Gönder', badge: 0 },
              { href: '/admin/courses',          label: 'Kurs Yönetimi',        badge: 0 },
              { href: '/admin/users',            label: 'Kullanıcılar',         badge: 0 },
            ].map(item => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between cyber-card p-3 hover:border-cyber-green/40 group"
              >
                <span className="font-mono text-xs text-cyber-muted group-hover:text-cyber-text transition-colors">
                  {item.label}
                </span>
                {item.badge > 0 ? (
                  <Badge status="PENDING" label={item.badge.toString()} />
                ) : (
                  <span className="font-mono text-[10px] text-cyber-muted/40 group-hover:text-cyber-green transition-colors">→</span>
                )}
              </Link>
            ))}
          </div>
        </div>

        {/* Recent applications */}
        <div className="lg:col-span-2">
          <div className="cyber-section-title">Son Başvurular</div>
          <Card>
            {recentApps.length === 0 ? (
              <p className="font-mono text-xs text-cyber-muted text-center py-6">Başvuru yok</p>
            ) : (
              <div className="space-y-0">
                {recentApps.map(app => (
                  <div
                    key={app.id.toString()}
                    className="flex items-center justify-between py-3 border-b border-cyber-border/40 last:border-0"
                  >
                    <div>
                      <div className="font-mono text-xs text-cyber-text">{app.applicantName}</div>
                      <div className="font-mono text-[10px] text-cyber-muted mt-0.5">{app.course.title}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] text-cyber-muted hidden sm:block">
                        {new Date(app.createdAt).toLocaleDateString('tr-TR')}
                      </span>
                      <Badge status={app.status} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
