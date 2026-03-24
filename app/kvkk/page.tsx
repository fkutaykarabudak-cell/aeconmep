"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function KVKKPage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-aecon-bg pt-24">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-white mb-12 border-b border-aecon-accent/30 pb-4">{t.footer.kvkk}</h1>
        <div className="prose prose-invert max-w-none text-aecon-text-muted space-y-8">
          <p className="text-aecon-text-muted mb-8 italic">
            Bu aydınlatma metni, MEP Mühendislik A.Ş. (&quot;Şirket&quot;) tarafından, 6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) uyarınca hazırlanmıştır.
          </p>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">1. Veri Sorumlusunun Kimliği</h2>
            <p>
              6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) uyarınca, kişisel verileriniz; veri sorumlusu sıfatıyla MEP Mühendislik A.Ş. tarafından aşağıda açıklanan kapsamda ve şartlarda işlenebilecektir. Şirketimiz, kişisel verilerinizin güvenliğine ve gizliliğine en üst düzeyde önem vermektedir.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">2. Kişisel Verilerin İşlenme Amacı</h2>
            <p>Toplanan kişisel verileriniz, Şirketimiz tarafından sunulan hizmetlerden sizleri faydalandırmak için gerekli çalışmaların iş birimlerimiz tarafından yapılması ve ilgili iş süreçlerinin yürütülmesi amacıyla işlenmektedir. Bu kapsamda kişisel verileriniz aşağıdaki amaçlarla işlenebilir:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Mühendislik ve danışmanlık hizmetlerimizin sunulması,</li>
              <li>Sözleşme süreçlerinin yürütülmesi ve ifası,</li>
              <li>Müşteri ilişkileri yönetimi süreçlerinin planlanması ve icrası,</li>
              <li>Talep ve şikayetlerin takibi ile çözümlenmesi,</li>
              <li>Şirketimizin ticari ve iş stratejilerinin belirlenmesi ve uygulanması,</li>
              <li>Bilgi güvenliği süreçlerinin yürütülmesi,</li>
              <li>Hukuki yükümlülüklerimizin yerine getirilmesi.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">3. İşlenen Kişisel Veriler</h2>
            <p>Şirketimizle olan ilişkiniz kapsamında aşağıdaki veri kategorilerinde yer alan kişisel verileriniz işlenebilmektedir:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li><strong>Kimlik Bilgileri:</strong> Ad, soyad, T.C. kimlik numarası vb.</li>
              <li><strong>İletişim Bilgileri:</strong> Telefon numarası, e-posta adresi, iş adresi vb.</li>
              <li><strong>Finansal Bilgiler:</strong> Fatura bilgileri, banka hesap bilgileri vb.</li>
              <li><strong>Mesleki Deneyim Bilgileri:</strong> Unvan, çalışılan kurum bilgisi vb.</li>
              <li><strong>İşlem Güvenliği Bilgileri:</strong> IP adresi, internet sitesi giriş-çıkış bilgileri vb.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">4. Kişisel Verilerin Aktarılması</h2>
            <p>Kişisel verileriniz, yukarıda belirtilen amaçların gerçekleştirilmesi doğrultusunda ve KVKK&apos;nın 8. ve 9. maddelerinde belirtilen şartlar dahilinde;</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>İş ortaklarımıza, tedarikçilerimize ve alt yüklenicilerimize,</li>
              <li>Kanunen yetkili kamu kurum ve kuruluşlarına,</li>
              <li>Hukuki süreçlerin yürütülmesi amacıyla avukatlarımıza ve danışmanlarımıza,</li>
              <li>Bağımsız denetim şirketlerine ve mali müşavirlere aktarılabilecektir.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">5. Kişisel Veri Toplamanın Yöntemi ve Hukuki Sebebi</h2>
            <p>Kişisel verileriniz, Şirketimiz tarafından internet sitemiz, e-posta, telefon, fiziki formlar, sözleşmeler ve benzeri kanallar vasıtasıyla sözlü, yazılı veya elektronik ortamda toplanmaktadır. Bu veriler, KVKK&apos;nın 5. ve 6. maddelerinde belirtilen;</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Kanunlarda açıkça öngörülmesi,</li>
              <li>Bir sözleşmenin kurulması veya ifasıyla doğrudan doğruya ilgili olması kaydıyla, sözleşmenin taraflarına ait kişisel verilerin işlenmesinin gerekli olması,</li>
              <li>Veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi için zorunlu olması,</li>
              <li>İlgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla, veri sorumlusunun meşru menfaatleri için veri işlenmesinin zorunlu olması hukuki sebeplerine dayanılarak işlenmektedir.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">6. İlgili Kişinin Hakları (KVKK Madde 11)</h2>
            <p>KVKK&apos;nın 11. maddesi uyarınca, kişisel veri sahipleri olarak aşağıdaki haklara sahipsiniz:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Kişisel veri işlenip işlenmediğini öğrenme,</li>
              <li>Kişisel verileri işlenmişse buna ilişkin bilgi talep etme,</li>
              <li>Kişisel verilerin işlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
              <li>Yurt içinde veya yurt dışında kişisel verilerin aktarıldığı üçüncü kişileri bilme,</li>
              <li>Kişisel verilerin eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini isteme,</li>
              <li>KVKK ve ilgili diğer kanun hükümlerine uygun olarak işlenmiş olmasına rağmen, işlenmesini gerektiren sebeplerin ortadan kalkması hâlinde kişisel verilerin silinmesini veya yok edilmesini isteme,</li>
              <li>Düzeltme, silinme veya yok edilme işlemlerinin, kişisel verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
              <li>İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle kişinin kendisi aleyhine bir sonucun ortaya çıkmasına itiraz etme,</li>
              <li>Kişisel verilerin kanuna aykırı olarak işlenmesi sebebiyle zarara uğraması hâlinde zararın giderilmesini talep etme.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-aecon-accent mb-4">7. İletişim</h2>
            <p>Yukarıda belirtilen haklarınızı kullanmak ile ilgili taleplerinizi, yazılı olarak veya Kişisel Verileri Koruma Kurulu tarafından belirlenen diğer yöntemlerle Şirketimize iletebilirsiniz. Taleplerinizi <strong>info@aeconmep.com</strong> adresine e-posta göndererek veya şirket merkezimize posta yoluyla ulaştırabilirsiniz.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
