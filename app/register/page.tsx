'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Input } from '@/frontend/components/ui/input'
import { Button } from '@/frontend/components/ui/button'

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm] = useState({ name: '', email: '', password: '', code: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  function set(key: string, value: string) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    const data = await res.json()
    setLoading(false)
    if (!res.ok) {
      setError(data.error || 'Kayıt başarısız.')
      return
    }
    setSuccess('Hesabınız oluşturuldu! Giriş yapabilirsiniz.')
    setTimeout(() => router.push('/login'), 2000)
  }

  return (
    <div className="min-h-screen bg-cyber-bg flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="font-mono text-cyber-green text-lg font-bold tracking-widest mb-1">EDU-X</div>
          <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest">// HESAP OLUŞTUR</div>
        </div>

        <div className="cyber-card p-6">
          {error && <div className="font-mono text-xs text-cyber-red border border-cyber-red/30 bg-cyber-red/5 rounded-cyber px-3 py-2 mb-4">{error}</div>}
          {success && <div className="font-mono text-xs text-cyber-green border border-cyber-green/30 bg-cyber-green/5 rounded-cyber px-3 py-2 mb-4">{success}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Ad Soyad *" value={form.name} onChange={(e) => set('name', e.target.value)} required placeholder="Adınız Soyadınız" />
            <Input label="E-posta *" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} required placeholder="ornek@email.com" />
            <Input label="Şifre *" type="password" value={form.password} onChange={(e) => set('password', e.target.value)} required placeholder="En az 8 karakter" minLength={8} />
            <div>
              <Input
                label="Doğrulama Kodu *"
                value={form.code}
                onChange={(e) => set('code', e.target.value)}
                required
                placeholder="6 haneli kod"
                maxLength={6}
              />
              <p className="font-mono text-[10px] text-cyber-muted mt-1">
                Başvurunuz onaylandıktan sonra e-postanıza 6 haneli kod gönderilir.
              </p>
            </div>
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? 'KAYDEDİLİYOR...' : 'KAYIT OL'}
            </Button>
          </form>

          <p className="text-center font-mono text-[10px] text-cyber-muted mt-4">
            Zaten hesabınız var mı?{' '}
            <Link href="/login" className="text-cyber-green hover:text-cyber-text transition-colors">Giriş Yap</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
