import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { Card } from '@/frontend/components/ui/card'
import { Badge } from '@/frontend/components/ui/badge'

export default async function StudentProfilePage() {
  const session = await auth()
  if (!session) return null

  const user = await prisma.user.findUnique({
    where: { id: BigInt(session.user.id) },
    select: {
      id: true, name: true, email: true, phone: true,
      role: true, isEmailVerified: true, createdAt: true, lastLoginAt: true,
      xp: true,
      _count: { select: { enrollments: true, applications: true, certificates: true } },
    },
  })

  if (!user) return null

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// PROFİLİM</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Profilim</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User info */}
        <div>
          <div className="cyber-section-title">Hesap Bilgileri</div>
          <Card>
            <div className="space-y-4">
              {/* Avatar + name row */}
              <div className="flex items-center gap-4 pb-2 border-b border-cyber-border">
                <div className="w-12 h-12 rounded-full bg-cyber-green/20 border border-cyber-green/40 flex items-center justify-center font-mono text-sm font-bold text-cyber-green flex-shrink-0">
                  {user.name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()}
                </div>
                <div>
                  <div className="font-mono text-sm font-bold text-cyber-text">{user.name}</div>
                  <div className="font-mono text-[10px] text-cyber-muted mt-0.5">{user.email}</div>
                </div>
              </div>
              <div>
                <div className="font-mono text-[9px] text-cyber-muted uppercase tracking-widest mb-1">Ad Soyad</div>
                <div className="font-mono text-sm text-cyber-text">{user.name}</div>
              </div>
              <div>
                <div className="font-mono text-[9px] text-cyber-muted uppercase tracking-widest mb-1">E-posta</div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm text-cyber-text">{user.email}</span>
                  {user.isEmailVerified
                    ? <Badge status="ACTIVE" label="Doğrulandı" />
                    : <Badge status="PENDING" label="Bekliyor" />
                  }
                </div>
              </div>
              {user.phone && (
                <div>
                  <div className="font-mono text-[9px] text-cyber-muted uppercase tracking-widest mb-1">Telefon</div>
                  <div className="font-mono text-sm text-cyber-text">{user.phone}</div>
                </div>
              )}
              <div>
                <div className="font-mono text-[9px] text-cyber-muted uppercase tracking-widest mb-1">Rol</div>
                <Badge status={user.role} label={user.role} />
              </div>
              <div>
                <div className="font-mono text-[9px] text-cyber-muted uppercase tracking-widest mb-1">Kayıt Tarihi</div>
                <div className="font-mono text-xs text-cyber-muted">{new Date(user.createdAt).toLocaleDateString('tr-TR')}</div>
              </div>
              {user.lastLoginAt && (
                <div>
                  <div className="font-mono text-[9px] text-cyber-muted uppercase tracking-widest mb-1">Son Giriş</div>
                  <div className="font-mono text-xs text-cyber-muted">{new Date(user.lastLoginAt).toLocaleString('tr-TR')}</div>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Stats */}
        <div>
          <div className="cyber-section-title">İstatistikler</div>
          <div className="space-y-3">
            {[
              { label: 'Kayıtlı Kurs',  value: user._count.enrollments,   color: 'text-cyber-green' },
              { label: 'Başvuru',        value: user._count.applications,  color: 'text-cyber-blue' },
              { label: 'Sertifika',      value: user._count.certificates,  color: 'text-cyber-pink' },
              { label: 'XP',             value: user.xp,                   color: 'text-cyber-yellow' },
            ].map(stat => (
              <div key={stat.label} className="cyber-card p-4 flex items-center justify-between">
                <span className="font-mono text-xs text-cyber-muted">{stat.label}</span>
                <span className={`font-mono text-2xl font-bold ${stat.color}`}>{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
