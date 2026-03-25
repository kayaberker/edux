import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'
import { auth } from '@/backend/auth'
import Link from 'next/link'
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
    description: 'Seçici başvuru, küçük kohortlar, proje bazlı öğrenme.',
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
  themeColor: '#a4c9ff',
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
        <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 h-20 bg-surface border-b border-outline-variant/15 backdrop-blur-md">
          {/* Brand */}
          <Link href="/" className="text-2xl font-headline font-bold lowercase tracking-tight text-on-surface hover:opacity-80 transition-opacity">
            edu-x academy
          </Link>

          {/* Center links */}
          <div className="hidden md:flex items-center space-x-10">
            <Link href="/tracks/ai" className="font-label text-[0.6875rem] uppercase tracking-wider text-on-surface/60 hover:text-primary transition-colors">
              Kurslar
            </Link>
            <Link href="/application/apply" className="font-label text-[0.6875rem] uppercase tracking-wider text-on-surface/60 hover:text-primary transition-colors">
              Başvur
            </Link>
            <Link href="/about" className="font-label text-[0.6875rem] uppercase tracking-wider text-on-surface/60 hover:text-primary transition-colors">
              Hakkımızda
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-5">
            <ThemeToggle />

            {session ? (
              <>
                {session.user.role === 'ADMIN' && (
                  <Link href="/admin/dashboard" className="font-label text-[0.6875rem] uppercase tracking-widest text-on-surface/60 hover:text-primary transition-colors">
                    Admin
                  </Link>
                )}
                <Link href="/student/dashboard" className="font-label text-[0.6875rem] uppercase tracking-widest text-on-surface/60 hover:text-primary transition-colors">
                  Dashboard
                </Link>
                <form action={async () => {
                  'use server'
                  await signOut({ redirectTo: '/' })
                }}>
                  <button className="font-label text-[0.6875rem] uppercase tracking-widest text-on-surface/60 hover:text-error transition-colors">
                    Çıkış
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login" className="font-label text-[0.6875rem] uppercase tracking-widest text-on-surface/60 hover:text-primary transition-colors">
                  Giriş
                </Link>
                <Link
                  href="/application/apply"
                  className="bg-gradient-to-r from-primary to-primary-container text-on-primary-container px-6 py-2.5 rounded-full font-headline font-bold text-sm hover:brightness-110 active:scale-95 transition-all shadow-[0_8px_24px_rgba(164,201,255,0.2)]"
                >
                  Başvur
                </Link>
              </>
            )}
          </div>
        </nav>

        <main className="pt-20 min-h-[calc(100vh-80px)]">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-surface-container-lowest border-t border-outline-variant/10 py-20 px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-1">
              <div className="text-xl font-headline font-bold mb-4 text-on-surface">EDU-X</div>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                Teknoloji dünyasının kürasyonlu eğitim platformu.
              </p>
              <div className="flex gap-3">
                <a href="#" className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center hover:text-primary transition-colors text-on-surface/50">
                  <span className="material-symbols-outlined" style={{fontSize: '1rem'}}>public</span>
                </a>
                <a href="#" className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center hover:text-primary transition-colors text-on-surface/50">
                  <span className="material-symbols-outlined" style={{fontSize: '1rem'}}>alternate_email</span>
                </a>
              </div>
            </div>

            <div>
              <h5 className="font-label text-xs uppercase tracking-widest text-on-surface mb-6">Platform</h5>
              <ul className="space-y-4 text-sm text-on-surface-variant">
                {[{h:'/tracks/ai', l:'Eğitimler'},{h:'/tracks/vr', l:'Projeler'},{h:'/application/apply', l:'Başvuru'}].map(({h,l}) => (
                  <li key={h}><Link href={h} className="hover:text-primary transition-colors">{l}</Link></li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="font-label text-xs uppercase tracking-widest text-on-surface mb-6">Kurumsal</h5>
              <ul className="space-y-4 text-sm text-on-surface-variant">
                {[{h:'/about', l:'Hakkımızda'},{h:'/contact', l:'İletişim'},{h:'#', l:'Blog'}].map(({h,l}) => (
                  <li key={l}><Link href={h} className="hover:text-primary transition-colors">{l}</Link></li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="font-label text-xs uppercase tracking-widest text-on-surface mb-6">Yasal</h5>
              <ul className="space-y-4 text-sm text-on-surface-variant">
                {[{h:'/privacy', l:'Gizlilik'},{h:'/terms', l:'Kullanım Şartları'},{h:'#', l:'KVKK'}].map(({h,l}) => (
                  <li key={l}><Link href={h} className="hover:text-primary transition-colors">{l}</Link></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs font-label text-on-surface-variant/50">
              © {new Date().getFullYear()} EDU-X Academy. Tüm hakları saklıdır.
            </p>
            <div className="flex gap-8">
              <span className="text-[10px] font-label text-on-surface-variant/40 uppercase tracking-widest">Built with precision</span>
              <span className="text-[10px] font-label text-on-surface-variant/40 uppercase tracking-widest">v2.0.0</span>
            </div>
          </div>
        </footer>

        <Analytics />
      </ThemeProvider>
      </body>
    </html>
  )
}
