'use client'

import { useState } from 'react'
import { Input, Select, Textarea } from '@/frontend/components/ui/input'
import { Button } from '@/frontend/components/ui/button'
import { Card } from '@/frontend/components/ui/card'

interface Course {
  id: string
  title: string
  category: string
  price: string
}

const BUDGET_OPTIONS = [
  { value: '0-100000', label: '0 - 100.000 TRY' },
  { value: '100000-250000', label: '100.000 - 250.000 TRY' },
  { value: '250000-500000', label: '250.000 - 500.000 TRY' },
  { value: '500000-1000000', label: '500.000 - 1.000.000 TRY' },
  { value: '1000000+', label: '1.000.000+ TRY' },
]

export function ApplyForm({ courses, defaultReferralCode }: { courses: Course[]; defaultReferralCode?: string }) {
  const [form, setForm] = useState({
    applicantName: '',
    applicantEmail: '',
    applicantPhone: '',
    courseId: courses[0]?.id || '',
    experienceLevel: '',
    budgetRange: '',
    goalText: '',
    referralCode: defaultReferralCode || '',
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  function set(key: string, value: string) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const res = await fetch('/api/applications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, courseId: parseInt(form.courseId) }),
    })

    const data = await res.json()
    setLoading(false)

    if (!res.ok) {
      setError(data.error || 'Başvuru gönderilemedi.')
      return
    }

    setSuccess(true)
  }

  if (success) {
    return (
      <Card>
        <div className="text-center py-8">
          <div className="text-4xl mb-4">✓</div>
          <h2 className="font-mono text-sm font-bold text-cyber-green mb-2">Başvurunuz Alındı</h2>
          <p className="font-mono text-xs text-cyber-muted">
            Değerlendirme sonrası e-posta ile bilgilendirileceksiniz.
          </p>
        </div>
      </Card>
    )
  }

  return (
    <Card>
      {error && (
        <div className="font-mono text-xs text-cyber-red border border-cyber-red/30 bg-cyber-red/5 rounded-cyber px-3 py-2 mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input label="Ad Soyad *" value={form.applicantName} onChange={(e) => set('applicantName', e.target.value)} required placeholder="Adınız Soyadınız" />
        <Input label="E-posta *" type="email" value={form.applicantEmail} onChange={(e) => set('applicantEmail', e.target.value)} required placeholder="ornek@email.com" />
        <Input label="Telefon (opsiyonel)" value={form.applicantPhone} onChange={(e) => set('applicantPhone', e.target.value)} placeholder="+90 5xx xxx xx xx" />

        <Select label="Kurs *" value={form.courseId} onChange={(e) => set('courseId', e.target.value)} required>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title} — {parseInt(c.price).toLocaleString('tr-TR')} TRY
            </option>
          ))}
        </Select>

        <Input label="Deneyim Seviyesi" value={form.experienceLevel} onChange={(e) => set('experienceLevel', e.target.value)} placeholder="Orta seviye, Başlangıç, vb." />

        <Select label="Bütçe Aralığınız" value={form.budgetRange} onChange={(e) => set('budgetRange', e.target.value)}>
          <option value="">Seçiniz</option>
          {BUDGET_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </Select>

        <Textarea
          label="Hedefiniz"
          value={form.goalText}
          onChange={(e) => set('goalText', e.target.value)}
          placeholder="Bu kurstan beklentilerinizi ve kariyer hedefinizi yazın..."
          rows={5}
          maxLength={4000}
        />

        <div>
          <label className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest block mb-1">
            Referans Kodu (opsiyonel)
          </label>
          <input
            name="referralCode"
            type="text"
            className="cyber-input w-full"
            placeholder="EDX-XXXXXX"
            maxLength={20}
            value={form.referralCode}
            onChange={(e) => set('referralCode', e.target.value)}
          />
        </div>

        <Button type="submit" disabled={loading} className="w-full" size="lg">
          {loading ? 'GÖNDERİLİYOR...' : 'BAŞVURUYU GÖNDER'}
        </Button>
      </form>
    </Card>
  )
}
