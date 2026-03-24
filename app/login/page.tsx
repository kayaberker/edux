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
      setError('E-posta veya sifre hatali.')
      return
    }

    router.push('/student/dashboard')
  }

  return (
    <div className="max-w-sm mx-auto px-4 py-16">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-text mb-1">Giris Yap</h1>
        <p className="text-text-muted text-sm">EDU-X hesabiniza erisin</p>
      </div>

      <div className="bg-card border border-card-border rounded-card p-6">
        {error && (
          <div className="bg-error-bg border border-error-border text-error-text text-sm rounded-lg px-4 py-3 mb-4">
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
            label="Sifre"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            autoComplete="current-password"
          />
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? 'Giris yapiliyor...' : 'Giris Yap'}
          </Button>
        </form>

        <p className="text-center text-xs text-text-muted mt-4">
          Hesabiniz yok mu?{' '}
          <Link href="/register" className="text-accent hover:underline">
            Kayit Ol
          </Link>
        </p>
        <div className="text-center mt-2">
          <Link href="/reset-password" className="font-mono text-[10px] text-cyber-muted hover:text-cyber-green transition-colors">
            Şifremi Unuttum
          </Link>
        </div>
      </div>
    </div>
  )
}
