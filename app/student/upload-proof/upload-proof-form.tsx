'use client'

import { useState } from 'react'
import { Select, Textarea } from '@/frontend/components/ui/input'
import { Button } from '@/frontend/components/ui/button'
import { Card } from '@/frontend/components/ui/card'

interface PaymentRequest {
  id: string
  referenceCode: string
  amount: string
  currency: string
}

export function UploadProofForm({ paymentRequests }: { paymentRequests: PaymentRequest[] }) {
  const [selectedId, setSelectedId] = useState(paymentRequests[0]?.id || '')
  const [note, setNote] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!file || !selectedId) return
    setError('')
    setLoading(true)

    const formData = new FormData()
    formData.append('paymentRequestId', selectedId)
    formData.append('note', note)
    formData.append('proof', file)

    const res = await fetch('/api/payment-proofs', { method: 'POST', body: formData })
    const data = await res.json()
    setLoading(false)

    if (!res.ok) {
      setError(data.error || 'Yükleme başarısız.')
      return
    }

    setSuccess(true)
  }

  if (paymentRequests.length === 0) {
    return (
      <Card>
        <p className="font-mono text-xs text-cyber-muted text-center py-6">
          Aktif ödeme talebi bulunmuyor. Önce başvurunuzun onaylanması gerekiyor.
        </p>
      </Card>
    )
  }

  if (success) {
    return (
      <Card>
        <div className="text-center py-8">
          <div className="font-mono text-2xl text-cyber-green mb-4">✓</div>
          <h2 className="font-mono text-sm font-bold text-cyber-green mb-2">Dekont Yüklendi</h2>
          <p className="font-mono text-xs text-cyber-muted">Ekibimiz inceledikten sonra kurs erişiminiz aktif edilecek.</p>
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

      <form onSubmit={handleSubmit} className="space-y-4">
        <Select
          label="Ödeme Talebi *"
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
          required
        >
          {paymentRequests.map((pr) => (
            <option key={pr.id} value={pr.id}>
              {pr.referenceCode} — {parseInt(pr.amount).toLocaleString('tr-TR')} {pr.currency}
            </option>
          ))}
        </Select>

        <div className="flex flex-col gap-1.5">
          <label className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest">Dekont Dosyası *</label>
          <input
            type="file"
            accept=".jpg,.jpeg,.png,.pdf"
            required
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="font-mono text-xs text-cyber-muted file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-[10px] file:font-mono file:bg-cyber-green/10 file:text-cyber-green hover:file:bg-cyber-green/20 file:uppercase file:tracking-widest file:transition-colors"
          />
          <p className="font-mono text-[10px] text-cyber-muted">JPG, PNG veya PDF — maks. 8MB</p>
        </div>

        <Textarea
          label="Not (opsiyonel)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Eklemek istediğiniz bir not..."
          rows={3}
          maxLength={1000}
        />

        <Button type="submit" disabled={loading || !file} className="w-full">
          {loading ? 'Yükleniyor...' : 'Dekontu Gönder'}
        </Button>
      </form>
    </Card>
  )
}
