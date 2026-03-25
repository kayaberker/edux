import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { getOrCreateReferralCode } from '@/backend/lib/referral'
import { serialize } from '@/backend/lib/bigint'
import ReferralCodeCopy from './referral-code-copy'

export default async function StudentReferralPage() {
  const session = await auth()
  const userId = BigInt(session!.user.id)

  const referralCode = await getOrCreateReferralCode(userId)

  const referrals = await prisma.referral.findMany({
    where: { referrerId: userId },
    include: { application: { select: { status: true } } },
    orderBy: { createdAt: 'desc' },
  })

  const serialized = JSON.parse(JSON.stringify(serialize(referrals)))
  const totalXP = referrals.filter(r => r.xpAwarded).length * 100
  const applyUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3002'}/application/apply?ref=${referralCode}`

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// REFERANS</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Referans Programı</h1>
      </div>

      {/* Referral code card */}
      <div className="cyber-card space-y-4">
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest">Referans Kodun</div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-2xl font-bold text-cyber-green tracking-widest">{referralCode}</span>
          <ReferralCodeCopy code={referralCode} url={applyUrl} />
        </div>
        <div className="font-mono text-xs text-cyber-muted">
          Arkadaşlarını davet et. Başvuruları onaylandığında <span className="text-cyber-green">+100 XP</span> kazan.
        </div>
        <div className="bg-cyber-bg-2 border border-cyber-border rounded px-3 py-2 font-mono text-[10px] text-cyber-muted break-all">
          {applyUrl}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="cyber-card text-center">
          <div className="font-mono text-2xl font-bold text-cyber-blue">{serialized.length}</div>
          <div className="font-mono text-[10px] text-cyber-muted mt-1">Toplam Davet</div>
        </div>
        <div className="cyber-card text-center">
          <div className="font-mono text-2xl font-bold text-cyber-green">{referrals.filter(r => r.xpAwarded).length}</div>
          <div className="font-mono text-[10px] text-cyber-muted mt-1">Onaylanan</div>
        </div>
        <div className="cyber-card text-center">
          <div className="font-mono text-2xl font-bold text-cyber-green">+{totalXP}</div>
          <div className="font-mono text-[10px] text-cyber-muted mt-1">Kazanılan XP</div>
        </div>
      </div>

      {/* Referral list */}
      <div>
        <div className="cyber-section-title">Davet Geçmişi</div>
        {serialized.length === 0 ? (
          <div className="cyber-card text-center py-8 font-mono text-xs text-cyber-muted">
            Henüz davet yok.
          </div>
        ) : (
          <div className="cyber-card p-0 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-cyber-border">
                  <th className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest text-left px-4 py-3">E-posta</th>
                  <th className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest text-center px-4 py-3">Başvuru</th>
                  <th className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest text-center px-4 py-3">XP</th>
                  <th className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest text-left px-4 py-3">Tarih</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cyber-border/40">
                {serialized.map((r: any) => (
                  <tr key={r.id} className="hover:bg-cyber-bg-2/50 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs text-cyber-text">{r.referredEmail}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`font-mono text-[10px] ${
                        r.application?.status === 'APPROVED' ? 'text-cyber-green' :
                        r.application?.status === 'REJECTED' ? 'text-cyber-red' : 'text-cyber-muted'
                      }`}>
                        {r.application?.status === 'APPROVED' ? '✓ Onaylı' :
                         r.application?.status === 'REJECTED' ? '✗ Reddedildi' :
                         r.application ? '⏳ Bekliyor' : '—'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center font-mono text-xs">
                      {r.xpAwarded ? <span className="text-cyber-green">+100 XP</span> : <span className="text-cyber-muted">—</span>}
                    </td>
                    <td className="px-4 py-3 font-mono text-[10px] text-cyber-muted">
                      {new Date(r.createdAt).toLocaleDateString('tr-TR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
