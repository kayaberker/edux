import { prisma } from '@/backend/db'
import Link from 'next/link'

export default async function ForumPage() {
  const posts = await prisma.forumPost.findMany({
    include: {
      user: { select: { id: true, name: true } },
      course: { select: { id: true, title: true } },
      _count: { select: { replies: true } },
    },
    orderBy: [{ isPinned: 'desc' }, { createdAt: 'desc' }],
    take: 50,
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// FORUM</div>
          <h1 className="text-xl font-mono font-bold text-cyber-text">Soru &amp; Cevap</h1>
        </div>
        <Link href="/student/forum/new" className="cyber-btn text-xs px-4 py-2">
          + Yeni Konu
        </Link>
      </div>

      <div className="space-y-2">
        {posts.length === 0 && (
          <div className="cyber-card text-center py-10 font-mono text-xs text-cyber-muted">
            Henüz konu yok. İlk soruyu sen sor!
          </div>
        )}
        {posts.map(post => (
          <Link
            key={post.id.toString()}
            href={`/student/forum/${post.id}`}
            className="cyber-card flex items-start gap-4 hover:border-cyber-green/40 transition-colors block"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                {post.isPinned && (
                  <span className="font-mono text-[10px] text-cyber-green border border-cyber-green/30 px-1.5 py-0.5 rounded">
                    SABİT
                  </span>
                )}
                {post.isLocked && (
                  <span className="font-mono text-[10px] text-cyber-muted border border-cyber-border px-1.5 py-0.5 rounded">
                    KİLİTLİ
                  </span>
                )}
                {post.course && (
                  <span className="font-mono text-[10px] text-cyber-blue border border-cyber-blue/30 px-1.5 py-0.5 rounded">
                    {post.course.title}
                  </span>
                )}
              </div>
              <div className="font-mono text-sm font-medium text-cyber-text truncate">{post.title}</div>
              <div className="font-mono text-[10px] text-cyber-muted mt-1">
                {post.user.name} · {new Date(post.createdAt).toLocaleDateString('tr-TR')} · {post._count.replies} yanıt
              </div>
            </div>
            <div className="font-mono text-lg text-cyber-muted shrink-0">›</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
