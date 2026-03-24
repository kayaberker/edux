import Link from 'next/link'

const tracks = [
  {
    key: 'VR',
    href: '/tracks/vr',
    title: 'VR Career Track',
    subtitle: 'Immersive Product Development',
    desc: 'Unity, Unreal ve WebXR ile metaverse ve kurumsal VR ürünleri geliştirin. Sektörün aradığı uzman olun.',
    color: 'text-cyber-pink',
    border: 'hover:border-cyber-pink/50',
    glow: 'hover:shadow-cyber-pink',
  },
  {
    key: 'AI',
    href: '/tracks/ai',
    title: 'AI Business Systems',
    subtitle: 'Otomasyon & AI Entegrasyonu',
    desc: 'LLM, RAG ve AI pipeline mimarileriyle iş süreçlerini dönüştürün. Gerçek değer yaratın.',
    color: 'text-cyber-blue',
    border: 'hover:border-cyber-blue/50',
    glow: 'hover:shadow-cyber-blue',
  },
  {
    key: 'CODE',
    href: '/tracks/code',
    title: 'Elite Coding Lab',
    subtitle: 'Advanced Architecture & Production',
    desc: 'Distributed systems, performance engineering ve production-grade kod yazım pratiğiyle zirveye çıkın.',
    color: 'text-cyber-green',
    border: 'hover:border-cyber-green/50',
    glow: 'hover:shadow-cyber-green',
  },
]

const badges = [
  '7/24 AI Mentor',
  'Vimeo Altyapısı',
  'Seçici Kabul',
  'Elite Program',
  'Sertifika',
]

export default function HomePage() {
  return (
    <>
      <div className="max-w-5xl mx-auto px-4 py-16">
        {/* Hero */}
        <div className="text-center mb-16">
          <div className="font-mono text-[11px] text-cyber-green/70 uppercase tracking-[0.3em] mb-4">
            // NEXT-GEN EDU PLATFORM
          </div>
          <h1 className="text-4xl md:text-5xl font-mono font-bold text-cyber-text mb-4 leading-tight">
            VR, AI ve İleri Kodlama ile
            <br />
            <span className="text-cyber-green">Kariyerinizde Seviye Atlayın</span>
          </h1>
          <p className="font-mono text-sm text-cyber-muted max-w-2xl mx-auto mb-10 leading-relaxed">
            Seçici başvuru süreci, banka transferi ile ödeme ve Vimeo altyapısı üzerinde
            yüksek kaliteli ders içerikleri. Sadece en kararlı öğrenciler için.
          </p>
          <Link
            href="/application/apply"
            className="cyber-btn inline-block px-8 py-3 text-sm"
          >
            BAŞVURUYU BAŞLAT →
          </Link>
        </div>

        {/* How it works */}
        <div className="cyber-card p-5 mb-10 font-mono text-xs text-cyber-muted leading-relaxed">
          <span className="text-cyber-green font-bold">// NASIL ÇALIŞIR?</span>
          {' '}Başvurunuzu doldurursunuz → Ekibimiz değerlendirme yapar → Onay durumunda banka
          transfer bilgileri e-posta ile iletilir → Ödemenizi gerçekleştirip dekontu yüklediğinizde
          kurs erişimi aktif olur.
        </div>

        {/* Track cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {tracks.map((track) => (
            <div
              key={track.key}
              className={`cyber-card p-5 transition-all duration-300 flex flex-col ${track.border} ${track.glow}`}
            >
              <span className={`font-mono text-[10px] uppercase tracking-widest border px-2 py-0.5 ${track.color} border-current opacity-70 self-start`}>
                {track.key}
              </span>
              <h2 className={`font-mono text-sm font-bold mt-3 mb-1 ${track.color}`}>{track.title}</h2>
              <p className="font-mono text-[10px] text-cyber-green/60 mb-2">{track.subtitle}</p>
              <p className="font-mono text-[10px] text-cyber-muted leading-relaxed flex-1">{track.desc}</p>
              <Link
                href={track.href}
                className={`mt-4 font-mono text-[10px] border px-3 py-1.5 self-start transition-colors ${track.color} border-current opacity-70 hover:opacity-100`}
              >
                Detayları Gör →
              </Link>
            </div>
          ))}
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-3 justify-center mb-8">
          {badges.map((b) => (
            <span
              key={b}
              className="font-mono text-[10px] text-cyber-muted border border-cyber-border px-3 py-1.5 uppercase tracking-widest hover:border-cyber-green/40 hover:text-cyber-text transition-colors"
            >
              {b}
            </span>
          ))}
        </div>

        {/* CTA bottom */}
        <div className="text-center">
          <div className="font-mono text-[10px] text-cyber-muted/50 uppercase tracking-widest">
            Sınırlı kontenjan · Erken başvur
          </div>
        </div>
      </div>
    </>
  )
}
