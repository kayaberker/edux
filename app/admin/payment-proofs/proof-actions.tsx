'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/frontend/components/ui/button'

export function ProofActions({ id, currentStatus }: { id: string; currentStatus: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  if (currentStatus !== 'PENDING') {
    return <span className="font-mono text-[10px] text-cyber-muted">Islendi</span>
  }

  async function decide(decision: string) {
    setLoading(true)
    await fetch(`/api/payment-proofs/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ decision }),
    })
    setLoading(false)
    router.refresh()
  }

  return (
    <div className="flex gap-2">
      <Button size="sm" onClick={() => decide('APPROVED')} disabled={loading} className="text-xs">
        Onayla
      </Button>
      <Button variant="danger" size="sm" onClick={() => decide('REJECTED')} disabled={loading} className="text-xs">
        Reddet
      </Button>
    </div>
  )
}
