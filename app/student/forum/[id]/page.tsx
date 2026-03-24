'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'

interface Reply {
  id: string
  body: string
  isAnswer: boolean
  createdAt: string
  user: { id: string; name: string; role: string }
}

interface Post {
  id: string
  title: string
  body: string
  isPinned: boolean
  isLocked: boolean
  createdAt: string
  user: { id: string; name: string; role: string }
  course: { id: string; title: string } | null
  replies: Reply[]
}

export default function ForumPostPage() {
  const { id } = useParams<{ id: string }>()
  const [post, setPost] = useState<Post | null>(null)
  const [replyBody, setReplyBody] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)

  async function loadPost() {
    const res = await fetch(`/api/forum/posts/${id}`)
    if (res.ok) setPost(await res.json())
    setFetching(false)
  }

  useEffect(() => { loadPost() }, [id])

  async function handleReply(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch(`/api/forum/posts/${id}/replies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body: replyBody }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error || 'Hata oluştu.'); return }
      setReplyBody('')
      await loadPost()
    } catch {
      setError('Bağlantı hatası.')
    } finally {
      setLoading(false)
    }
  }

  if (fetching) {
    return <div className="font-mono text-xs text-cyber-muted animate-pulse">Yükleniyor...</div>
  }
  if (!post) {
    return <div className="font-mono text-xs text-cyber-red">Konu bulunamadı.</div>
  }

  return (
    <div className="max-w-3xl space-y-6">
      {/* Back */}
      <Link href="/student/forum" className="font-mono text-xs text-cyber-muted hover:text-cyber-green transition-colors">
        ← Foruma Dön
      </Link>

      {/* Post */}
      <div className="cyber-card space-y-3">
        <div className="flex items-start gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              {post.isPinned && (
                <span className="font-mono text-[10px] text-cyber-green border border-cyber-green/30 px-1.5 py-0.5 rounded">SABİT</span>
              )}
              {post.isLocked && (
                <span className="font-mono text-[10px] text-cyber-muted border border-cyber-border px-1.5 py-0.5 rounded">KİLİTLİ</span>
              )}
              {post.course && (
                <span className="font-mono text-[10px] text-cyber-blue border border-cyber-blue/30 px-1.5 py-0.5 rounded">{post.course.title}</span>
              )}
            </div>
            <h1 className="font-mono text-lg font-bold text-cyber-text">{post.title}</h1>
            <div className="font-mono text-[10px] text-cyber-muted mt-1">
              {post.user.name} · {new Date(post.createdAt).toLocaleDateString('tr-TR')}
            </div>
          </div>
        </div>
        <div className="font-mono text-sm text-cyber-text whitespace-pre-wrap border-t border-cyber-border/40 pt-3">
          {post.body}
        </div>
      </div>

      {/* Replies */}
      <div>
        <div className="cyber-section-title">Yanıtlar ({post.replies.length})</div>
        <div className="space-y-3">
          {post.replies.length === 0 && (
            <div className="cyber-card text-center py-6 font-mono text-xs text-cyber-muted">
              Henüz yanıt yok. İlk yanıtı sen ver!
            </div>
          )}
          {post.replies.map(reply => (
            <div
              key={reply.id}
              className={`cyber-card space-y-2 ${reply.isAnswer ? 'border-cyber-green/50 bg-cyber-green/5' : ''}`}
            >
              {reply.isAnswer && (
                <span className="font-mono text-[10px] text-cyber-green">KABUL EDİLMİŞ CEVAP</span>
              )}
              <div className="font-mono text-sm text-cyber-text whitespace-pre-wrap">{reply.body}</div>
              <div className="font-mono text-[10px] text-cyber-muted">
                {reply.user.name}
                {reply.user.role === 'ADMIN' && <span className="ml-1 text-cyber-blue">[Admin]</span>}
                {reply.user.role === 'INSTRUCTOR' && <span className="ml-1 text-cyber-green">[Eğitmen]</span>}
                {' '}· {new Date(reply.createdAt).toLocaleDateString('tr-TR')}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reply form */}
      {!post.isLocked && (
        <form onSubmit={handleReply} className="cyber-card space-y-3">
          <div className="cyber-section-title">Yanıt Yaz</div>
          {error && (
            <div className="font-mono text-xs text-cyber-red border border-cyber-red/30 bg-cyber-red/10 px-3 py-2 rounded">
              {error}
            </div>
          )}
          <textarea
            value={replyBody}
            onChange={e => setReplyBody(e.target.value)}
            className="cyber-input w-full min-h-[100px] resize-y"
            placeholder="Yanıtınızı yazın..."
            required
          />
          <button type="submit" disabled={loading} className="cyber-btn text-xs px-6 py-2">
            {loading ? 'Gönderiliyor...' : 'Yanıtla'}
          </button>
        </form>
      )}
      {post.isLocked && (
        <div className="cyber-card text-center py-4 font-mono text-xs text-cyber-muted">
          Bu konu kilitlenmiş, yeni yanıt eklenemez.
        </div>
      )}
    </div>
  )
}
