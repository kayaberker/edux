import { prisma } from '@/backend/db'
import { auth } from '@/backend/auth'
import { Card } from '@/frontend/components/ui/card'
import { Table, Th, Td } from '@/frontend/components/ui/table'
import { Badge } from '@/frontend/components/ui/badge'
import { serialize } from '@/backend/lib/bigint'
import { UserActions } from './user-actions'

export default async function AdminUsersPage() {
  const session = await auth()

  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id:              true,
      name:            true,
      email:           true,
      role:            true,
      isEmailVerified: true,
      createdAt:       true,
      lastLoginAt:     true,
      _count: {
        select: {
          enrollments:  true,
          applications: true,
        },
      },
    },
  })

  const serialized = serialize(users) as unknown as Array<{
    id: string
    name: string
    email: string
    role: string
    isEmailVerified: boolean
    createdAt: string
    lastLoginAt: string | null
    _count: { enrollments: number; applications: number }
  }>

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">
            // KULLANICI YÖNETİMİ
          </div>
          <h1 className="text-xl font-mono font-bold text-cyber-text">
            Kullanıcılar
          </h1>
        </div>
        <a href="/api/admin/export?type=users"
           className="font-mono text-[10px] text-cyber-muted border border-cyber-border px-3 py-1.5 hover:bg-cyber-card transition-colors uppercase tracking-widest">
          ↓ CSV İndir
        </a>
      </div>

      <div className="cyber-section-title">
        Tüm Kullanıcılar ({users.length})
      </div>

      <Card className="p-0">
        <Table>
          <thead>
            <tr>
              <Th>Ad Soyad</Th>
              <Th>E-posta</Th>
              <Th>Rol</Th>
              <Th>Kayıt</Th>
              <Th>Başvuru</Th>
              <Th>Doğrulandı</Th>
              <Th>Katılım</Th>
              <Th>Rol Değiştir</Th>
            </tr>
          </thead>
          <tbody>
            {serialized.map(user => (
              <tr key={user.id}>
                <Td className="font-mono text-xs font-medium">{user.name}</Td>
                <Td className="font-mono text-[10px] text-cyber-muted">{user.email}</Td>
                <Td><Badge status={user.role} /></Td>
                <Td className="font-mono text-xs text-cyber-muted text-center">
                  {user._count.enrollments}
                </Td>
                <Td className="font-mono text-xs text-cyber-muted text-center">
                  {user._count.applications}
                </Td>
                <Td>
                  <Badge
                    status={user.isEmailVerified ? 'ACTIVE' : 'PAUSED'}
                    label={user.isEmailVerified ? 'Evet' : 'Hayır'}
                  />
                </Td>
                <Td className="font-mono text-[10px] text-cyber-muted">
                  {new Date(user.createdAt).toLocaleDateString('tr-TR')}
                </Td>
                <Td>
                  <UserActions
                    userId={user.id}
                    currentRole={user.role}
                    currentUserId={session!.user.id}
                  />
                </Td>
              </tr>
            ))}
          </tbody>
        </Table>
        {users.length === 0 && (
          <p className="font-mono text-xs text-cyber-muted text-center py-8">
            Kullanıcı yok.
          </p>
        )}
      </Card>
    </div>
  )
}
