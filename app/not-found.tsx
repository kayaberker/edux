import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-cyber-bg flex flex-col items-center justify-center text-center px-4">
      <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-4">// HATA</div>
      <div className="font-mono text-8xl font-bold text-cyber-green mb-4 opacity-50">404</div>
      <h1 className="font-mono text-xl font-bold text-cyber-text mb-2">Sayfa Bulunamadı</h1>
      <p className="font-mono text-xs text-cyber-muted mb-8">Aradığınız sayfa mevcut değil.</p>
      <Link href="/" className="cyber-btn text-xs px-6 py-2">
        ANASAYFAYA DÖN
      </Link>
    </div>
  )
}
