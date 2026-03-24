'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

interface Props {
  postId: string
  isPinned: boolean
  isLocked: boolean
}

export default function ForumAdminActions({ postId, isPinned, isLocked }: Props) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)

  async function patch(data: Record<string, boolean>) {
    setBusy(true)
    await fetch(`/api/admin/forum/posts/${postId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    router.refresh()
    setBusy(false)
  }

  async function handleDelete() {
    if (!confirm('Bu konuyu silmek istediğinizden emin misiniz?')) return
    setBusy(true)
    await fetch(`/api/admin/forum/posts/${postId}`, { method: 'DELETE' })
    router.refresh()
    setBusy(false)
  }

  return (
    <div className="flex items-center justify-end gap-2">
      <button
        onClick={() => patch({ isPinned: !isPinned })}
        disabled={busy}
        className="font-mono text-[10px] text-cyber-green hover:underline disabled:opacity-50"
      >
        {isPinned ? 'Sabitlemeyi Kaldır' : 'Sabitle'}
      </button>
      <button
        onClick={() => patch({ isLocked: !isLocked })}
        disabled={busy}
        className="font-mono text-[10px] text-cyber-blue hover:underline disabled:opacity-50"
      >
        {isLocked ? 'Kilidi Aç' : 'Kilitle'}
      </button>
      <button
        onClick={handleDelete}
        disabled={busy}
        className="font-mono text-[10px] text-cyber-red hover:underline disabled:opacity-50"
      >
        Sil
      </button>
    </div>
  )
}
