'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Input } from '@/frontend/components/ui/input'
import { Button } from '@/frontend/components/ui/button'

export default function ResetPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const res = await fetch('/api/auth/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })
    setLoading(false)
    if (res.ok) {
      setSent(true)
    } else {
      setError('Bir hata oluştu. Lütfen tekrar deneyin.')
    }
  }

  return (
    <div className="min-h-screen bg-cyber-bg flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="font-mono text-cyber-green text-lg font-bold tracking-widest mb-1">EDU-X</div>
          <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest">// ŞİFRE SIFIRLAMA</div>
        </div>

        <div className="cyber-card p-6">
          {sent ? (
            <div className="text-center space-y-4">
              <div className="font-mono text-xs text-cyber-green border border-cyber-green/30 bg-cyber-green/5 rounded-cyber px-3 py-3">
                E-posta adresinize sıfırlama linki gönderildi. Lütfen gelen kutunuzu kontrol edin.
              </div>
              <Link href="/login" className="font-mono text-xs text-cyber-muted hover:text-cyber-text transition-colors">
                ← Giriş sayfasına dön
              </Link>
            </div>
          ) : (
            <>
              {error && (
                <div className="font-mono text-xs text-cyber-red border border-cyber-red/30 bg-cyber-red/5 rounded-cyber px-3 py-2 mb-4">
                  {error}
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  label="E-posta Adresi"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="ornek@email.com"
                  required
                  autoComplete="email"
                />
                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? 'GÖNDERİLİYOR...' : 'SIFIRLAMA LİNKİ GÖNDER'}
                </Button>
              </form>
              <p className="text-center font-mono text-[10px] text-cyber-muted mt-4">
                <Link href="/login" className="hover:text-cyber-text transition-colors">
                  ← Giriş sayfasına dön
                </Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
