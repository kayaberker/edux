'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Select } from '@/frontend/components/ui/input'
import { Button } from '@/frontend/components/ui/button'
import { Card } from '@/frontend/components/ui/card'

interface Props {
  users: { id: string; name: string; email: string }[]
  courses: { id: string; title: string }[]
}

export function CertificateActions({ users, courses }: Props) {
  const router = useRouter()
  const [userId, setUserId] = useState(users[0]?.id ?? '')
  const [courseId, setCourseId] = useState(courses[0]?.id ?? '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    const res = await fetch('/api/admin/certificates', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: parseInt(userId), courseId: parseInt(courseId) }),
    })
    const d = await res.json()
    setLoading(false)
    if (!res.ok) {
      setError(d.error?.message ?? d.error ?? 'Hata oluştu.')
      return
    }
    setSuccess('Sertifika verildi: ' + d.verificationCode)
    router.refresh()
  }

  return (
    <Card>
      {error && <div className="font-mono text-xs text-cyber-red border border-cyber-red/30 bg-cyber-red/5 rounded-cyber px-3 py-2 mb-4">{error}</div>}
      {success && <div className="font-mono text-xs text-cyber-green border border-cyber-green/30 bg-cyber-green/5 rounded-cyber px-3 py-2 mb-4">{success}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Select label="Öğrenci *" value={userId} onChange={e => setUserId(e.target.value)} required>
          {users.map(u => <option key={u.id} value={u.id}>{u.name} ({u.email})</option>)}
        </Select>
        <Select label="Kurs *" value={courseId} onChange={e => setCourseId(e.target.value)} required>
          {courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
        </Select>
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'VERİLİYOR...' : 'SERTİFİKA VER'}
        </Button>
      </form>
    </Card>
  )
}
