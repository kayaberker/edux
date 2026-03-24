'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Input } from '@/frontend/components/ui/input'
import { Button } from '@/frontend/components/ui/button'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const res = await signIn('credentials', {
      email,
      password,
      redirect: false,
    })

    setLoading(false)

    if (res?.error) {
      setError('E-posta veya şifre hatalı.')
      return
    }

    router.push('/student/dashboard')
  }

  return (
    <div className="min-h-screen bg-cyber-bg flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="font-mono text-cyber-green text-lg font-bold tracking-widest mb-1">EDU-X</div>
          <h1 className="text-xl font-mono font-bold text-cyber-text mb-1">Giriş Yap</h1>
          <p className="font-mono text-xs text-cyber-muted">EDU-X hesabınıza erişin</p>
        </div>

        <div className="cyber-card p-6">
          {error && (
            <div className="font-mono text-xs text-cyber-red border border-cyber-red/30 bg-cyber-red/5 rounded-cyber px-3 py-2 mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="E-posta"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ornek@email.com"
              required
              autoComplete="email"
            />
            <Input
              label="Şifre"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              autoComplete="current-password"
            />
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? 'GİRİŞ YAPILIYOR...' : 'GİRİŞ YAP'}
            </Button>
          </form>

          <p className="text-center font-mono text-[10px] text-cyber-muted mt-4">
            Hesabınız yok mu?{' '}
            <Link href="/register" className="text-cyber-green hover:text-cyber-text transition-colors">
              Kayıt Ol
            </Link>
          </p>
          <p className="text-center font-mono text-[10px] text-cyber-muted mt-2">
            <Link href="/reset-password" className="hover:text-cyber-text transition-colors">
              Şifremi Unuttum
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
