'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function LiveSessionActions({ sessionId, isPublished }: { sessionId: string; isPublished: boolean }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)

  async function togglePublish() {
    setBusy(true)
    await fetch(`/api/admin/live-sessions/${sessionId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isPublished: !isPublished }),
    })
    router.refresh()
    setBusy(false)
  }

  async function handleDelete() {
    if (!confirm('Bu oturumu silmek istediğinizden emin misiniz?')) return
    setBusy(true)
    await fetch(`/api/admin/live-sessions/${sessionId}`, { method: 'DELETE' })
    router.refresh()
    setBusy(false)
  }

  return (
    <div className="flex items-center justify-end gap-3">
      <button onClick={togglePublish} disabled={busy} className="font-mono text-[10px] text-cyber-green hover:underline disabled:opacity-50">
        {isPublished ? 'Gizle' : 'Yayınla'}
      </button>
      <button onClick={handleDelete} disabled={busy} className="font-mono text-[10px] text-cyber-red hover:underline disabled:opacity-50">
        Sil
      </button>
    </div>
  )
}
