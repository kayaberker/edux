import type { Metadata, Viewport } from 'next'
import './globals.css'
import { auth } from '@/backend/auth'
import Link from 'next/link'
import Image from 'next/image'
import { signOut } from '@/backend/auth'

export const metadata: Metadata = {
  title: 'EDU-X Academy',
  description: 'VR, AI ve Ileri Kodlama ile kariyerinizi gelistirin.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'EDU-X Academy',
  },
  icons: {
    icon: '/icons/icon.svg',
    apple: '/icons/icon-192.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#00ff9d',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  return (
    <html lang="tr">
      <body>
        <nav className="border-b border-cyber-border bg-cyber-bg-2/90 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Image src="/logo-edux.svg" alt="EDU-X" width={32} height={32} />
              <span className="font-mono font-bold text-cyber-green text-sm tracking-widest">EDU-X</span>
            </Link>

            <div className="flex items-center gap-4">
              {session ? (
                <>
                  {session.user.role === 'ADMIN' && (
                    <Link href="/admin/dashboard" className="font-mono text-[10px] text-cyber-muted hover:text-cyber-green uppercase tracking-widest transition-colors">
                      Admin Panel
                    </Link>
                  )}
                  <Link href="/student/dashboard" className="font-mono text-[10px] text-cyber-muted hover:text-cyber-text uppercase tracking-widest transition-colors">
                    Dashboard
                  </Link>
                  <form action={async () => {
                    'use server'
                    await signOut({ redirectTo: '/' })
                  }}>
                    <button className="font-mono text-[10px] text-cyber-muted hover:text-cyber-red uppercase tracking-widest transition-colors">
                      Çıkış
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <Link href="/application/apply" className="font-mono text-[10px] text-cyber-muted hover:text-cyber-text uppercase tracking-widest transition-colors">
                    Başvur
                  </Link>
                  <Link href="/login" className="cyber-btn text-[10px] px-3 py-1.5">
                    Giriş Yap
                  </Link>
                </>
              )}
            </div>
          </div>
        </nav>

        <main className="min-h-[calc(100vh-56px)]">
          {children}
        </main>
      </body>
    </html>
  )
}
