export const metadata = {
  title: 'Kullanım Koşulları | EDU-X Academy',
  description: 'EDU-X Kullanım Koşulları ve Hizmet Sözleşmesi',
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-cyber-bg">
      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="mb-12">
          <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-2">// Koşullar</div>
          <h1 className="font-mono font-bold text-cyber-green text-3xl mb-3">Kullanım Koşulları</h1>
          <p className="font-mono text-[10px] text-cyber-muted">Son Güncelleme: Mart 2025</p>
        </div>

        {/* Sections */}
        <div className="space-y-10">
          <section>
            <h2 className="font-mono font-bold text-cyber-text text-lg mb-3">1. Hizmet Tanımı</h2>
            <p className="text-sm text-cyber-muted leading-relaxed">
              EDU-X, VR, Yapay Zeka ve Yazılım alanlarında online eğitim sunan bir dijital okul platformudur.
            </p>
          </section>

          <section>
            <h2 className="font-mono font-bold text-cyber-text text-lg mb-3">2. Kabul Koşulları</h2>
            <p className="text-sm text-cyber-muted leading-relaxed">
              Platformu kullanarak bu koşulları kabul etmiş sayılırsınız. Kabul etmiyorsanız lütfen platformu kullanmayınız.
            </p>
          </section>

          <section>
            <h2 className="font-mono font-bold text-cyber-text text-lg mb-3">3. Kullanıcı Yükümlülükleri</h2>
            <div className="text-sm text-cyber-muted leading-relaxed space-y-2">
              <p>Platformu kullanırken aşağıdaki yükümlülükleri kabul ediyorsunuz:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>18 yaşını doldurmuş olmak</li>
                <li>Gerçek ve doğru bilgiler sağlamak</li>
                <li>Hesabınızı başkasıyla paylaşmamak</li>
                <li>Platform kaynaklarını yetkisiz şekilde kopyalamamak</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-mono font-bold text-cyber-text text-lg mb-3">4. Ödeme Koşulları</h2>
            <div className="text-sm text-cyber-muted leading-relaxed space-y-2">
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Kurs ücretleri banka havalesi veya EFT ile ödenir</li>
                <li>Ödeme onaylandıktan sonra kursa erişim sağlanır</li>
                <li>İptal ve iade: Kursa erişimden itibaren 7 gün içinde talep edilebilir</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-mono font-bold text-cyber-text text-lg mb-3">5. Fikri Mülkiyet</h2>
            <p className="text-sm text-cyber-muted leading-relaxed">
              Platform içeriği (ders videoları, materyaller) EDU-X'e aittir. Kişisel eğitim dışında kullanılamaz.
            </p>
          </section>

          <section>
            <h2 className="font-mono font-bold text-cyber-text text-lg mb-3">6. Sorumluluk Sınırı</h2>
            <p className="text-sm text-cyber-muted leading-relaxed">
              EDU-X, platform kesintilerinden veya içerik hatalarından doğan zararlardan sorumlu değildir.
            </p>
          </section>

          <section>
            <h2 className="font-mono font-bold text-cyber-text text-lg mb-3">7. Hesap Kapatma</h2>
            <p className="text-sm text-cyber-muted leading-relaxed">
              Koşulları ihlal eden hesaplar uyarısız kapatılabilir.
            </p>
          </section>

          <section>
            <h2 className="font-mono font-bold text-cyber-text text-lg mb-3">8. Değişiklikler</h2>
            <p className="text-sm text-cyber-muted leading-relaxed">
              Kullanım koşulları önceden duyurulmak kaydıyla güncellenebilir.
            </p>
          </section>

          <section>
            <h2 className="font-mono font-bold text-cyber-text text-lg mb-3">9. Uygulanacak Hukuk</h2>
            <p className="text-sm text-cyber-muted leading-relaxed">
              Bu koşullar Türk Hukuku'na tabidir.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
