import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'
import { auth } from '@/backend/auth'
import Link from 'next/link'
import Image from 'next/image'
import { signOut } from '@/backend/auth'
import { ThemeProvider } from '@/frontend/components/theme-provider'
import { ThemeToggle } from '@/frontend/components/theme-toggle'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://edux.com'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'EDU-X Academy — VR, AI ve İleri Kodlama Eğitimleri',
    template: '%s | EDU-X Academy',
  },
  description: 'Türkiye\'nin en seçici dijital eğitim platformu. VR Career Track, AI Business Systems ve Elite Coding Lab ile kariyerinizde seviye atlayın.',
  keywords: ['VR eğitim', 'AI kursu', 'kodlama bootcamp', 'online eğitim', 'Unity', 'LangChain', 'TypeScript', 'EDU-X'],
  authors: [{ name: 'EDU-X Academy' }],
  creator: 'EDU-X Academy',
  publisher: 'EDU-X Academy',
  manifest: '/manifest.json',
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: BASE_URL,
    siteName: 'EDU-X Academy',
    title: 'EDU-X Academy — VR, AI ve İleri Kodlama Eğitimleri',
    description: 'Seçici başvuru, küçük kohortlar, proje bazlı öğrenme. VR, AI ve ileri yazılım mühendisliğinde üç kariyer track.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'EDU-X Academy' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EDU-X Academy — VR, AI ve İleri Kodlama',
    description: 'Seçici başvuru, küçük kohortlar, proje bazlı öğrenme.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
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
  themeColor: '#4A90E2',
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
    <html lang="tr" suppressHydrationWarning>
      <body>
      <ThemeProvider>
        {/* Navbar */}
        <nav className="border-b border-cyber-border bg-cyber-bg-2/90 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 hover:opacity-85 transition-opacity group">
              <Image src="/logo-edux.svg" alt="EDU-X Academy" width={130} height={34} priority />
            </Link>

            {/* Nav actions */}
            <div className="flex items-center gap-1">
              <ThemeToggle />

              {session ? (
                <>
                  {session.user.role === 'ADMIN' && (
                    <Link
                      href="/admin/dashboard"
                      className="px-3 py-1.5 text-sm text-cyber-muted hover:text-cyber-blue transition-colors rounded-lg hover:bg-cyber-blue/8"
                    >
                      Admin Panel
                    </Link>
                  )}
                  <Link
                    href="/student/dashboard"
                    className="px-3 py-1.5 text-sm text-cyber-muted hover:text-cyber-text transition-colors rounded-lg hover:bg-cyber-card"
                  >
                    Dashboard
                  </Link>
                  <form action={async () => {
                    'use server'
                    await signOut({ redirectTo: '/' })
                  }}>
                    <button className="px-3 py-1.5 text-sm text-cyber-muted hover:text-cyber-red transition-colors rounded-lg hover:bg-cyber-red/8">
                      Çıkış
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <Link
                    href="/application/apply"
                    className="px-3 py-1.5 text-sm text-cyber-muted hover:text-cyber-text transition-colors rounded-lg hover:bg-cyber-card"
                  >
                    Başvur
                  </Link>
                  <Link href="/login" className="cyber-btn text-[11px] px-4 py-2 ml-1">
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

        {/* Footer */}
        <footer className="border-t border-cyber-border bg-cyber-bg-2/50 mt-auto">
          <div className="max-w-5xl mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              {/* Brand */}
              <div className="flex flex-col items-center md:items-start gap-1">
                <span className="font-display text-sm font-bold text-cyber-text tracking-wide">EDU-X Academy</span>
                <span className="text-xs text-cyber-muted/60">
                  © {new Date().getFullYear()} · Tüm hakları saklıdır.
                </span>
              </div>

              {/* Links */}
              <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 justify-center">
                {[
                  { href: '/about',   label: 'Hakkımızda' },
                  { href: '/contact', label: 'İletişim' },
                  { href: '/terms',   label: 'Kullanım Koşulları' },
                  { href: '/privacy', label: 'Gizlilik' },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-xs text-cyber-muted/60 hover:text-cyber-blue transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </footer>

        <Analytics />
      </ThemeProvider>
      </body>
    </html>
  )
}
