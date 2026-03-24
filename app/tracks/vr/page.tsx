import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'VR Career Track — Unity, Unreal ve WebXR ile İmmersive Ürün Geliştirme',
  description: '6 aylık VR/AR kariyer programı. Unity, Unreal Engine 5, WebXR ve Meta SDK. Kurumsal VR ürünleri geliştir, metaverse ekonomisinde yer al.',
  openGraph: {
    title: 'VR Career Track | EDU-X Academy',
    description: '6 ay · Orta/İleri · Unity, Unreal, WebXR. Immersive product development kariyeri için seçici program.',
  },
}

const modules = [
  { no: '01', title: 'XR Temelleri & Donanım Ekosistemine Giriş', desc: 'Meta Quest, HTC Vive, Apple Vision Pro ekosistemi. SDK kurulumu, emülatör ve deployment pipeline.' },
  { no: '02', title: 'Unity ile VR Uygulama Geliştirme', desc: 'C# scripting, XR Interaction Toolkit, fizik motoru, VR UI/UX tasarım prensipleri ve performans optimizasyonu.' },
  { no: '03', title: 'Unreal Engine & Photorealistik VR', desc: 'Blueprint visual scripting, Nanite/Lumen teknolojileri, VR için sinematik kalite görsel üretimi.' },
  { no: '04', title: 'WebXR & Tarayıcı Tabanlı AR/VR', desc: 'Three.js, Babylon.js, A-Frame ile cross-platform web deneyimleri. Spatial computing web standartları.' },
  { no: '05', title: 'Kurumsal VR Ürün Geliştirme', desc: 'Eğitim simülatörleri, sanal showroom, remote collaboration araçları. B2B satış döngüsü ve proje yönetimi.' },
  { no: '06', title: 'Kapstone Proje & Portfolyo', desc: 'Gerçek dünya senaryosu ile baştan sona VR ürün geliştirme. Mentör eşliğinde demo day sunumu.' },
]

const tools = ['Unity', 'Unreal Engine', 'WebXR', 'Blender', 'Meta SDK', 'OpenXR', 'C#', 'Three.js']

const outcomes = [
  'VR/AR uygulama geliştirici pozisyonuna başvurabilirsin',
  'Freelance XR proje portföyü oluşturabilirsin',
  'Kurumsal VR çözüm satabilirsin',
  'Metaverse startup kurabilirsin',
]

export default function VRTrackPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <Link href="/" className="font-mono text-[10px] text-cyber-muted hover:text-cyber-pink transition-colors uppercase tracking-widest mb-8 inline-block">
        ← Ana Sayfa
      </Link>

      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono text-[10px] uppercase tracking-widest border px-2 py-0.5 text-cyber-pink border-cyber-pink/50">VR</span>
          <span className="font-mono text-[10px] text-cyber-muted border border-cyber-border/40 px-2 py-0.5">Orta / İleri</span>
          <span className="font-mono text-[10px] text-cyber-muted border border-cyber-border/40 px-2 py-0.5">6 Ay</span>
        </div>
        <h1 className="font-mono text-3xl font-bold text-cyber-pink mb-2">VR Career Track</h1>
        <p className="font-mono text-sm text-cyber-muted mb-1">Immersive Product Development</p>
        <p className="font-mono text-sm text-cyber-pink/70">Metaverse ekonomisinin inşaatçısı ol.</p>
      </div>

      {/* Tools */}
      <div className="cyber-card mb-6">
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-3">// TEKNOLOJİ STACK</div>
        <div className="flex flex-wrap gap-2">
          {tools.map(tool => (
            <span key={tool} className="font-mono text-[10px] text-cyber-muted bg-cyber-bg-2 border border-cyber-border/40 px-2 py-1 rounded">
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* Modules */}
      <div className="cyber-card mb-6">
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-4">// MÜFREDAT</div>
        <div className="space-y-3">
          {modules.map(mod => (
            <div key={mod.no} className="flex gap-4 p-3 bg-cyber-bg-2/60 border border-cyber-border/20 rounded">
              <span className="font-mono text-xs font-bold shrink-0 text-cyber-pink opacity-60">{mod.no}</span>
              <div>
                <div className="font-mono text-xs font-bold text-cyber-text mb-1">{mod.title}</div>
                <div className="font-mono text-[10px] text-cyber-muted leading-relaxed">{mod.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Outcomes */}
      <div className="cyber-card mb-8">
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-3">// PROGRAM SONUNDA</div>
        <div className="space-y-2">
          {outcomes.map(o => (
            <div key={o} className="flex items-start gap-2">
              <span className="font-mono text-xs text-cyber-pink shrink-0">→</span>
              <span className="font-mono text-xs text-cyber-muted">{o}</span>
            </div>
          ))}
        </div>
      </div>

      <Link href="/application/apply" className="cyber-btn inline-block px-8 py-3 text-sm">
        BAŞVURUYU BAŞLAT →
      </Link>
    </div>
  )
}
