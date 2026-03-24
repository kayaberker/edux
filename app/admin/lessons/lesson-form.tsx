'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Input, Select, Textarea } from '@/frontend/components/ui/input'
import { Button } from '@/frontend/components/ui/button'
import { Card } from '@/frontend/components/ui/card'

interface Course {
  id: string
  title: string
}

export function LessonForm({ courses }: { courses: Course[] }) {
  const router = useRouter()
  const [form, setForm] = useState({ courseId: courses[0]?.id || '', title: '', videoUrl: '', orderNo: '', transcript: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function set(key: string, value: string) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const res = await fetch('/api/lessons', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, courseId: parseInt(form.courseId), orderNo: parseInt(form.orderNo) }),
    })

    const data = await res.json()
    setLoading(false)

    if (!res.ok) {
      setError(data.error || 'Hata olustu.')
      return
    }

    setForm({ courseId: courses[0]?.id || '', title: '', videoUrl: '', orderNo: '', transcript: '' })
    router.refresh()
  }

  // CSV Import
  async function handleCsvImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    const formData = new FormData()
    formData.append('csv', file)

    const res = await fetch('/api/lessons/import', { method: 'POST', body: formData })
    const data = await res.json()

    if (data.errors?.length > 0) {
      setError(data.errors.join('\n'))
    }
    router.refresh()
    e.target.value = ''
  }

  return (
    <Card>
{error && (
        <div className="font-mono text-xs text-cyber-red border border-cyber-red/30 bg-cyber-red/5 rounded-cyber px-3 py-2 mb-4 whitespace-pre-wrap">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-3">
        <Select label="Kurs" value={form.courseId} onChange={(e) => set('courseId', e.target.value)} required>
          {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
        </Select>
        <Input label="Baslik" value={form.title} onChange={(e) => set('title', e.target.value)} required placeholder="Ders basligi" />
        <Input label="Vimeo URL" value={form.videoUrl} onChange={(e) => set('videoUrl', e.target.value)} required placeholder="https://player.vimeo.com/video/..." />
        <Input label="Sira No" type="number" value={form.orderNo} onChange={(e) => set('orderNo', e.target.value)} required placeholder="1" min="1" />
        <Textarea label="Transcript (opsiyonel)" value={form.transcript} onChange={(e) => set('transcript', e.target.value)} rows={3} />
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'Ekleniyor...' : 'Ders Ekle'}
        </Button>
      </form>

      <div className="mt-6 pt-4 border-t border-cyber-border">
        <p className="text-xs text-cyber-muted mb-2">CSV ile toplu yukle:</p>
        <input type="file" accept=".csv" onChange={handleCsvImport} className="font-mono text-xs text-cyber-muted" />
        <p className="text-xs text-cyber-muted mt-1">Kolonlar: course_id, title, video_url, order_no, transcript</p>
      </div>
    </Card>
  )
}
