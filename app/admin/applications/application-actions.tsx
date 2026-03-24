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

  async function update(status: string) {
    setLoading(true)
    await fetch(`/api/applications/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, notes }),
    })
    setLoading(false)
    setOpen(false)
    router.refresh()
  }

  if (currentStatus !== 'PENDING') {
    return <span className="font-mono text-[10px] text-cyber-muted">İşlem yapıldı</span>
  }

  return (
    <div className="flex flex-col gap-2">
      {open && (
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Admin notu (opsiyonel)"
          rows={2}
          className="cyber-input text-xs w-full"
        />
      )}
      <div className="flex gap-2">
        <Button
          size="sm"
          onClick={() => { setOpen(true); update('APPROVED') }}
          disabled={loading}
          className="text-xs"
        >
          Onayla
        </Button>
        <Button
          variant="danger"
          size="sm"
          onClick={() => { setOpen(true); update('REJECTED') }}
          disabled={loading}
          className="text-xs"
        >
          Reddet
        </Button>
        {!open && (
          <Button variant="secondary" size="sm" onClick={() => setOpen(true)} className="text-xs">
            Not Ekle
          </Button>
        )}
      </div>
    </div>
  )
}
