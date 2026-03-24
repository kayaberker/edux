'use client'
import { useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Input } from '@/frontend/components/ui/input'
import { Button } from '@/frontend/components/ui/button'
import { Suspense } from 'react'

function ConfirmForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const token = searchParams.get('token') ?? ''
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (password !== confirm) {
      setError('Şifreler eşleşmiyor.')
      return
    }
    if (password.length < 8) {
      setError('Şifre en az 8 karakter olmalıdır.')
      return
    }
    setLoading(true)
    const res = await fetch('/api/auth/reset-password/confirm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, newPassword: password }),
    })
    const data = await res.json()
    setLoading(false)
    if (!res.ok) {
      setError(data.error ?? 'Hata oluştu.')
      return
    }
    setSuccess(true)
    setTimeout(() => router.push('/login'), 2000)
  }

  if (!token) {
    return (
      <div className="font-mono text-xs text-cyber-red border border-cyber-red/30 bg-cyber-red/5 rounded-cyber px-3 py-2">
        Geçersiz link. Yeni bir sıfırlama talebi oluşturun.
      </div>
    )
  }

  if (success) {
    return (
      <div className="font-mono text-xs text-cyber-green border border-cyber-green/30 bg-cyber-green/5 rounded-cyber px-3 py-2">
        Şifreniz başarıyla güncellendi. Giriş sayfasına yönlendiriliyorsunuz...
      </div>
    )
  }

  return (
    <>
      {error && (
        <div className="font-mono text-xs text-cyber-red border border-cyber-red/30 bg-cyber-red/5 rounded-cyber px-3 py-2 mb-4">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Yeni Şifre"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="En az 8 karakter"
          required
          autoComplete="new-password"
        />
        <Input
          label="Şifre Tekrar"
          type="password"
          value={confirm}
          onChange={e => setConfirm(e.target.value)}
          placeholder="••••••••"
          required
          autoComplete="new-password"
        />
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'GÜNCELLENİYOR...' : 'ŞİFREYİ GÜNCELLE'}
        </Button>
      </form>
    </>
  )
}

export default function ResetPasswordConfirmPage() {
  return (
    <div className="min-h-screen bg-cyber-bg flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="font-mono text-cyber-green text-lg font-bold tracking-widest mb-1">EDU-X</div>
          <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest">// YENİ ŞİFRE</div>
        </div>
        <div className="cyber-card p-6">
          <Suspense fallback={<div className="font-mono text-xs text-cyber-muted">Yükleniyor...</div>}>
            <ConfirmForm />
          </Suspense>
        </div>
        <p className="text-center font-mono text-[10px] text-cyber-muted mt-4">
          <Link href="/login" className="hover:text-cyber-text transition-colors">← Giriş sayfasına dön</Link>
        </p>
      </div>
    </div>
  )
}
