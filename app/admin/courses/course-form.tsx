'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Input, Select, Textarea } from '@/frontend/components/ui/input'
import { Button } from '@/frontend/components/ui/button'
import { Card } from '@/frontend/components/ui/card'

interface EditCourse {
  id: string
  title: string
  description?: string | null
  category: string
  price: string
  slug: string
  level?: string | null
  maxStudents?: number | null
  duration?: number | null
  isPublished?: boolean
}

interface CourseFormProps {
  editCourse?: EditCourse
  onSuccess?: () => void
}

export function CourseForm({ editCourse, onSuccess }: CourseFormProps) {
  const router = useRouter()
  const [form, setForm] = useState({
    title:       editCourse?.title       ?? '',
    description: editCourse?.description ?? '',
    category:    editCourse?.category    ?? 'AI',
    price:       editCourse?.price       ?? '',
    slug:        editCourse?.slug        ?? '',
    level:       editCourse?.level       ?? '',
    maxStudents: editCourse?.maxStudents?.toString() ?? '',
    duration:    editCourse?.duration?.toString()    ?? '',
    isPublished: editCourse?.isPublished ?? false,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  function handleChange(key: string, val: string) {
    setForm(f => {
      const next = { ...f, [key]: val }
      // Auto-generate slug from title for new courses
      if (key === 'title' && !editCourse) {
        next.slug = val
          .toLowerCase()
          .replace(/\s+/g, '-')
          .replace(/[^a-z0-9-]/g, '')
          .replace(/-+/g, '-')
      }
      return next
    })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const url    = editCourse ? `/api/admin/courses/${editCourse.id}` : '/api/admin/courses'
    const method = editCourse ? 'PUT' : 'POST'

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title:       form.title,
        description: form.description || undefined,
        category:    form.category,
        price:       parseFloat(form.price),
        slug:        form.slug,
        level:       form.level || undefined,
        maxStudents: form.maxStudents ? parseInt(form.maxStudents) : undefined,
        duration:    form.duration    ? parseInt(form.duration)    : undefined,
        isPublished: form.isPublished,
      }),
    })

    setLoading(false)

    if (!res.ok) {
      const d = await res.json().catch(() => ({}))
      setError(typeof d.error === 'string' ? d.error : 'Bir hata oluştu.')
      return
    }

    onSuccess?.()
    router.refresh()
  }

  return (
    <Card>
      {error && (
        <div className="font-mono text-xs text-cyber-red border border-cyber-red/30 bg-cyber-red/5 rounded-cyber px-3 py-2 mb-4">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Başlık *"
          value={form.title}
          onChange={e => handleChange('title', e.target.value)}
          required
          placeholder="AI Business Systems"
        />
        <Input
          label="Slug *"
          value={form.slug}
          onChange={e => handleChange('slug', e.target.value)}
          required
          placeholder="ai-business-systems"
        />
        <Textarea
          label="Açıklama"
          value={form.description}
          onChange={e => handleChange('description', e.target.value)}
          rows={3}
          placeholder="Kurs hakkında kısa açıklama..."
        />
        <Select
          label="Kategori *"
          value={form.category}
          onChange={e => handleChange('category', e.target.value)}
          required
        >
          <option value="AI">AI</option>
          <option value="VR">VR</option>
          <option value="CODE">CODE</option>
        </Select>
        <Input
          label="Fiyat (TRY) *"
          type="number"
          min="0"
          step="0.01"
          value={form.price}
          onChange={e => handleChange('price', e.target.value)}
          required
          placeholder="15000"
        />
        <Input
          label="Seviye"
          value={form.level}
          onChange={e => handleChange('level', e.target.value)}
          placeholder="Başlangıç / Orta / İleri"
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Maks. Öğrenci"
            type="number"
            min="1"
            value={form.maxStudents}
            onChange={e => handleChange('maxStudents', e.target.value)}
            placeholder="30"
          />
          <Input
            label="Süre (saat)"
            type="number"
            min="1"
            value={form.duration}
            onChange={e => handleChange('duration', e.target.value)}
            placeholder="40"
          />
        </div>
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="isPublished"
            checked={form.isPublished}
            onChange={e => setForm(f => ({ ...f, isPublished: e.target.checked }))}
            className="accent-cyber-green"
          />
          <label htmlFor="isPublished" className="font-mono text-xs text-cyber-muted cursor-pointer">
            Yayınla
          </label>
        </div>
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'KAYDEDİLİYOR...' : editCourse ? 'GÜNCELLE' : 'KURS OLUŞTUR'}
        </Button>
      </form>
    </Card>
  )
}
