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
    <html lang="tr" suppressHydrationWarning>
      <body>
      <ThemeProvider>
        <nav className="border-b border-cyber-border bg-cyber-bg-2/90 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
            <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
              <Image src="/logo-edux.svg" alt="EDU-X Academy" width={135} height={36} priority />
            </Link>

            <div className="flex items-center gap-4">
              <ThemeToggle />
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

        <footer className="border-t border-cyber-border bg-cyber-bg-2/50 mt-auto">
          <div className="max-w-5xl mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="font-mono text-[10px] text-cyber-muted/50 uppercase tracking-widest">
                © {new Date().getFullYear()} EDU-X Academy · Tüm hakları saklıdır.
              </div>
              <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 justify-center">
                {[
                  { href: '/about', label: 'Hakkımızda' },
                  { href: '/contact', label: 'İletişim' },
                  { href: '/terms', label: 'Kullanım Koşulları' },
                  { href: '/privacy', label: 'Gizlilik Sözleşmesi' },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="font-mono text-[10px] text-cyber-muted/60 hover:text-cyber-green transition-colors uppercase tracking-widest"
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
