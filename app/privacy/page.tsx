export const metadata = {
  title: 'Gizlilik Politikası | EDU-X Academy',
  description: 'EDU-X Gizlilik Politikası ve KVKK bilgileri',
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-cyber-bg">
      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="mb-12">
          <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-2">// Gİzlİlİk</div>
          <h1 className="font-mono font-bold text-cyber-green text-3xl mb-3">Gizlilik Politikası (KVKK)</h1>
          <p className="font-mono text-[10px] text-cyber-muted">Son Güncelleme: Mart 2025</p>
        </div>

        {/* Sections */}
        <div className="space-y-10">
          <section>
            <h2 className="font-mono font-bold text-cyber-text text-lg mb-3">1. Veri Sorumlusu</h2>
            <p className="text-sm text-cyber-muted leading-relaxed">
              EDU-X olarak, kişisel verilerinizin korunmasına büyük önem veriyoruz. Bu politika, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında hazırlanmıştır.
            </p>
          </section>

          <section>
            <h2 className="font-mono font-bold text-cyber-text text-lg mb-3">2. Hangi Verileri Topluyoruz?</h2>
            <div className="text-sm text-cyber-muted leading-relaxed space-y-2">
              <p>Aşağıdaki kişisel verileri toplayabiliriz:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Ad, soyad, e-posta adresi (kayıt sırasında)</li>
                <li>Telefon numarası (opsiyonel)</li>
                <li>Ödeme bilgileri (banka referans kodu — kart bilgileri saklanmaz)</li>
                <li>Platform kullanım verileri (ders ilerlemesi, sertifika bilgileri)</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-mono font-bold text-cyber-text text-lg mb-3">3. Verileri Nasıl Kullanıyoruz?</h2>
            <div className="text-sm text-cyber-muted leading-relaxed space-y-2">
              <p>Topladığımız verileri aşağıdaki amaçlarla kullanıyoruz:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Eğitim hizmetlerini sağlamak</li>
                <li>Kurs kaydı ve ödeme süreçlerini yönetmek</li>
                <li>Sertifika düzenlemek</li>
                <li>Platform gelişimi için anonim istatistikler üretmek</li>
                <li>Yasal yükümlülükleri yerine getirmek</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-mono font-bold text-cyber-text text-lg mb-3">4. Verileri Kimlerle Paylaşıyoruz?</h2>
            <p className="text-sm text-cyber-muted leading-relaxed">
              Kişisel verilerinizi üçüncü şahıslarla satmıyoruz. Yalnızca hizmet sağlayıcılarımızla (e-posta, SMS) ve yasal zorunluluk durumunda yetkili makamlarla paylaşabiliriz.
            </p>
          </section>

          <section>
            <h2 className="font-mono font-bold text-cyber-text text-lg mb-3">5. Çerezler</h2>
            <p className="text-sm text-cyber-muted leading-relaxed">
              Platform, oturum yönetimi için gerekli çerezler kullanmaktadır. Tarayıcı ayarlarınızdan çerezleri yönetebilirsiniz.
            </p>
          </section>

          <section>
            <h2 className="font-mono font-bold text-cyber-text text-lg mb-3">6. Veri Güvenliği</h2>
            <p className="text-sm text-cyber-muted leading-relaxed">
              Verileriniz şifreli bağlantı (HTTPS) ve güvenli sunucularda saklanmaktadır. Şifreler hashlenerek depolanır.
            </p>
          </section>

          <section>
            <h2 className="font-mono font-bold text-cyber-text text-lg mb-3">7. Haklarınız (KVKK Madde 11)</h2>
            <div className="text-sm text-cyber-muted leading-relaxed space-y-2">
              <p>Aşağıdaki haklara sahipsiniz:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Verilerinize erişme hakkı</li>
                <li>Düzeltme talep etme hakkı</li>
                <li>Silinme talep etme hakkı</li>
                <li>İşlemeye itiraz hakkı</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-mono font-bold text-cyber-text text-lg mb-3">8. İletişim</h2>
            <p className="text-sm text-cyber-muted leading-relaxed">
              Gizlilik ve veri koruması hakkında sorularınız için bize <span className="text-cyber-green">info@edux.com</span> adresinden ulaşabilirsiniz.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
