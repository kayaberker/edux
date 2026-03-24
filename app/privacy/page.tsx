export const metadata = {
  title: 'Gizlilik Politikası | EDU-X Academy',
  description: 'EDU-X Gizlilik Politikası ve KVKK bilgileri',
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-cyber-bg">
      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-2">// KVKK</div>
          <h1 className="text-2xl font-mono font-bold text-cyber-text mb-2">Gizlilik Politikası</h1>
        </div>

        {/* Sections */}
        <div className="space-y-6">
          <section>
            <h2 className="font-mono text-sm font-bold text-cyber-green mt-8 mb-3 uppercase tracking-widest">1. Veri Sorumlusu</h2>
            <p className="font-mono text-xs text-cyber-muted leading-relaxed mb-4">
              EDU-X olarak, kişisel verilerinizin korunmasına büyük önem veriyoruz. Bu politika, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında hazırlanmıştır.
            </p>
          </section>

          <section>
            <h2 className="font-mono text-sm font-bold text-cyber-green mt-8 mb-3 uppercase tracking-widest">2. Toplanan Kişisel Veriler</h2>
            <div className="font-mono text-xs text-cyber-muted leading-relaxed mb-4 space-y-2">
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
            <h2 className="font-mono text-sm font-bold text-cyber-green mt-8 mb-3 uppercase tracking-widest">3. Verilerin Toplanma Amacı</h2>
            <div className="font-mono text-xs text-cyber-muted leading-relaxed mb-4 space-y-2">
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

          <div className="border-t border-cyber-border my-6" />

          <section>
            <h2 className="font-mono text-sm font-bold text-cyber-green mt-8 mb-3 uppercase tracking-widest">4. Verilerin Aktarılması</h2>
            <p className="font-mono text-xs text-cyber-muted leading-relaxed mb-4">
              Kişisel verilerinizi üçüncü şahıslarla satmıyoruz. Yalnızca hizmet sağlayıcılarımızla (e-posta, SMS) ve yasal zorunluluk durumunda yetkili makamlarla paylaşabiliriz.
            </p>
          </section>

          <section>
            <h2 className="font-mono text-sm font-bold text-cyber-green mt-8 mb-3 uppercase tracking-widest">5. Çerezler ve İzleme</h2>
            <p className="font-mono text-xs text-cyber-muted leading-relaxed mb-4">
              Platform, oturum yönetimi için gerekli çerezler kullanmaktadır. Verileriniz şifreli bağlantı (HTTPS) ve güvenli sunucularda saklanmaktadır. Şifreler hashlenerek depolanır.
            </p>
          </section>

          <section>
            <h2 className="font-mono text-sm font-bold text-cyber-green mt-8 mb-3 uppercase tracking-widest">6. Veri Sahibinin Hakları</h2>
            <div className="font-mono text-xs text-cyber-muted leading-relaxed mb-4 space-y-2">
              <p>KVKK Madde 11 kapsamında aşağıdaki haklara sahipsiniz:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Verilerinize erişme hakkı</li>
                <li>Düzeltme talep etme hakkı</li>
                <li>Silinme talep etme hakkı (sağ kısıtlamalar haricinde)</li>
                <li>İşlemeye itiraz hakkı</li>
                <li>Veri taşınabilirliği hakkı</li>
              </ul>
            </div>
          </section>

          <div className="border-t border-cyber-border my-6" />

          <section>
            <h2 className="font-mono text-sm font-bold text-cyber-green mt-8 mb-3 uppercase tracking-widest">7. İletişim</h2>
            <p className="font-mono text-xs text-cyber-muted leading-relaxed mb-4">
              Gizlilik ve veri koruması hakkında sorularınız için bize <span className="text-cyber-green font-bold">info@edux.com</span> adresinden ulaşabilirsiniz.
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
