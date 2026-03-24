'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/frontend/components/ui/button'

interface Props {
  id: string
  currentStatus: string
  notes: string
}

export function ApplicationActions({ id, currentStatus, notes: initialNotes }: Props) {
  const router = useRouter()
  const [notes, setNotes] = useState(initialNotes)
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)

  const [pendingStatus, setPendingStatus] = useState<string | null>(null)

  async function update(status: string) {
    setLoading(true)
    await fetch(`/api/applications/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, notes }),
    })
    setLoading(false)
    setOpen(false)
    setPendingStatus(null)
    router.refresh()
  }

  if (currentStatus !== 'PENDING') {
    return <span className="font-mono text-[10px] text-cyber-muted">İşlem yapıldı</span>
  }

  // Step 1: choose action → show note textarea
  // Step 2: confirm with note → send request
  if (!open) {
    return (
      <div className="flex gap-2">
        <Button
          size="sm"
          onClick={() => { setPendingStatus('APPROVED'); setOpen(true) }}
          disabled={loading}
          className="text-xs"
        >
          Onayla
        </Button>
        <Button
          variant="danger"
          size="sm"
          onClick={() => { setPendingStatus('REJECTED'); setOpen(true) }}
          disabled={loading}
          className="text-xs"
        >
          Reddet
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-2 min-w-[200px]">
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Admin notu (opsiyonel)"
        rows={2}
        className="cyber-input text-xs w-full"
      />
      <div className="flex gap-2">
        <Button
          size="sm"
          variant={pendingStatus === 'APPROVED' ? 'primary' : 'danger'}
          onClick={() => update(pendingStatus!)}
          disabled={loading}
          className="text-xs"
        >
          {loading ? '...' : pendingStatus === 'APPROVED' ? 'Onayla' : 'Reddet'}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => { setOpen(false); setPendingStatus(null) }}
          disabled={loading}
          className="text-xs"
        >
          İptal
        </Button>
      </div>
    </div>
  )
}
