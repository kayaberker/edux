import { prisma } from '@/backend/db'
import ForumAdminActions from './forum-admin-actions'

export default async function AdminForumPage() {
  const posts = await prisma.forumPost.findMany({
    include: {
      user: { select: { name: true } },
      _count: { select: { replies: true } },
    },
    orderBy: [{ isPinned: 'desc' }, { createdAt: 'desc' }],
    take: 100,
  })

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// YÖNETİM</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Forum Moderasyon</h1>
      </div>

      <div className="cyber-card p-0 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-cyber-border">
              <th className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest text-left px-4 py-3">Başlık</th>
              <th className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest text-left px-4 py-3">Kullanıcı</th>
              <th className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest text-center px-4 py-3">Yanıt</th>
              <th className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest text-center px-4 py-3">Durum</th>
              <th className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest text-right px-4 py-3">İşlem</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cyber-border/40">
            {posts.length === 0 && (
              <tr><td colSpan={5} className="text-center py-8 font-mono text-xs text-cyber-muted">Forum boş.</td></tr>
            )}
            {posts.map(post => (
              <tr key={post.id.toString()} className="hover:bg-cyber-bg-2/50 transition-colors">
                <td className="px-4 py-3 font-mono text-xs text-cyber-text max-w-xs truncate">{post.title}</td>
                <td className="px-4 py-3 font-mono text-xs text-cyber-muted">{post.user.name}</td>
                <td className="px-4 py-3 font-mono text-xs text-cyber-muted text-center">{post._count.replies}</td>
                <td className="px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-1">
                    {post.isPinned && <span className="font-mono text-[10px] text-cyber-green">SABİT</span>}
                    {post.isLocked && <span className="font-mono text-[10px] text-cyber-muted">KİLİTLİ</span>}
                    {!post.isPinned && !post.isLocked && <span className="font-mono text-[10px] text-cyber-muted">—</span>}
                  </div>
                </td>
                <td className="px-4 py-3 text-right">
                  <ForumAdminActions
                    postId={post.id.toString()}
                    isPinned={post.isPinned}
                    isLocked={post.isLocked}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
