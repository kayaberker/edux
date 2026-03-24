'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function NewForumPostPage() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/forum/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, body }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error || 'Hata oluştu.'); return }
      router.push(`/student/forum/${data.id}`)
    } catch {
      setError('Bağlantı hatası.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// YENİ KONU</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Yeni Konu Aç</h1>
      </div>

      <form onSubmit={handleSubmit} className="cyber-card space-y-4">
        {error && (
          <div className="font-mono text-xs text-cyber-red border border-cyber-red/30 bg-cyber-red/10 px-3 py-2 rounded">
            {error}
          </div>
        )}
        <div>
          <label className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest block mb-1">Başlık</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="cyber-input w-full"
            placeholder="Sorunuzu kısaca özetleyin..."
            maxLength={255}
            required
          />
        </div>
        <div>
          <label className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest block mb-1">İçerik</label>
          <textarea
            value={body}
            onChange={e => setBody(e.target.value)}
            className="cyber-input w-full min-h-[160px] resize-y"
            placeholder="Sorunuzu detaylıca açıklayın..."
            required
          />
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={loading} className="cyber-btn text-xs px-6 py-2">
            {loading ? 'Gönderiliyor...' : 'Konuyu Aç'}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="font-mono text-xs text-cyber-muted hover:text-cyber-text px-4 py-2 border border-cyber-border rounded transition-colors"
          >
            İptal
          </button>
        </div>
      </form>
    </div>
  )
}
