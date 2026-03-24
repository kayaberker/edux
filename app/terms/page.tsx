export const metadata = {
  title: 'Kullanım Koşulları | EDU-X Academy',
  description: 'EDU-X Kullanım Koşulları ve Hizmet Sözleşmesi',
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-cyber-bg">
      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-2">// TERMS</div>
          <h1 className="text-2xl font-mono font-bold text-cyber-text mb-2">Kullanım Koşulları</h1>
        </div>

        {/* Sections */}
        <div className="space-y-6">
          <section>
            <h2 className="font-mono text-sm font-bold text-cyber-green mt-8 mb-3 uppercase tracking-widest">1. Hizmet Tanımı</h2>
            <p className="font-mono text-xs text-cyber-muted leading-relaxed mb-4">
              EDU-X, VR, Yapay Zeka ve Yazılım alanlarında online eğitim sunan bir dijital okul platformudur. Platform, banka transferi ödeme sistemi ve seçici kabul süreci ile kaliteli eğitim deneyimi sunmaktadır.
            </p>
          </section>

          <section>
            <h2 className="font-mono text-sm font-bold text-cyber-green mt-8 mb-3 uppercase tracking-widest">2. Kabul Koşulları</h2>
            <p className="font-mono text-xs text-cyber-muted leading-relaxed mb-4">
              Platformu kullanarak bu koşulları kabul etmiş sayılırsınız. Koşulları kabul etmiyorsanız, lütfen platformu kullanmayınız.
            </p>
          </section>

          <section>
            <h2 className="font-mono text-sm font-bold text-cyber-green mt-8 mb-3 uppercase tracking-widest">3. Kullanım Kuralları</h2>
            <div className="font-mono text-xs text-cyber-muted leading-relaxed mb-4 space-y-2">
              <p>Platformu kullanırken aşağıdaki yükümlülükleri kabul ediyorsunuz:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>18 yaşını doldurmuş olmak</li>
                <li>Gerçek ve doğru bilgiler sağlamak</li>
                <li>Hesabınızı başkasıyla paylaşmamak</li>
                <li>Platform kaynaklarını yetkisiz şekilde kopyalamamak</li>
                <li>Ders içeriğini yalnızca kişisel eğitim amaçlı kullanmak</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-mono text-sm font-bold text-cyber-green mt-8 mb-3 uppercase tracking-widest">4. Ücretlendirme ve Ödeme</h2>
            <div className="font-mono text-xs text-cyber-muted leading-relaxed mb-4 space-y-2">
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Kurs ücretleri banka havalesi veya EFT ile ödenir</li>
                <li>Ödeme onaylandıktan sonra kursa erişim sağlanır</li>
                <li>İptal ve iade: Kursa erişimden itibaren 7 gün içinde talep edilebilir</li>
                <li>Sertifika düzenleme için tüm kurs materyallerinin tamamlanması gerekmektedir</li>
              </ul>
            </div>
          </section>

          <div className="border-t border-cyber-border my-6" />

          <section>
            <h2 className="font-mono text-sm font-bold text-cyber-green mt-8 mb-3 uppercase tracking-widest">5. Telif Hakkı</h2>
            <p className="font-mono text-xs text-cyber-muted leading-relaxed mb-4">
              Platform içeriği (ders videoları, materyaller, sertifikalar) EDU-X'e aittir ve uluslararası telif hakkı kanunları tarafından korunmaktadır. Kişisel eğitim dışında hiçbir amaçla kullanılamaz veya dağıtılamaz.
            </p>
          </section>

          <section>
            <h2 className="font-mono text-sm font-bold text-cyber-green mt-8 mb-3 uppercase tracking-widest">6. Sorumluluk Sınırlaması</h2>
            <p className="font-mono text-xs text-cyber-muted leading-relaxed mb-4">
              EDU-X, platform kesintilerinden, teknik hatalardan veya içerik hatalarından doğan zararlardan sorumlu değildir. Platform "olduğu gibi" sunulmaktadır.
            </p>
          </section>

          <section>
            <h2 className="font-mono text-sm font-bold text-cyber-green mt-8 mb-3 uppercase tracking-widest">7. Değişiklikler</h2>
            <p className="font-mono text-xs text-cyber-muted leading-relaxed mb-4">
              Kullanım koşulları ve hizmet politikaları önceden duyurulmak kaydıyla güncellenebilir. Güncellemeler platformda yayınlanır. Platformu kullanmaya devam etme, yeni koşulları kabul etme anlamına gelir.
            </p>
          </section>

          <section>
            <h2 className="font-mono text-sm font-bold text-cyber-green mt-8 mb-3 uppercase tracking-widest">8. Uygulanacak Hukuk</h2>
            <p className="font-mono text-xs text-cyber-muted leading-relaxed mb-4">
              Bu koşullar Türk Hukuku'na tabidir. Tüm uyuşmazlıklar Türkiye'nin yetkili mahkemeleri tarafından karara bağlanacaktır.
            </p>
          </section>

          <div className="border-t border-cyber-border my-6" />

          <section>
            <h2 className="font-mono text-sm font-bold text-cyber-green mt-8 mb-3 uppercase tracking-widest">9. İletişim</h2>
            <p className="font-mono text-xs text-cyber-muted leading-relaxed mb-4">
              Sorularınız ve şikayetleriniz için <span className="text-cyber-green font-bold">info@edux.com</span> adresinden bizimle iletişime geçebilirsiniz.
            </p>
            <p className="font-mono text-xs text-cyber-muted leading-relaxed mb-4">
              Son Güncelleme: Mart 2026
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
