'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function ResetPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    await fetch('/api/auth/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })
    setLoading(false)
    setDone(true)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-cyber-bg px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="font-mono font-bold text-cyber-green text-2xl tracking-widest mb-1">EDU-X</div>
          <div className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest">Şifre Sıfırlama</div>
        </div>
        <div className="cyber-card p-6">
          {done ? (
            <div className="space-y-4">
              <div className="font-mono text-xs text-cyber-green border border-cyber-green/30 bg-cyber-green/5 rounded-cyber px-3 py-2">
                Eğer bu e-posta adresi sistemimizde kayıtlıysa, sıfırlama bağlantısı gönderildi.
              </div>
              <Link href="/login" className="block text-center font-mono text-xs text-cyber-muted hover:text-cyber-green transition-colors">
                ← Giriş sayfasına dön
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && <div className="font-mono text-xs text-cyber-red border border-cyber-red/30 bg-cyber-red/5 rounded-cyber px-3 py-2">{error}</div>}
              <div>
                <label className="cyber-label">E-posta Adresi</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="cyber-input w-full mt-1"
                  placeholder="ornek@email.com"
                />
              </div>
              <button type="submit" disabled={loading} className="cyber-btn w-full">
                {loading ? 'GÖNDERİLİYOR...' : 'SIFIRLAMA BAĞLANTISI GÖNDER'}
              </button>
              <div className="text-center">
                <Link href="/login" className="font-mono text-[10px] text-cyber-muted hover:text-cyber-green transition-colors">
                  ← Giriş sayfasına dön
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
