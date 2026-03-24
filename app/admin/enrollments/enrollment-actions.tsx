'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Props {
  id: string
  accessStatus: string
}

export function EnrollmentActions({ id, accessStatus: initialStatus }: Props) {
  const router = useRouter()
  const [status, setStatus] = useState(initialStatus)
  const [loading, setLoading] = useState(false)

  async function handleChange(newStatus: string) {
    setLoading(true)
    setStatus(newStatus)
    await fetch(`/api/admin/enrollments/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accessStatus: newStatus }),
    })
    setLoading(false)
    router.refresh()
  }

  return (
    <select
      value={status}
      onChange={(e) => handleChange(e.target.value)}
      disabled={loading}
      className="cyber-input text-xs py-1 px-2"
    >
      <option value="ACTIVE">Aktif</option>
      <option value="PAUSED">Durduruldu</option>
      <option value="REVOKED">İptal</option>
    </select>
  )
}
