"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function PrivacyPage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-aecon-bg pt-24">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-white mb-12 border-b border-aecon-accent/30 pb-4">{t.footer.privacy}</h1>
        <div className="prose prose-invert max-w-none text-aecon-text-muted space-y-8">
          <p className="text-aecon-text-muted mb-8 italic">
            Bu Gizlilik Politikası, MEP Mühendislik A.Ş. (&quot;Şirket&quot;) tarafından işletilen web sitesini ziyaret eden kullanıcıların gizliliğini korumak amacıyla hazırlanmıştır.
          </p>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">1. Giriş ve Kapsam</h2>
            <p>
              MEP Mühendislik A.Ş. olarak, web sitemizi ziyaret eden kullanıcılarımızın gizliliğini korumak en temel önceliklerimizden biridir. Bu Gizlilik Politikası, hangi verilerin toplandığını, bu verilerin nasıl kullanıldığını, kimlerle paylaşılabileceğini ve verileriniz üzerindeki haklarınızı açıklar. Web sitemizi kullanarak bu politikada belirtilen uygulamaları kabul etmiş olursunuz.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">2. Bilgi Toplama</h2>
            <p>Web sitemizi ziyaret ettiğinizde ve hizmetlerimizi kullandığınızda çeşitli bilgiler toplayabiliriz:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li><strong>Kişisel Tanımlayıcı Bilgiler:</strong> İletişim formları, bülten abonelikleri veya iş başvuruları aracılığıyla kendi rızanızla paylaştığınız ad, soyad, e-posta adresi, telefon numarası gibi bilgiler.</li>
              <li><strong>Otomatik Olarak Toplanan Bilgiler:</strong> Tarayıcınız aracılığıyla otomatik olarak toplanan IP adresiniz, tarayıcı türünüz, işletim sisteminiz, ziyaret zamanınız, görüntülediğiniz sayfalar ve sitede geçirdiğiniz süre gibi anonim kullanım verileri.</li>
              <li><strong>Çerezler (Cookies):</strong> Kullanıcı deneyimini geliştirmek ve site trafiğini analiz etmek amacıyla çerezler kullanılmaktadır. Detaylı bilgi için Çerez Politikamızı inceleyebilirsiniz.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">3. Bilgilerin Kullanımı</h2>
            <p>Toplanan veriler aşağıda belirtilen amaçlar doğrultusunda kullanılmaktadır:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Size daha iyi, kişiselleştirilmiş bir kullanıcı deneyimi sunmak,</li>
              <li>İletişim formları üzerinden ilettiğiniz taleplere ve sorulara yanıt vermek,</li>
              <li>Hizmetlerimizi, web sitemizin performansını ve içeriğini iyileştirmek,</li>
              <li>Site içi analizler ve istatistiksel değerlendirmeler yapmak,</li>
              <li>Gerektiğinde yasal yükümlülüklerimizi yerine getirmek ve haklarımızı korumak.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">4. Bilgilerin Paylaşımı ve İfşası</h2>
            <p>Kişisel verileriniz, kural olarak üçüncü kişilerle paylaşılmamaktadır. Ancak aşağıdaki istisnai durumlarda verileriniz paylaşılabilir:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li><strong>Yasal Zorunluluklar:</strong> Mahkeme kararları, yasal süreçler veya yetkili kamu kurumlarının resmi talepleri doğrultusunda,</li>
              <li><strong>Hizmet Sağlayıcılar:</strong> Web sitemizin işletilmesi, veri analizi veya müşteri hizmetleri gibi konularda destek aldığımız güvenilir üçüncü taraf hizmet sağlayıcılarla (gizlilik sözleşmeleri çerçevesinde),</li>
              <li><strong>Şirket Devri veya Birleşme:</strong> Şirketimizin birleşmesi, devralınması veya varlıklarının satılması durumunda ilgili taraflarla.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">5. Veri Güvenliği</h2>
            <p>Verilerinizin güvenliğini sağlamak için endüstri standardı SSL sertifikaları, güvenlik duvarları ve modern şifreleme yöntemleri kullanıyoruz. Kişisel verilerinize yetkisiz erişimi, verilerin kaybolmasını, değiştirilmesini veya ifşa edilmesini engellemek için gerekli tüm teknik ve idari önlemleri almaktayız. Ancak, internet üzerinden yapılan hiçbir veri aktarımının %100 güvenli garanti edilemeyeceğini hatırlatmak isteriz.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">6. Üçüncü Taraf Bağlantıları</h2>
            <p>Web sitemiz, diğer web sitelerine bağlantılar içerebilir. Bu üçüncü taraf sitelerin gizlilik uygulamalarından veya içeriklerinden MEP Mühendislik A.Ş. sorumlu değildir. Başka bir siteye yönlendirildiğinizde, o sitenin gizlilik politikasını okumanızı tavsiye ederiz.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">7. Politika Değişiklikleri</h2>
            <p>Şirketimiz, bu Gizlilik Politikası&apos;nı zaman zaman güncelleyebilir. Politikada yapılacak önemli değişiklikler, web sitemizde yayınlanarak kullanıcılara duyurulacaktır. Değişiklikler yayınlandığı tarihte yürürlüğe girer.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">8. İletişim</h2>
            <p>Gizlilik politikamız, kişisel verilerinizin işlenmesi veya veri güvenliği ile ilgili sorularınız, görüşleriniz veya talepleriniz için <strong>info@aeconmep.com</strong> adresi üzerinden bizimle iletişime geçebilirsiniz.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
