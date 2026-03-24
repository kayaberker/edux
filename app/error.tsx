'use client'
import Link from 'next/link'

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="min-h-screen bg-cyber-bg flex flex-col items-center justify-center text-center px-4">
      <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-4">// SİSTEM HATASI</div>
      <div className="font-mono text-8xl font-bold text-cyber-red mb-4 opacity-50">500</div>
      <h1 className="font-mono text-xl font-bold text-cyber-text mb-2">Beklenmeyen Hata</h1>
      <p className="font-mono text-xs text-cyber-muted mb-8">Sistem hatası oluştu. Lütfen tekrar deneyin.</p>
      <div className="flex gap-3">
        <button onClick={reset} className="cyber-btn text-xs px-6 py-2">
          TEKRAR DENE
        </button>
        <Link href="/" className="cyber-btn-blue text-xs px-6 py-2">
          ANASAYFA
        </Link>
      </div>
    </div>
  )
}
