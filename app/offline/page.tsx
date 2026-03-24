'use client'

export default function OfflinePage() {
  return (
    <div className="min-h-screen bg-cyber-bg flex items-center justify-center p-6">
      <div className="text-center space-y-4">
        <div className="font-mono text-6xl text-cyber-green">📡</div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest">// BAĞLANTI YOK</div>
        <h1 className="font-mono text-2xl font-bold text-cyber-text">Çevrimdışısın</h1>
        <p className="font-mono text-xs text-cyber-muted max-w-sm">
          İnternet bağlantısı bulunamadı. Bağlantın geri geldiğinde otomatik olarak devam edeceksin.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="cyber-btn text-xs px-6 py-2"
        >
          Tekrar Dene
        </button>
      </div>
    </div>
  )
}
