import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'İletişim',
  description: 'EDU-X Academy ile iletişime geçin — sorularınız, başvurularınız ve iş birlikleri için.',
}

const channels = [
  {
    title: 'Genel Sorular',
    value: 'info@edux.com',
    desc: 'Platform, kurslar ve genel konular için.',
    icon: '◈',
    color: 'text-cyber-green',
  },
  {
    title: 'Başvuru Desteği',
    value: 'basvuru@edux.com',
    desc: 'Başvuru süreci ve kabul kararları hakkında.',
    icon: '◉',
    color: 'text-cyber-blue',
  },
  {
    title: 'Teknik Destek',
    value: 'destek@edux.com',
    desc: 'Platform erişimi ve teknik sorunlar için.',
    icon: '◆',
    color: 'text-cyber-pink',
  },
  {
    title: 'İş Birliği & Kurumsal',
    value: 'partners@edux.com',
    desc: 'Kurumsal eğitim, sponsorluk ve iş birlikleri.',
    icon: '◇',
    color: 'text-cyber-yellow',
  },
]

const faqs = [
  {
    q: 'Başvuru süreci ne kadar sürer?',
    a: 'Başvurunuz genellikle 3-5 iş günü içinde değerlendirilir. Sonuç e-posta ile bildirilir.',
  },
  {
    q: 'Ödeme yöntemi nedir?',
    a: 'Yalnızca banka havalesi / EFT kabul ediyoruz. Onay sonrası IBAN bilgilerimiz e-posta ile iletilir.',
  },
  {
    q: 'Kurs erişimim ne zaman başlar?',
    a: 'Ödeme dekontu yüklendikten ve onaylandıktan sonra kurs erişiminiz anında aktif olur.',
  },
  {
    q: 'Geri ödeme politikanız nedir?',
    a: 'İlk 7 gün içinde başvurulursa tam iade yapılır. Detaylar için destek@edux.com ile iletişime geçin.',
  },
]

export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16 space-y-14">
      {/* Header */}
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-2">
          // İLETİŞİM
        </div>
        <h1 className="text-3xl font-mono font-bold text-cyber-text mb-4">
          Bizimle İletişime Geçin
        </h1>
        <p className="font-mono text-sm text-cyber-muted max-w-2xl leading-relaxed">
          Sorularınız için doğru kanala yönlendirilmek üzere aşağıdaki e-posta adreslerinden birini kullanabilirsiniz.
          Genellikle 1 iş günü içinde yanıt veriyoruz.
        </p>
      </div>

      {/* Channels */}
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-4">
          // İLETİŞİM KANALLARI
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {channels.map((c) => (
            <div key={c.title} className="cyber-card p-5">
              <div className="flex items-start gap-3">
                <span className={`font-mono text-lg leading-none mt-0.5 ${c.color}`}>{c.icon}</span>
                <div>
                  <div className="font-mono text-xs font-bold text-cyber-text mb-0.5">{c.title}</div>
                  <a
                    href={`mailto:${c.value}`}
                    className={`font-mono text-xs ${c.color} hover:underline`}
                  >
                    {c.value}
                  </a>
                  <p className="font-mono text-[11px] text-cyber-muted mt-1 leading-relaxed">{c.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Office */}
      <div className="cyber-card p-6">
        <div className="font-mono text-[11px] text-cyber-green uppercase tracking-widest mb-3">
          // OFİS
        </div>
        <div className="font-mono text-xs text-cyber-muted space-y-1 leading-relaxed">
          <div className="text-cyber-text font-bold">EDU-X Academy</div>
          <div>Maslak Mahallesi, Büyükdere Caddesi No: 255</div>
          <div>Sarıyer, İstanbul 34398</div>
          <div className="pt-1 text-cyber-muted/60 text-[11px]">
            Ziyaret için lütfen önceden randevu alın.
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-4">
          // SIK SORULAN SORULAR
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="cyber-card p-4">
              <div className="font-mono text-xs font-bold text-cyber-text mb-1">{faq.q}</div>
              <p className="font-mono text-[11px] text-cyber-muted leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
