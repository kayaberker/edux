'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/frontend/components/ui/button'

export function LessonActions({ id }: { id: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function deleteLesson() {
    if (!confirm('Bu dersi silmek istediginizden emin misiniz?')) return
    setLoading(true)
    await fetch(`/api/lessons/${id}`, { method: 'DELETE' })
    setLoading(false)
    router.refresh()
  }

  return (
    <Button variant="danger" size="sm" onClick={deleteLesson} disabled={loading} className="text-xs">
      Sil
    </Button>
  )
}
