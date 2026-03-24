'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Input, Select, Textarea } from '@/frontend/components/ui/input'
import { Button } from '@/frontend/components/ui/button'
import { Card } from '@/frontend/components/ui/card'

interface Props {
  courses: { id: string; title: string }[]
}

export function AnnouncementForm({ courses }: Props) {
  const router = useRouter()
  const [form, setForm] = useState({ title: '', body: '', targetRole: 'ALL', courseId: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  function set(key: string, val: string) {
    setForm(f => ({ ...f, [key]: val }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    const body: Record<string, unknown> = {
      title: form.title,
      body: form.body,
      targetRole: form.targetRole,
    }
    if (form.courseId) body.courseId = parseInt(form.courseId)
    const res = await fetch('/api/admin/announcements', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    setLoading(false)
    if (!res.ok) {
      const d = await res.json()
      setError(d.error?.message ?? 'Hata oluştu.')
      return
    }
    setSuccess('Duyuru gönderildi.')
    setForm({ title: '', body: '', targetRole: 'ALL', courseId: '' })
    router.refresh()
  }

  return (
    <Card>
      {error && <div className="font-mono text-xs text-cyber-red border border-cyber-red/30 bg-cyber-red/5 rounded-cyber px-3 py-2 mb-4">{error}</div>}
      {success && <div className="font-mono text-xs text-cyber-green border border-cyber-green/30 bg-cyber-green/5 rounded-cyber px-3 py-2 mb-4">{success}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Başlık *" value={form.title} onChange={e => set('title', e.target.value)} required />
        <Textarea label="İçerik *" value={form.body} onChange={e => set('body', e.target.value)} rows={5} required />
        <Select label="Hedef Kitle" value={form.targetRole} onChange={e => set('targetRole', e.target.value)}>
          <option value="ALL">Tümü</option>
          <option value="STUDENT">Öğrenciler</option>
          <option value="INSTRUCTOR">Eğitmenler</option>
        </Select>
        <Select label="Kurs (opsiyonel)" value={form.courseId} onChange={e => set('courseId', e.target.value)}>
          <option value="">Tüm Kurslar</option>
          {courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
        </Select>
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'GÖNDERİLİYOR...' : 'DUYURU GÖNDER'}
        </Button>
      </form>
    </Card>
  )
}
