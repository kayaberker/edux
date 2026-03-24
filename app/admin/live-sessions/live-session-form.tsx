'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Course { id: string; title: string }

export default function LiveSessionForm({ courses }: { courses: Course[] }) {
  const router = useRouter()
  const [form, setForm] = useState({
    title: '', description: '', courseId: '', hostName: '',
    meetingUrl: '', scheduledAt: '', durationMin: '60', isPublished: false,
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function set(key: string, value: string | boolean) {
    setForm(f => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/admin/live-sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, durationMin: Number(form.durationMin) }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error || 'Hata oluştu.'); return }
      setForm({ title: '', description: '', courseId: '', hostName: '', meetingUrl: '', scheduledAt: '', durationMin: '60', isPublished: false })
      router.refresh()
    } catch { setError('Bağlantı hatası.') }
    finally { setLoading(false) }
  }

  return (
    <form onSubmit={handleSubmit} className="cyber-card space-y-4">
      <div className="cyber-section-title">Yeni Oturum Ekle</div>
      {error && <div className="font-mono text-xs text-cyber-red border border-cyber-red/30 bg-cyber-red/10 px-3 py-2 rounded">{error}</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest block mb-1">Başlık *</label>
          <input value={form.title} onChange={e => set('title', e.target.value)} className="cyber-input w-full" required />
        </div>
        <div>
          <label className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest block mb-1">Host Adı *</label>
          <input value={form.hostName} onChange={e => set('hostName', e.target.value)} className="cyber-input w-full" required />
        </div>
        <div>
          <label className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest block mb-1">Meeting URL *</label>
          <input type="url" value={form.meetingUrl} onChange={e => set('meetingUrl', e.target.value)} className="cyber-input w-full" required />
        </div>
        <div>
          <label className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest block mb-1">Tarih & Saat *</label>
          <input type="datetime-local" value={form.scheduledAt} onChange={e => set('scheduledAt', e.target.value)} className="cyber-input w-full" required />
        </div>
        <div>
          <label className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest block mb-1">Süre (dk)</label>
          <input type="number" min={15} max={480} value={form.durationMin} onChange={e => set('durationMin', e.target.value)} className="cyber-input w-full" />
        </div>
        <div>
          <label className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest block mb-1">Kurs (opsiyonel)</label>
          <select value={form.courseId} onChange={e => set('courseId', e.target.value)} className="cyber-input w-full">
            <option value="">— Genel —</option>
            {courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest block mb-1">Açıklama</label>
        <textarea value={form.description} onChange={e => set('description', e.target.value)} className="cyber-input w-full min-h-[80px] resize-y" />
      </div>
      <div className="flex items-center gap-3">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={form.isPublished} onChange={e => set('isPublished', e.target.checked)} className="accent-cyber-green" />
          <span className="font-mono text-xs text-cyber-muted">Hemen yayınla</span>
        </label>
        <button type="submit" disabled={loading} className="cyber-btn text-xs px-6 py-2 ml-auto">
          {loading ? 'Kaydediliyor...' : 'Oturum Ekle'}
        </button>
      </div>
    </form>
  )
}
