"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function CookiesPage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-aecon-bg pt-24">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-white mb-12 border-b border-aecon-accent/30 pb-4">{t.footer.cookies}</h1>
        <div className="prose prose-invert max-w-none text-aecon-text-muted space-y-8">
          <p className="text-aecon-text-muted mb-8 italic">
            Bu Çerez Politikası, MEP Mühendislik A.Ş. (&quot;Şirket&quot;) tarafından işletilen web sitesinde çerezlerin nasıl kullanıldığını açıklamak amacıyla hazırlanmıştır.
          </p>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">1. Çerez (Cookie) Nedir?</h2>
            <p>
              Çerezler, bir web sitesini ziyaret ettiğinizde tarayıcınız aracılığıyla bilgisayarınıza, cep telefonunuza veya tabletinize kaydedilen küçük metin dosyalarıdır. Çerezler, web sitesinin daha verimli çalışmasını, tercihlerinizi hatırlamasını ve size daha iyi, kişiselleştirilmiş bir deneyim sunmasını sağlar. Çerezler kişisel verilerinizi doğrudan içermez, ancak tarayıcınız ve cihazınızla ilgili anonim bilgileri tutabilir.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">2. Çerezleri Neden Kullanıyoruz?</h2>
            <p>Web sitemizde çerezleri aşağıdaki temel amaçlar doğrultusunda kullanmaktayız:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Web sitesinin temel işlevlerini yerine getirebilmesi ve güvenliğinin sağlanması,</li>
              <li>Ziyaretçilerin web sitesini nasıl kullandığını analiz ederek performansı artırmak,</li>
              <li>Kullanıcı deneyimini geliştirmek ve siteyi daha kullanıcı dostu hale getirmek,</li>
              <li>Dil tercihleri gibi kullanıcı seçimlerini hatırlayarak kişiselleştirilmiş bir hizmet sunmak.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">3. Kullanılan Çerez Türleri</h2>
            <div className="space-y-6 mt-4">
              <div>
                <h3 className="text-xl font-medium text-white mb-2">Zorunlu Çerezler</h3>
                <p>Web sitemizin düzgün çalışması için kesinlikle gerekli olan çerezlerdir. Bu çerezler sistemlerimizde kapatılamaz. Genellikle yalnızca gizlilik tercihlerinizi belirleme, oturum açma veya form doldurma gibi hizmet talebi oluşturan eylemlerinize yanıt olarak ayarlanırlar.</p>
              </div>
              <div>
                <h3 className="text-xl font-medium text-white mb-2">Performans ve Analiz Çerezleri</h3>
                <p>Ziyaretçilerin web sitemizi nasıl kullandığını anlamamıza yardımcı olan çerezlerdir. Hangi sayfaların en çok veya en az ziyaret edildiğini görmemizi ve ziyaretçilerin sitede nasıl gezindiğini anlamamızı sağlar (örneğin Google Analytics çerezleri). Bu çerezlerin topladığı tüm bilgiler birleştirilir ve bu nedenle anonimdir.</p>
              </div>
              <div>
                <h3 className="text-xl font-medium text-white mb-2">İşlevsel Çerezler</h3>
                <p>Bu çerezler, web sitesinin gelişmiş işlevsellik ve kişiselleştirme sunmasını sağlar. Sitemizde yaptığınız seçimleri (örneğin dil tercihiniz veya bulunduğunuz bölge) hatırlayarak size daha uygun bir deneyim sunmak için kullanılır.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">4. Üçüncü Taraf Çerezleri</h2>
            <p>Web sitemizde, kendi çerezlerimizin yanı sıra, kullanım istatistiklerini raporlamak ve site kullanımını analiz etmek amacıyla güvenilir üçüncü taraf hizmet sağlayıcılarının (örneğin Google Analytics) çerezleri de kullanılabilir. Bu çerezler, ilgili üçüncü tarafların gizlilik politikalarına tabidir.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">5. Çerez Yönetimi ve Reddetme</h2>
            <p>Tarayıcınızın ayarlarını değiştirerek çerezlere ilişkin tercihlerinizi kişiselleştirme imkanına sahipsiniz. Çerezleri tamamen engelleyebilir, silebilir veya cihazınıza bir çerez yerleştirildiğinde uyarı almayı seçebilirsiniz. Ancak, zorunlu çerezleri devre dışı bırakmanız halinde web sitemizin bazı bölümlerinin düzgün çalışmayabileceğini veya kullanıcı deneyiminizin olumsuz etkilenebileceğini lütfen unutmayın.</p>
            <p className="mt-4">Farklı tarayıcılarda çerez ayarlarının nasıl yönetileceği hakkında bilgi almak için tarayıcınızın &quot;Yardım&quot; veya &quot;Ayarlar&quot; menüsünü inceleyebilirsiniz.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">6. Politika Güncellemeleri</h2>
            <p>Bu Çerez Politikası, yasal gereklilikler, teknolojik gelişmeler veya sitemizdeki değişiklikler doğrultusunda zaman zaman güncellenebilir. Politikadaki önemli değişiklikler web sitemizde yayınlanarak duyurulacaktır. En güncel bilgiye ulaşmak için bu sayfayı düzenli olarak kontrol etmenizi öneririz.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">7. İletişim</h2>
            <p>Çerez kullanımımızla ilgili sorularınız veya görüşleriniz için <strong>info@aeconmep.com</strong> adresi üzerinden bizimle iletişime geçebilirsiniz.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
