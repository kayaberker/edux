'use client'
import { useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'

function ConfirmForm() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const token = searchParams.get('token') ?? ''
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (password !== confirm) { setError('Şifreler eşleşmiyor.'); return }
    if (password.length < 8) { setError('Şifre en az 8 karakter olmalıdır.'); return }
    setError('')
    setLoading(true)
    const res = await fetch('/api/auth/reset-password/confirm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, newPassword: password }),
    })
    const d = await res.json()
    setLoading(false)
    if (!res.ok) { setError(d.error ?? 'Hata oluştu.'); return }
    setSuccess(true)
    setTimeout(() => router.push('/login'), 2000)
  }

  if (!token) {
    return (
      <div className="font-mono text-xs text-cyber-red border border-cyber-red/30 bg-cyber-red/5 rounded-cyber px-3 py-2">
        Geçersiz bağlantı. Lütfen tekrar şifre sıfırlama talebinde bulunun.
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="font-mono text-xs text-cyber-red border border-cyber-red/30 bg-cyber-red/5 rounded-cyber px-3 py-2">{error}</div>}
      {success && <div className="font-mono text-xs text-cyber-green border border-cyber-green/30 bg-cyber-green/5 rounded-cyber px-3 py-2">Şifreniz güncellendi! Yönlendiriliyorsunuz...</div>}
      <div>
        <label className="cyber-label">Yeni Şifre</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="cyber-input w-full mt-1" placeholder="En az 8 karakter" />
      </div>
      <div>
        <label className="cyber-label">Şifre Tekrar</label>
        <input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} required className="cyber-input w-full mt-1" />
      </div>
      <button type="submit" disabled={loading || success} className="cyber-btn w-full">
        {loading ? 'GÜNCELLENIYOR...' : 'ŞİFREYİ GÜNCELLE'}
      </button>
    </form>
  )
}

export default function ResetPasswordConfirmPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cyber-bg px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="font-mono font-bold text-cyber-green text-2xl tracking-widest mb-1">EDU-X</div>
          <div className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest">Yeni Şifre Belirle</div>
        </div>
        <div className="cyber-card p-6">
          <Suspense fallback={<div className="font-mono text-xs text-cyber-muted">Yükleniyor...</div>}>
            <ConfirmForm />
          </Suspense>
        </div>
        <div className="mt-4 text-center">
          <Link href="/login" className="font-mono text-[10px] text-cyber-muted hover:text-cyber-green transition-colors">
            ← Giriş sayfasına dön
          </Link>
        </div>
      </div>
    </div>
  )
}
