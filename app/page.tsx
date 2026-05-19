import type { Metadata } from 'next'
import Link from 'next/link'
import IntroScreen from '@/components/intro-screen'
import HeroVideo from '@/components/hero-video'
import { OwlPresenter } from '@/components/owl-presenter'
import {
  NeuralNetAnimation, OrbitAnimation, CodeStreamAnimation,
  SonarAnimation, CodeLinesAnimation, MentorAnimation, SparkleAnimation,
} from '@/components/track-animations'

export const metadata: Metadata = {
  title: 'Kariyerinizde Seviye Atlayın',
  description:
    'AI, VR ve Yazılım alanlarında seçkin eğitimler. Seçici başvuru, küçük kohortlar, proje bazlı öğrenme ile kariyerinizi dönüştürün.',
}

const tracks = [
  {
    key: 'Track 01',
    href: '/tracks/ai',
    title: 'Artificial Intelligence',
    desc: 'Neural networks, LLM optimizasyonu ve veri mimarisi üzerine kurgulanmış derin eğitim.',
    modules: '12 Modül',
    icon: 'psychology',
    accent: 'text-primary',
    iconBg: 'bg-primary/10',
    hoverBorder: 'hover:border-primary/40',
    topBar: 'bg-primary',
    circleHover: 'hover:bg-primary hover:text-on-primary',
  },
  {
    key: 'Track 02',
    href: '/tracks/vr',
    title: 'Virtual Reality',
    desc: 'Sürükleyici deneyimler tasarlayın. Unity, Unreal Engine ve Spatial Computing dünyasına adım atın.',
    modules: '08 Modül',
    icon: 'view_in_ar',
    accent: 'text-tertiary',
    iconBg: 'bg-tertiary/10',
    hoverBorder: 'hover:border-tertiary/40',
    topBar: 'bg-tertiary',
    circleHover: 'hover:bg-tertiary hover:text-on-tertiary',
  },
  {
    key: 'Track 03',
    href: '/tracks/code',
    title: 'Advanced Fullstack',
    desc: 'Modern web ekosistemleri, Distributed Systems ve mikroservis mimarileri ile tanışın.',
    modules: '15 Modül',
    icon: 'terminal',
    accent: 'text-secondary',
    iconBg: 'bg-secondary/10',
    hoverBorder: 'hover:border-secondary/40',
    topBar: 'bg-secondary',
    circleHover: 'hover:bg-secondary hover:text-on-secondary',
  },
]

const features = [
  { icon: 'verified_user', label: 'Global Sertifika',        color: 'text-primary'   },
  { icon: 'bolt',          label: 'Hızlandırılmış Öğrenme', color: 'text-secondary' },
  { icon: 'military_tech', label: 'Premium Mentorluk',        color: 'text-tertiary'  },
  { icon: 'groups',        label: 'Küçük Kohortlar',          color: 'text-primary'   },
  { icon: 'live_tv',       label: 'Canlı Oturumlar',          color: 'text-secondary' },
]

const steps = [
  { num: '01', title: 'Keşfet & Tanımla',        desc: 'AI asistanımız hedeflerinize göre size özel müfredat hazırlar.' },
  { num: '02', title: 'Derinlemesine Uygulama',  desc: 'Gerçek dünya projeleri ve lab ortamlarında yetkinlik kazanın.' },
  { num: '03', title: 'Mentorluk & Feedback',    desc: 'Sektörün en iyilerinden birebir kod incelemesi alın.' },
  { num: '04', title: 'Mezuniyet & Kariyer',     desc: 'Sertifikanızı alın ve partner şirketlerimize öncelikli başvurun.' },
]

export default function HomePage() {
  return (
    <div className="bg-surface text-on-surface selection:bg-primary/30">
      <IntroScreen />

      {/* ── Hero ── */}
      <section className="relative min-h-[860px] flex items-center px-6 overflow-hidden">
        {/* Atmospheric gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/8 to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

          {/* Left: text */}
          <div className="flex flex-col items-start text-left">
            {/* Enrollment badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full border border-outline-variant/20 bg-surface-container-lowest/50 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_#40efb7] animate-pulse-dot" />
              <span className="font-label text-[0.6875rem] text-secondary uppercase tracking-widest">Kayıt Açık — 2024</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-7xl font-headline font-extrabold leading-[0.9] tracking-tighter mb-8 lowercase text-on-surface">
              Kariyerinizde <br />
              <span className="gradient-text">Seviye Atlayın</span>
            </h1>

            <p className="text-on-surface-variant max-w-xl text-lg font-body leading-relaxed mb-12">
              Geleceğin teknolojilerini bugünden keşfedin. AI, VR ve Yazılım dünyasında uzmanlaşmak için
              premium eğitim kürasyonumuza katılın.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/tracks/ai"
                className="bg-primary text-on-primary px-10 py-4 rounded-full font-headline font-bold text-lg hover:brightness-110 transition-all shadow-[0_0_40px_-10px_rgba(164,201,255,0.35)]"
              >
                Eğitimleri İncele
              </Link>
              <Link
                href="/application/apply"
                className="px-10 py-4 rounded-full border border-primary/20 text-primary font-headline font-bold text-lg hover:bg-primary/5 transition-colors"
              >
                Başvuruyu Başlat
              </Link>
            </div>
          </div>

          {/* Right: Owl presenter */}
          <div className="hidden md:flex items-center justify-center">
            <OwlPresenter size={340} />
          </div>

        </div>

        {/* Hero video strip */}
        <div className="absolute bottom-0 left-0 right-0 px-6 hidden">
          <HeroVideo />
        </div>
      </section>

      {/* ── Feature pills ── */}
      <section className="py-12 px-6 flex flex-wrap justify-center gap-4">
        {features.map((f) => (
          <div
            key={f.label}
            className="px-6 py-3 rounded-full bg-surface-container-high border border-outline-variant/10 flex items-center gap-3"
          >
            <span className={`material-symbols-outlined text-lg ${f.color}`}>{f.icon}</span>
            <span className="font-label text-[0.6875rem] text-on-surface uppercase tracking-widest">{f.label}</span>
          </div>
        ))}
      </section>

      {/* ── Track cards ── */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl font-headline font-bold mb-4 text-on-surface">Uzmanlık Alanları</h2>
            <p className="text-on-surface-variant font-body">Sektör liderleri tarafından hazırlanan derinlemesine öğrenme rotaları.</p>
          </div>
          <Link href="/application/apply" className="font-label text-primary text-sm flex items-center gap-2 cursor-pointer group">
            Tüm Katalog
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tracks.map((t) => (
            <Link
              key={t.key}
              href={t.href}
              className={`group relative glass-card p-8 rounded-xl border border-outline-variant/10 ${t.hoverBorder} transition-all duration-500 block overflow-hidden`}
            >
              {/* Sliding top bar */}
              <div className={`absolute top-0 left-0 w-full h-1 ${t.topBar} scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-t-xl`} />

              {/* Background animation */}
              {t.key === 'Track 01' && <NeuralNetAnimation />}
              {t.key === 'Track 02' && <OrbitAnimation />}
              {t.key === 'Track 03' && <CodeStreamAnimation />}

              {/* Content — z-10 keeps text above the animation */}
              <div className="relative z-10">
                <div className={`mb-8 w-14 h-14 rounded-lg ${t.iconBg} flex items-center justify-center`}>
                  <span className={`material-symbols-outlined text-3xl ${t.accent}`}>{t.icon}</span>
                </div>

                <span className={`font-label text-[0.6875rem] ${t.accent} mb-2 block uppercase tracking-widest`}>{t.key}</span>
                <h3 className="text-2xl font-headline font-bold mb-4 text-on-surface">{t.title}</h3>
                <p className="text-on-surface-variant text-sm mb-8 leading-relaxed font-body">{t.desc}</p>

                <div className="flex justify-between items-center">
                  <span className="text-xs font-label text-on-surface-variant">{t.modules}</span>
                  <button className={`w-10 h-10 rounded-full border border-outline-variant/30 flex items-center justify-center ${t.circleHover} transition-colors`}>
                    <span className="material-symbols-outlined">chevron_right</span>
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="py-24 bg-surface-container-low/30 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-headline font-bold mb-4 text-on-surface">Nasıl Çalışır?</h2>
            <p className="font-label text-on-surface-variant text-xs uppercase tracking-[0.3em]">Modern Eğitim Metodolojisi</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[280px]">

            {/* Step 01 — Keşfet & Tanımla */}
            <div className="md:col-span-4 glass-card p-8 rounded-xl flex flex-col justify-between border border-outline-variant/10 relative overflow-hidden">
              <SonarAnimation />
              <div className="relative z-10 text-5xl font-headline font-extrabold text-primary/20">01</div>
              <div className="relative z-10">
                <h4 className="text-xl font-headline font-bold mb-2">{steps[0].title}</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed font-body">{steps[0].desc}</p>
              </div>
            </div>

            {/* Step 02 — Derinlemesine Uygulama */}
            <div className="md:col-span-8 glass-card rounded-xl border border-outline-variant/10 overflow-hidden relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/5" />
              <CodeLinesAnimation />
              <div className="absolute inset-0 flex items-center justify-center opacity-8">
                <span className="material-symbols-outlined text-[12rem] text-primary" style={{opacity:0.06}}>code</span>
              </div>
              <div className="relative z-10 p-8 h-full flex flex-col justify-between">
                <div className="text-5xl font-headline font-extrabold text-secondary/20">02</div>
                <div className="max-w-md">
                  <h4 className="text-xl font-headline font-bold mb-2">{steps[1].title}</h4>
                  <p className="text-sm text-on-surface-variant font-body">{steps[1].desc}</p>
                </div>
              </div>
            </div>

            {/* Step 03 — Mentorluk & Feedback */}
            <div className="md:col-span-7 glass-card p-8 rounded-xl flex flex-col justify-between border border-outline-variant/10 relative overflow-hidden">
              <MentorAnimation />
              <div className="relative z-10 text-5xl font-headline font-extrabold text-tertiary/20">03</div>
              <div className="relative z-10 flex items-center gap-12">
                <div className="max-w-xs">
                  <h4 className="text-xl font-headline font-bold mb-2">{steps[2].title}</h4>
                  <p className="text-sm text-on-surface-variant font-body">{steps[2].desc}</p>
                </div>
                <div className="hidden md:block flex-1 border-t border-dashed border-outline-variant/30" />
              </div>
            </div>

            {/* Step 04 — Mezuniyet & Kariyer */}
            <div className="md:col-span-5 bg-gradient-to-br from-primary/20 to-secondary/20 p-8 rounded-xl flex flex-col justify-between border border-primary/20 relative overflow-hidden">
              <SparkleAnimation />
              <div className="relative z-10 text-5xl font-headline font-extrabold text-on-surface/10">04</div>
              <div className="relative z-10">
                <h4 className="text-xl font-headline font-bold mb-2">{steps[3].title}</h4>
                <p className="text-sm text-on-surface/70 font-body">{steps[3].desc}</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-32 px-8">
        <div className="max-w-5xl mx-auto rounded-3xl bg-surface-container-highest border border-outline-variant/10 p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 blur-[100px] rounded-full" />
          <h2 className="text-4xl md:text-6xl font-headline font-bold mb-8 relative z-10">
            Geleceği <span className="italic font-light">Kodlamaya</span> Hazır mısınız?
          </h2>
          <p className="text-on-surface-variant text-lg mb-12 max-w-2xl mx-auto relative z-10 font-body">
            7 günlük ücretsiz deneme sürecini başlatın ve akademi kütüphanesinin tüm derinliklerine erişim sağlayın.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-6 relative z-10">
            <Link
              href="/application/apply"
              className="bg-primary text-on-primary px-12 py-5 rounded-full font-headline font-bold text-xl hover:shadow-[0_0_30px_rgba(164,201,255,0.3)] transition-all"
            >
              Hemen Başla
            </Link>
            <Link
              href="/contact"
              className="px-12 py-5 rounded-full border border-outline-variant text-on-surface font-headline font-bold text-xl hover:bg-surface-container transition-colors"
            >
              Bize Ulaşın
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
