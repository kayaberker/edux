import { prisma } from '@/backend/db'

export default async function AdminReferralsPage() {
  const topReferrers = await prisma.user.findMany({
    where: { referrals: { some: {} } },
    select: {
      id: true,
      name: true,
      email: true,
      referralCode: true,
      _count: { select: { referrals: true } },
      referrals: { where: { xpAwarded: true }, select: { id: true } },
    },
    orderBy: { referrals: { _count: 'desc' } },
    take: 50,
  })

  const totalReferrals = await prisma.referral.count()
  const totalConverted = await prisma.referral.count({ where: { xpAwarded: true } })

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// YÖNETİM</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Referans Raporu</h1>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="cyber-card text-center">
          <div className="font-mono text-3xl font-bold text-cyber-blue">{totalReferrals}</div>
          <div className="font-mono text-[10px] text-cyber-muted mt-1 uppercase tracking-widest">Toplam Davet</div>
        </div>
        <div className="cyber-card text-center">
          <div className="font-mono text-3xl font-bold text-cyber-green">{totalConverted}</div>
          <div className="font-mono text-[10px] text-cyber-muted mt-1 uppercase tracking-widest">Dönüşen Davet</div>
        </div>
      </div>

      <div>
        <div className="cyber-section-title">En Çok Davet Eden Kullanıcılar</div>
        <div className="cyber-card p-0 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-cyber-border">
                <th className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest text-left px-4 py-3">#</th>
                <th className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest text-left px-4 py-3">Kullanıcı</th>
                <th className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest text-left px-4 py-3">Kod</th>
                <th className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest text-center px-4 py-3">Davet</th>
                <th className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest text-center px-4 py-3">Dönüşen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cyber-border/40">
              {topReferrers.length === 0 && (
                <tr><td colSpan={5} className="text-center py-8 font-mono text-xs text-cyber-muted">Henüz referans yok.</td></tr>
              )}
              {topReferrers.map((u, idx) => (
                <tr key={u.id.toString()} className="hover:bg-cyber-bg-2/50 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-cyber-muted">{idx + 1}</td>
                  <td className="px-4 py-3">
                    <div className="font-mono text-xs text-cyber-text">{u.name}</div>
                    <div className="font-mono text-[10px] text-cyber-muted">{u.email}</div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-cyber-green">{u.referralCode ?? '—'}</td>
                  <td className="px-4 py-3 font-mono text-xs text-cyber-blue text-center">{u._count.referrals}</td>
                  <td className="px-4 py-3 font-mono text-xs text-cyber-green text-center">{u.referrals.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
