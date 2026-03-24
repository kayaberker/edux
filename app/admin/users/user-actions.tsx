'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const ROLE_LABELS: Record<string, string> = {
  ADMIN:      'Admin',
  INSTRUCTOR: 'Eğitmen',
  STUDENT:    'Öğrenci',
}

interface UserActionsProps {
  userId: string
  currentRole: string
  currentUserId: string
}

export function UserActions({ userId, currentRole, currentUserId }: UserActionsProps) {
  const router  = useRouter()
  const [loading, setLoading] = useState(false)

  const isSelf = userId === currentUserId

  async function changeRole(newRole: string) {
    if (newRole === currentRole) return
    setLoading(true)
    await fetch(`/api/admin/users/${userId}`, {
      method:  'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ role: newRole }),
    })
    setLoading(false)
    router.refresh()
  }

  if (isSelf) {
    return (
      <span className="font-mono text-[10px] text-cyber-muted/50 italic">
        (kendiniz)
      </span>
    )
  }

  return (
    <select
      value={currentRole}
      onChange={e => changeRole(e.target.value)}
      disabled={loading}
      className="bg-cyber-bg-2 border border-cyber-border text-cyber-muted font-mono text-[10px] uppercase tracking-wide px-2 py-1 rounded-cyber focus:outline-none focus:border-cyber-green/60 disabled:opacity-40 cursor-pointer"
    >
      {Object.entries(ROLE_LABELS).map(([value, label]) => (
        <option key={value} value={value}>{label}</option>
      ))}
    </select>
  )
}
