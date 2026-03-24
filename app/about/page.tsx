import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Hakkımızda',
  description: 'EDU-X Academy hakkında — misyonumuz, vizyonumuz ve eğitim felsefemiz.',
}

const team = [
  {
    name: 'Ahmet Kaya',
    role: 'Kurucu & Baş Eğitmen',
    bio: '10+ yıl VR/AR ve yazılım mimarisi deneyimi. Meta, Valve ve yerli startup ekosisteminde görev almış.',
    tag: 'VR · Architecture',
    color: 'text-cyber-pink border-cyber-pink/30',
  },
  {
    name: 'Selin Çelik',
    role: 'AI Track Direktörü',
    bio: 'NLP ve LLM alanında doktora. LangChain core contributor. Kurumsal AI danışmanlığı alanında 50+ proje.',
    tag: 'AI · LLM · NLP',
    color: 'text-cyber-blue border-cyber-blue/30',
  },
  {
    name: 'Berk Yılmaz',
    role: 'Engineering Lead',
    bio: 'Distributed systems ve performance engineering uzmanı. FAANG deneyimi, açık kaynak katkıcısı.',
    tag: 'Backend · Systems',
    color: 'text-cyber-green border-cyber-green/30',
  },
]

const values = [
  {
    title: 'Seçici Kabul',
    desc: 'Her öğrenci için değil — kararlı, hedefli ve öğrenmeye hazır olanlar için tasarlandık. Küçük kohortlar, yüksek kalite.',
    icon: '◈',
  },
  {
    title: 'Proje Bazlı Öğrenme',
    desc: 'Slayt yerine üretim. Her ders gerçek dünya senaryolarına dayanır. Kurs sonunda portfolyonuz hazır olur.',
    icon: '◉',
  },
  {
    title: 'Endüstri Bağlantısı',
    desc: 'Eğitmenlerimiz hâlâ sektörde aktif. Öğrendiğiniz şeyler bugün kullanılan teknolojilerdir.',
    icon: '◆',
  },
  {
    title: 'Topluluk Önce',
    desc: 'Forum, canlı oturumlar ve özel Discord. Yalnız değilsiniz — bir kohort içinde ilerliyorsunuz.',
    icon: '◇',
  },
]

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16 space-y-16">
      {/* Header */}
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-2">
          // HAKKIMIZDA
        </div>
        <h1 className="text-3xl font-mono font-bold text-cyber-text mb-4">
          EDU-X Academy
        </h1>
        <p className="font-mono text-sm text-cyber-muted max-w-2xl leading-relaxed">
          Türkiye'nin en seçici dijital beceri platformuyuz. VR, AI ve ileri yazılım mühendisliği
          alanlarında; gerçek projeler, gerçek eğitmenler ve gerçek kariyer dönüşümleri.
          2024'ten beri faaliyet gösteriyoruz.
        </p>
      </div>

      {/* Mission */}
      <div className="cyber-card p-6">
        <div className="font-mono text-[11px] text-cyber-green uppercase tracking-widest mb-3">
          // MİSYONUMUZ
        </div>
        <p className="font-mono text-sm text-cyber-muted leading-relaxed">
          Teknoloji eğitimini demokratize etmek değil — <span className="text-cyber-green">mükemmelleştirmek</span>.
          Kalabalık sınıflar ve jenerik müfredatlar yerine; küçük kohortlar, uzman eğitmenler ve
          proje bazlı öğrenme metodolojisiyle mezunlarımızı sektörün en üst segmentine taşıyoruz.
          Her alınan öğrenci, yatırım yaptığımız bir kariyer dönüşümüdür.
        </p>
      </div>

      {/* Values */}
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-4">
          // DEĞERLERİMİZ
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {values.map((v) => (
            <div key={v.title} className="cyber-card p-5">
              <div className="flex items-start gap-3">
                <span className="font-mono text-cyber-green text-lg leading-none mt-0.5">{v.icon}</span>
                <div>
                  <div className="font-mono text-xs font-bold text-cyber-text mb-1">{v.title}</div>
                  <p className="font-mono text-[11px] text-cyber-muted leading-relaxed">{v.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-4">
          // EKİBİMİZ
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {team.map((member) => (
            <div key={member.name} className="cyber-card p-5">
              <div className={`font-mono text-[10px] border px-2 py-0.5 self-start inline-block mb-3 ${member.color}`}>
                {member.tag}
              </div>
              <div className="font-mono text-sm font-bold text-cyber-text mb-1">{member.name}</div>
              <div className="font-mono text-[10px] text-cyber-muted/70 mb-2">{member.role}</div>
              <p className="font-mono text-[11px] text-cyber-muted leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center">
        <div className="font-mono text-[10px] text-cyber-muted/60 uppercase tracking-widest mb-4">
          // BİZE KATILIN
        </div>
        <Link href="/application/apply" className="cyber-btn inline-block px-8 py-3 text-sm">
          BAŞVURUYU BAŞLAT →
        </Link>
      </div>
    </div>
  )
}
