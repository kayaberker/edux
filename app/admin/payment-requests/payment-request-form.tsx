'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Input, Select } from '@/frontend/components/ui/input'
import { Button } from '@/frontend/components/ui/button'

interface ApplicationOption {
  id: string
  applicantName: string
  courseTitle: string
}

interface Props {
  applications: ApplicationOption[]
}

export function PaymentRequestForm({ applications }: Props) {
  const router = useRouter()
  const [applicationId, setApplicationId] = useState('')
  const [amount, setAmount] = useState('')
  const [paymentChannel, setPaymentChannel] = useState<'BANK_TRANSFER' | 'HALKPAY'>('BANK_TRANSFER')
  const [dueDate, setDueDate] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!applicationId || !amount) {
      setError('Başvuru ve tutar zorunludur.')
      return
    }

    setLoading(true)
    setError('')

    const res = await fetch('/api/admin/payment-requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        applicationId: Number(applicationId),
        amount: Number(amount),
        paymentChannel,
        ...(dueDate ? { dueDate } : {}),
      }),
    })

    setLoading(false)

    if (!res.ok) {
      const data = await res.json()
      setError(data.error ?? 'Bir hata oluştu.')
      return
    }

    setApplicationId('')
    setAmount('')
    setPaymentChannel('BANK_TRANSFER')
    setDueDate('')
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Select
        label="Başvuru"
        value={applicationId}
        onChange={(e) => setApplicationId(e.target.value)}
        required
      >
        <option value="">— Başvuru seçin —</option>
        {applications.map((app) => (
          <option key={app.id} value={app.id}>
            {app.applicantName} — {app.courseTitle}
          </option>
        ))}
      </Select>

      <Input
        label="Tutar (TRY)"
        type="number"
        min="0"
        step="0.01"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="0.00"
        required
      />

      <Select
        label="Ödeme Kanalı"
        value={paymentChannel}
        onChange={(e) => setPaymentChannel(e.target.value as 'BANK_TRANSFER' | 'HALKPAY')}
      >
        <option value="BANK_TRANSFER">Banka Havalesi</option>
        <option value="HALKPAY">HalkPay</option>
      </Select>

      <Input
        label="Vade Tarihi (opsiyonel)"
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      {error && (
        <p className="font-mono text-[10px] text-cyber-red">{error}</p>
      )}

      <Button type="submit" disabled={loading}>
        {loading ? 'Gönderiliyor...' : 'Ödeme Talebi Gönder'}
      </Button>
    </form>
  )
}
