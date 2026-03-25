'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const res = await signIn('credentials', { email, password, redirect: false })
    setLoading(false)
    if (res?.error) { setError('E-posta veya şifre hatalı.'); return }
    router.push('/student/dashboard')
  }

  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-6 selection:bg-primary/30">

      {/* Atmospheric blobs */}
      <div className="fixed -bottom-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -z-10" />
      <div className="fixed top-24 -right-24 w-64 h-64 bg-secondary/5 rounded-full blur-[100px] -z-10" />

      {/* Fixed brand bar */}
      <div className="fixed top-0 left-0 w-full h-20 flex items-center px-12 z-50">
        <Link href="/" className="text-2xl font-headline font-bold lowercase tracking-tight text-on-surface hover:opacity-80 transition-opacity">
          edu-x academy
        </Link>
      </div>

      <main className="w-full max-w-[480px] flex flex-col items-center mt-10">

        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="font-headline text-5xl font-bold tracking-tight text-on-surface mb-3 lowercase">
            welcome back
          </h1>
          <p className="font-body text-on-surface-variant opacity-80">
            Continue your curated learning journey.
          </p>
        </div>

        {/* Login card */}
        <div
          className="w-full rounded-xl p-10 shadow-[0_64px_64px_rgba(0,0,0,0.4)] border border-outline-variant/10"
          style={{ background: 'rgba(37,41,59,0.4)', backdropFilter: 'blur(12px)', borderTop: '1px solid rgba(65,71,81,0.2)' }}
        >
          {error && (
            <div className="font-label text-xs text-error border border-error/20 bg-error/5 rounded-lg px-4 py-3 mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div className="space-y-2">
              <label className="font-label text-[10px] uppercase tracking-widest text-primary/70 ml-1 block">
                kurumsal e-posta
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center text-outline pointer-events-none group-focus-within:text-primary transition-colors">
                  <span className="material-symbols-outlined text-xl">alternate_email</span>
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="isim@edu-x.academy"
                  required
                  autoComplete="email"
                  className="w-full bg-surface-container-lowest border-b border-outline/20 focus:border-secondary transition-all duration-300 py-4 pl-12 pr-4 rounded-lg outline-none text-on-surface placeholder:text-outline/40 font-body text-sm"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <div className="flex justify-between items-end px-1">
                <label className="font-label text-[10px] uppercase tracking-widest text-primary/70">
                  erişim şifresi
                </label>
                <Link href="/reset-password" className="font-label text-[9px] uppercase tracking-widest text-outline hover:text-primary transition-colors">
                  unuttum?
                </Link>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center text-outline pointer-events-none group-focus-within:text-primary transition-colors">
                  <span className="material-symbols-outlined text-xl">lock</span>
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  autoComplete="current-password"
                  className="w-full bg-surface-container-lowest border-b border-outline/20 focus:border-secondary transition-all duration-300 py-4 pl-12 pr-4 rounded-lg outline-none text-on-surface placeholder:text-outline/40 font-body text-sm"
                />
              </div>
            </div>

            {/* CTA */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-primary to-primary-container py-4 rounded-full text-on-primary font-headline font-bold text-lg hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_8px_24px_rgba(77,147,229,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'doğrulanıyor...' : 'giriş yap'}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-outline-variant/10 flex flex-col items-center">
            <span className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-4">
              güvenli kurumsal giriş
            </span>
            <p className="font-body text-sm text-on-surface-variant">
              Hesabınız yok mu?{' '}
              <Link href="/register" className="text-primary hover:text-primary-fixed transition-colors font-semibold">
                Kayıt Ol
              </Link>
            </p>
          </div>
        </div>

        {/* Demo accounts */}
        <section className="mt-12 w-full">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="h-[1px] w-12 bg-outline-variant/30" />
            <h2 className="font-label text-[10px] uppercase tracking-[0.2em] text-tertiary">Sandbox Ortamı</h2>
            <div className="h-[1px] w-12 bg-outline-variant/30" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => { setEmail('admin@edux.com'); setPassword('Admin123!') }}
              className="p-4 rounded-lg bg-surface-container-low border border-outline-variant/10 hover:border-tertiary/30 transition-all cursor-pointer group text-left"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-label text-[9px] text-tertiary/80 uppercase tracking-widest">Premium Curator</span>
                <span className="material-symbols-outlined text-sm text-tertiary opacity-0 group-hover:opacity-100 transition-opacity">login</span>
              </div>
              <p className="font-body text-sm font-semibold text-on-surface">admin@edux.com</p>
              <p className="font-label text-[10px] text-outline mt-1">Admin123!</p>
            </button>

            <button
              type="button"
              onClick={() => { setEmail('student@edux.com'); setPassword('Student123!') }}
              className="p-4 rounded-lg bg-surface-container-low border border-outline-variant/10 hover:border-secondary/30 transition-all cursor-pointer group text-left"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-label text-[9px] text-secondary/80 uppercase tracking-widest">Scholar Access</span>
                <span className="material-symbols-outlined text-sm text-secondary opacity-0 group-hover:opacity-100 transition-opacity">login</span>
              </div>
              <p className="font-body text-sm font-semibold text-on-surface">student@edux.com</p>
              <p className="font-label text-[10px] text-outline mt-1">Student123!</p>
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 text-center">
          <p className="font-label text-[9px] text-outline uppercase tracking-widest">
            © {new Date().getFullYear()} EDU-X global academy system. tüm hakları saklıdır.
          </p>
          <div className="flex justify-center space-x-6 mt-4">
            <Link href="/privacy" className="font-label text-[9px] text-outline/50 hover:text-on-surface transition-colors">Gizlilik</Link>
            <Link href="/terms" className="font-label text-[9px] text-outline/50 hover:text-on-surface transition-colors">Kullanım Şartları</Link>
            <Link href="/contact" className="font-label text-[9px] text-outline/50 hover:text-on-surface transition-colors">İletişim</Link>
          </div>
        </footer>

      </main>
    </div>
  )
}
