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
    <div className="min-h-screen bg-cyber-bg flex items-center justify-center px-4 py-12">
      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-gradient-to-b from-cyber-blue/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-sm relative">

        {/* Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="font-display text-2xl font-bold text-cyber-text">EDU-X</span>
            <span className="font-mono text-[9px] text-cyber-green bg-cyber-green/10 border border-cyber-green/25 px-2 py-0.5 rounded-full uppercase tracking-widest">
              Academy
            </span>
          </div>
          <p className="text-sm text-cyber-muted">Hesabınıza giriş yapın</p>
        </div>

        {/* Main card */}
        <div className="cyber-card p-6 mb-4">
          {error && (
            <div className="font-mono text-xs text-cyber-red border border-cyber-red/25 bg-cyber-red/5 rounded-lg px-3 py-2.5 mb-5">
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

          <div className="mt-5 flex flex-col gap-2 text-center">
            <p className="text-xs text-cyber-muted">
              Hesabınız yok mu?{' '}
              <Link href="/register" className="text-cyber-blue hover:text-cyber-text transition-colors font-medium">
                Kayıt Ol
              </Link>
            </p>
            <Link
              href="/reset-password"
              className="text-xs text-cyber-muted/60 hover:text-cyber-muted transition-colors"
            >
              Şifremi Unuttum
            </Link>
          </div>
        </div>

        {/* Demo accounts */}
        <div className="cyber-card p-4 space-y-2">
          <div className="font-mono text-[9px] text-cyber-muted/50 uppercase tracking-widest mb-3">
            // Demo Hesaplar
          </div>
          <button
            type="button"
            onClick={() => { setEmail('admin@edux.com'); setPassword('Admin123!') }}
            className="w-full text-left px-3 py-2.5 rounded-lg border border-cyber-border hover:border-cyber-blue/40 hover:bg-cyber-blue/5 transition-all duration-150 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-cyber-blue">Admin</span>
              <span className="font-mono text-[10px] text-cyber-muted/60 group-hover:text-cyber-muted transition-colors">
                admin@edux.com
              </span>
            </div>
          </button>
          <button
            type="button"
            onClick={() => { setEmail('student@edux.com'); setPassword('Student123!') }}
            className="w-full text-left px-3 py-2.5 rounded-lg border border-cyber-border hover:border-cyber-green/40 hover:bg-cyber-green/5 transition-all duration-150 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-cyber-green">Öğrenci</span>
              <span className="font-mono text-[10px] text-cyber-muted/60 group-hover:text-cyber-muted transition-colors">
                student@edux.com
              </span>
            </div>
          </button>
        </div>

      </div>
    </div>
  )
}
