import Link from 'next/link'

const tracks = [
  {
    key: 'VR',
    href: '/tracks/vr',
    title: 'VR Career Track',
    subtitle: 'Immersive Product Development',
    desc: 'Unity, Unreal ve WebXR ile metaverse ve kurumsal VR ürünleri geliştirin. Sektörün aradığı uzman olun.',
    accentColor: 'text-cyber-pink',
    barClass: 'from-cyber-pink/70 via-cyber-pink/30 to-transparent',
    dotClass: 'bg-cyber-pink',
    badgeClass: 'text-cyber-pink border-cyber-pink/30 bg-cyber-pink/8',
  },
  {
    key: 'AI',
    href: '/tracks/ai',
    title: 'AI Business Systems',
    subtitle: 'Otomasyon & AI Entegrasyonu',
    desc: 'LLM, RAG ve AI pipeline mimarileriyle iş süreçlerini dönüştürün. Gerçek değer yaratın.',
    accentColor: 'text-cyber-blue',
    barClass: 'from-cyber-blue/70 via-cyber-blue/30 to-transparent',
    dotClass: 'bg-cyber-blue',
    badgeClass: 'text-cyber-blue border-cyber-blue/30 bg-cyber-blue/8',
  },
  {
    key: 'CODE',
    href: '/tracks/code',
    title: 'Elite Coding Lab',
    subtitle: 'Advanced Architecture & Production',
    desc: 'Distributed systems, performance engineering ve production-grade kod yazım pratiğiyle zirveye çıkın.',
    accentColor: 'text-cyber-green',
    barClass: 'from-cyber-green/70 via-cyber-green/30 to-transparent',
    dotClass: 'bg-cyber-green',
    badgeClass: 'text-cyber-green border-cyber-green/30 bg-cyber-green/8',
  },
]

const steps = [
  'Başvurunuzu doldurun',
  'Ekibimiz değerlendirir',
  'Banka transfer bilgileri iletilir',
  'Dekontu yükleyin, erişim aktif olsun',
]

const features = [
  '7/24 AI Mentor',
  'Vimeo Altyapısı',
  'Seçici Kabul',
  'Küçük Kohortlar',
  'Sertifika',
  'Proje Bazlı',
]

export default function HomePage() {
  return (
    <div className="max-w-5xl mx-auto px-4">

      {/* ── Hero ── */}
      <section className="pt-20 pb-16 text-center relative">
        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-b from-cyber-blue/6 to-transparent rounded-full blur-3xl" />
        </div>

        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2 bg-cyber-blue/8 border border-cyber-blue/20 rounded-full px-4 py-1.5 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-pulse-soft inline-block" />
          <span className="font-mono text-[10px] text-cyber-blue uppercase tracking-widest">
            Next-Gen Edu Platform
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-display text-5xl md:text-6xl font-bold leading-[1.1] mb-5 text-cyber-text">
          Kariyerinizde
          <br />
          <span className="gradient-text">Seviye Atlayın.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-cyber-muted text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          VR, yapay zeka ve ileri kodlama alanlarında seçici kohortlar.
          Proje bazlı öğrenme, uzman mentorluk, gerçek kariyer çıktıları.
        </p>

        <Link href="/application/apply" className="cyber-btn px-8 py-3 text-sm">
          Başvuruyu Başlat →
        </Link>
      </section>

      {/* ── How it works ── */}
      <section className="mb-12">
        <div className="cyber-card p-6">
          <div className="font-mono text-[10px] text-cyber-blue/70 uppercase tracking-widest mb-5">
            // Nasıl Çalışır?
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {steps.map((step, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="font-mono text-[11px] font-bold text-cyber-green/60 mt-0.5 shrink-0 w-5">
                  0{i + 1}
                </span>
                <span className="text-sm text-cyber-muted leading-snug">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Track cards ── */}
      <section className="mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {tracks.map((track) => (
            <Link
              key={track.key}
              href={track.href}
              className="cyber-card-glow p-6 flex flex-col group cursor-pointer"
            >
              {/* Gradient top bar */}
              <div className={`h-0.5 w-full rounded-full bg-gradient-to-r ${track.barClass} mb-5`} />

              {/* Badge */}
              <span className={`font-mono text-[10px] uppercase tracking-widest border px-2.5 py-0.5 rounded-full self-start mb-4 ${track.badgeClass}`}>
                {track.key}
              </span>

              <h2 className={`text-sm font-bold mb-1 ${track.accentColor}`}>
                {track.title}
              </h2>
              <p className="text-[11px] text-cyber-muted/70 mb-3 font-mono">{track.subtitle}</p>
              <p className="text-[12px] text-cyber-muted leading-relaxed flex-1">{track.desc}</p>

              <span className={`mt-5 font-mono text-[10px] uppercase tracking-widest flex items-center gap-1 group-hover:gap-2 transition-all duration-200 ${track.accentColor}`}>
                Detayları Gör <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Feature pills ── */}
      <section className="mb-16">
        <div className="flex flex-wrap gap-2.5 justify-center">
          {features.map((f) => (
            <span
              key={f}
              className="font-mono text-[10px] text-cyber-muted border border-cyber-border px-4 py-2 rounded-full uppercase tracking-widest hover:border-cyber-blue/40 hover:text-cyber-blue transition-colors"
            >
              {f}
            </span>
          ))}
        </div>
        <p className="text-center text-[11px] text-cyber-muted/40 font-mono uppercase tracking-widest mt-6">
          Sınırlı kontenjan · Erken başvur
        </p>
      </section>

    </div>
  )
}
