export type Language = 'tr' | 'en' | 'az' | 'ar';

export const dictionaries = {
  tr: {
    nav: { about: "Hakkımızda", services: "Hizmetler", projects: "Referanslar", applications: "Uygulamalar", contact: "İletişim" },
    hero: { title: "AECON", subtitle: "MEP ENGINEERING", desc: "Design, Consulting & Contracting Inc.", viewProjects: "Projelerimiz", contactUs: "İletişime Geçin" },
    about: { 
      title: "Hakkımızda", 
      p1: "AECON & DEMEKS MEP Engineering Inc., müşteri memnuniyetini ön planda tutan deneyimli bir ekip tarafından Aralık 2014'te kurulmuştur. Şirket, hem yurtiçinde hem de yurtdışında, kamu ve özel sektörlere, özellikle oteller ve konaklama tesisleri gibi projelerde hizmet vermektedir.", 
      p2: "Mekanik tesisat tasarımı, taahhüt ve endüstriyel uygulamalarda hizmet vermekte olup, tasarım danışmanlığı, mühendislik ve taahhüt konularında uzmanlaşmıştır.", 
      p3: "AECON'un kuruluş amacı, kurucularının ve ekibinin deneyimini yeni bir oluşumda kullanarak yüksek kaliteli, verimli ve sorunsuz binaları uygun maliyetle inşa etmektir. Şirket, doğru tasarım, düşük işletme ve bakım maliyetleri sağlayarak yatırımcıların ve işverenlerin ihtiyaçlarını karşılamayı hedefler.", 
      p4: "Şirketimiz mekanik ve endüstriyel uygulamalar alanında faaliyet göstermekte olup; proje planlama, tasarım danışmanlığı, mühendislik ve taahhüt hizmetleri sunmaktadır." 
    },
    services: { title: "Uzmanlık Alanlarımız", subtitle: "HVAC • PLUMBING • FIRE FIGHTING • BMS • DESIGN, CONSULTING & CONTRACTING", bldg: "A.1 Bina Mekanik Tesisatları", ind: "A.2 Endüstriyel Uygulamalar" },
    servicesPage: {
      title: "Hizmetlerimiz",
      subtitle: "Uzmanlık alanlarımız ve sunduğumuz diğer tüm mühendislik, taahhüt ve danışmanlık hizmetleri.",
      otherServicesTitle: "Diğer Hizmetlerimiz",
      electricalTitle: "Elektrik Hizmetleri",
      mechanicalTitle: "Mekanik Hizmetleri",
      viewDetails: "Diğer Hizmetler / Detaylar",
      items: {
        elec: { title: "Elektrik & Zayıf Akım Tesisatları", desc: "Orta Gerilim (OG), Alçak Gerilim (AG), aydınlatma, yangın algılama, data/telefon, CCTV ve kartlı geçiş sistemleri kurulumu." },
        panel: { title: "Elektrik Panosu İmalatı", desc: "AG dağıtım panoları, MCC (Motor Kontrol Merkezi) panoları, kompanzasyon ve otomasyon panolarının tasarımı ve üretimi." },
        auto: { title: "Otomasyon ve Akıllı Bina Sistemleri", desc: "Bina otomasyonu (BMS), enerji izleme ve akıllı aydınlatma sistemleri entegrasyonu." },
        renew: { title: "Yenilenebilir Enerji Sistemleri", desc: "Güneş enerjisi santralleri (GES) kurulumu, çatı tipi GES projeleri gibi güncel enerji çözümleri." },
        mech: { title: "Özel Mekanik İmalatlar", desc: "Özel çelik konstrüksiyon imalatları, tank imalatları, özel şase veya skid montajlı sistem imalatları." },
        energy: { title: "Enerji Verimliliği ve Yönetimi", desc: "Tesislerde enerji tüketiminin analizi, verimlilik artırıcı projelerin (VAP) geliştirilmesi ve uygulanması." },
        test: { title: "Test, Devreye Alma ve Validasyon", desc: "Kurulan sistemlerin uluslararası standartlara göre test edilmesi, devreye alınması ve validasyon (IQ, OQ, PQ) hizmetleri." },
        maint: { title: "Periyodik Bakım ve İşletme", desc: "Tesislerin tesliminden sonra verilen planlı bakım, arıza onarım ve tesis işletme/yönetim hizmetleri." },
        eng: { title: "Projelendirme ve Mühendislik", desc: "Sistemlerin sıfırdan konsept tasarımı, uygulama projelerinin çizilmesi ve BIM (Bina Bilgi Modellemesi) hizmetleri." }
      }
    },
    projects: { title: "Öne Çıkan Referanslar", subtitle: "Yurtiçi ve yurtdışında başarıyla tamamladığımız prestijli projelerimizden bazıları.", viewAll: "Tüm Referansları Gör", investor: "Yatırımcı", location: "Lokasyon", capacity: "Kapasite", status: "Durum" },
    projectsPage: { title: "Referanslarımız", filterAll: "Tümü", filterOngoing: "Devam Eden", filterCompleted: "Tamamlanan", sectorAll: "Tüm Sektörler", sectorHotel: "Otel", sectorResidential: "Konut", sectorIndustrial: "Endüstriyel", sectorInfrastructure: "Altyapı", sectorCommercial: "Ticari" },
    applications: { title: "Uygulama Örnekleri", subtitle: "Sahadan örnek uygulamalarımız ve iş tanımları.", viewDetails: "İncele" },
    footer: { desc: "Yüksek kaliteli, verimli ve uygun maliyetli binalar ve tesisler.", contact: "İletişim", quickLinks: "Hızlı Linkler", rights: "Tüm hakları saklıdır.", kvkk: "KVKK", privacy: "Gizlilik Politikası", cookies: "Çerez Politikası" },
    contact: { address: "Adres", phone: "Telefon", email: "E-posta", whatsapp: "WhatsApp'tan Yazın" }
  },
  en: {
    nav: { about: "About Us", services: "Services", projects: "References", applications: "Applications", contact: "Contact" },
    hero: { title: "AECON", subtitle: "MEP ENGINEERING", desc: "Design, Consulting & Contracting Inc.", viewProjects: "Our Projects", contactUs: "Contact Us" },
    about: { 
      title: "About Us", 
      p1: "AECON & DEMEKS MEP Engineering Inc. was established in Dec. 2014 by an experienced team that prioritizes customer satisfaction. The company operates both domestically and internationally, serving public and private sectors, particularly in projects such as hotels and hospitality facilities.", 
      p2: "It provides services in mechanical installation design, contracting, and industrial applications, specializing in design consultancy, engineering, and contracting.", 
      p3: "The purpose of AECON's establishment can be summarized as utilizing the experience of its founders and team in a new formation to construct high-quality, efficient, and problem-free buildings and facilities at an affordable cost.", 
      p4: "Our company operates in the fields of mechanical and industrial applications, offering project planning, design consultancy, engineering, and contracting services." 
    },
    services: { title: "Our Expertise", subtitle: "HVAC • PLUMBING • FIRE FIGHTING • BMS • DESIGN, CONSULTING & CONTRACTING", bldg: "A.1 Building Mechanical Installations", ind: "A.2 Industrial Applications" },
    servicesPage: {
      title: "Our Services",
      subtitle: "Our areas of expertise and all other engineering, contracting, and consulting services we offer.",
      otherServicesTitle: "Other Services",
      electricalTitle: "Electrical Services",
      mechanicalTitle: "Mechanical Services",
      viewDetails: "Other Services / Details",
      items: {
        elec: { title: "Electrical & Weak Current Installations", desc: "Installation of Medium Voltage (MV), Low Voltage (LV), lighting, fire detection, data/telephone, CCTV, and access control systems." },
        panel: { title: "Electrical Panel Manufacturing", desc: "Design and production of LV distribution panels, MCC (Motor Control Center) panels, compensation, and automation panels." },
        auto: { title: "Automation and Smart Building Systems", desc: "Building automation (BMS), energy monitoring, and smart lighting systems integration." },
        renew: { title: "Renewable Energy Systems", desc: "Current energy solutions such as solar power plant (SPP) installations and rooftop SPP projects." },
        mech: { title: "Custom Mechanical Manufacturing", desc: "Custom steel structure manufacturing, tank manufacturing, custom chassis or skid-mounted system manufacturing." },
        energy: { title: "Energy Efficiency and Management", desc: "Analysis of energy consumption in facilities, development and implementation of energy efficiency projects (VAP)." },
        test: { title: "Testing, Commissioning, and Validation", desc: "Testing and commissioning of installed systems according to international standards, and validation (IQ, OQ, PQ) services." },
        maint: { title: "Periodic Maintenance and Operation", desc: "Planned maintenance, fault repair, and facility operation/management services provided after the delivery of facilities." },
        eng: { title: "Design and Engineering", desc: "From-scratch concept design of systems, drawing of application projects, and BIM (Building Information Modeling) services." }
      }
    },
    projects: { title: "Featured References", subtitle: "Some of our prestigious completed projects domestically and internationally.", viewAll: "View All References", investor: "Investor", location: "Location", capacity: "Capacity", status: "Status" },
    projectsPage: { title: "Our References", filterAll: "All", filterOngoing: "Ongoing", filterCompleted: "Completed", sectorAll: "All Sectors", sectorHotel: "Hotel", sectorResidential: "Residential", sectorIndustrial: "Industrial", sectorInfrastructure: "Infrastructure", sectorCommercial: "Commercial" },
    applications: { title: "Application Examples", subtitle: "Examples of our field applications and job descriptions.", viewDetails: "View Details" },
    footer: { desc: "High-quality, efficient, and problem-free buildings and facilities at an affordable cost.", contact: "Contact", quickLinks: "Quick Links", rights: "All rights reserved.", kvkk: "KVKK", privacy: "Privacy Policy", cookies: "Cookie Policy" },
    contact: { address: "Address", phone: "Phone", email: "Email", whatsapp: "Message on WhatsApp" }
  },
  az: {
    nav: { about: "Haqqımızda", services: "Xidmətlər", projects: "Referanslar", applications: "Tətbiqlər", contact: "Əlaqə" },
    hero: { title: "AECON", subtitle: "MEP ENGINEERING", desc: "Design, Consulting & Contracting Inc.", viewProjects: "Layihələrimiz", contactUs: "Bizimlə Əlaqə" },
    about: { 
      title: "Haqqımızda", 
      p1: "AECON & DEMEKS MEP Engineering Inc. müştəri məmnuniyyətini ön planda tutan təcrübəli bir komanda tərəfindən 2014-cü ilin dekabrında qurulmuşdur. Şirkət həm ölkə daxilində, həm də xaricdə xidmət göstərir.", 
      p2: "Mexaniki quraşdırma dizaynı, podrat və sənaye tətbiqləri sahəsində xidmətlər təqdim edir.", 
      p3: "AECON-un qurulma məqsədi, yüksək keyfiyyətli, səmərəli və problemsiz binaları uyğun qiymətə inşa etməkdir.", 
      p4: "Şirkətimiz mexaniki və sənaye tətbiqləri sahəsində fəaliyyət göstərir, layihə planlaşdırma və mühəndislik xidmətləri təklif edir." 
    },
    services: { title: "Ekspertiza Sahələrimiz", subtitle: "HVAC • PLUMBING • FIRE FIGHTING • BMS • DESIGN, CONSULTING & CONTRACTING", bldg: "A.1 Bina Mexaniki Quraşdırmaları", ind: "A.2 Sənaye Tətbiqləri" },
    servicesPage: {
      title: "Xidmətlərimiz",
      subtitle: "Ekspertiza sahələrimiz və təklif etdiyimiz bütün digər mühəndislik, podrat və məsləhət xidmətləri.",
      otherServicesTitle: "Digər Xidmətlərimiz",
      electricalTitle: "Elektrik Xidmətləri",
      mechanicalTitle: "Mexanika Xidmətləri",
      viewDetails: "Digər Xidmətlər / Ətraflı",
      items: {
        elec: { title: "Elektrik və Zəif Axın Quraşdırmaları", desc: "Orta Gərginlik (OG), Aşağı Gərginlik (AG), işıqlandırma, yanğın aşkarlama, məlumat/telefon, CCTV və kartlı keçid sistemlərinin quraşdırılması." },
        panel: { title: "Elektrik Panosu İstehsalı", desc: "AG paylama panoları, MCC (Motor Nəzarət Mərkəzi) panoları, kompensasiya və avtomatlaşdırma panolarının dizaynı və istehsalı." },
        auto: { title: "Avtomatlaşdırma və Ağıllı Bina Sistemləri", desc: "Bina avtomatlaşdırılması (BMS), enerji izləmə və ağıllı işıqlandırma sistemlərinin inteqrasiyası." },
        renew: { title: "Bərpa Olunan Enerji Sistemləri", desc: "Günəş elektrik stansiyalarının (GES) quraşdırılması və dam tipli GES layihələri kimi müasir enerji həlləri." },
        mech: { title: "Xüsusi Mexaniki İstehsallar", desc: "Xüsusi polad konstruksiya istehsalı, çən istehsalı, xüsusi şassi və ya skid montajlı sistem istehsalı." },
        energy: { title: "Enerji Səmərəliliyi və İdarəetmə", desc: "Müəssisələrdə enerji istehlakının təhlili, enerji səmərəliliyini artıran layihələrin (VAP) işlənib hazırlanması və həyata keçirilməsi." },
        test: { title: "Test, İstismara Vermə və Validasiya", desc: "Quraşdırılmış sistemlərin beynəlxalq standartlara uyğun sınaqdan keçirilməsi, istismara verilməsi və validasiya (IQ, OQ, PQ) xidmətləri." },
        maint: { title: "Dövri Baxım və İstismar", desc: "Təsislərin təhvil verilməsindən sonra planlı baxım, nasazlıqların təmiri və təsisin istismarı/idarə edilməsi xidmətləri." },
        eng: { title: "Layihələndirmə və Mühəndislik", desc: "Sistemlərin sıfırdan konseptual dizaynı, tətbiq layihələrinin çəkilməsi və BIM (Bina Məlumat Modelləşdirməsi) xidmətləri." }
      }
    },
    projects: { title: "Önə Çıxan Referanslar", subtitle: "Uğurla tamamladığımız prestijli layihələrimiz.", viewAll: "Bütün Referanslara Bax", investor: "İnvestor", location: "Məkan", capacity: "Tutum", status: "Status" },
    projectsPage: { title: "Referanslarımız", filterAll: "Hamısı", filterOngoing: "Davam edən", filterCompleted: "Tamamlanmış", sectorAll: "Bütün Sektorlar", sectorHotel: "Otel", sectorResidential: "Yaşayış", sectorIndustrial: "Sənaye", sectorInfrastructure: "İnfrastruktur", sectorCommercial: "Ticarət" },
    applications: { title: "Tətbiq Nümunələri", subtitle: "Sahədən tətbiq nümunələrimiz və iş təsvirləri.", viewDetails: "Ətraflı" },
    footer: { desc: "Yüksək keyfiyyətli, səmərəli və uyğun qiymətli binalar və təsislər.", contact: "Əlaqə", quickLinks: "Sürətli Linklər", rights: "Bütün hüquqlar qorunur.", kvkk: "KVKK", privacy: "Məxfilik Siyasəti", cookies: "Kuki Siyasəti" },
    contact: { address: "Ünvan", phone: "Telefon", email: "E-poçt", whatsapp: "WhatsApp-da yazın" }
  },
  ar: {
    nav: { about: "معلومات عنا", services: "خدماتنا", projects: "المراجع", applications: "تطبيقات", contact: "اتصل بنا" },
    hero: { title: "AECON", subtitle: "MEP ENGINEERING", desc: "Design, Consulting & Contracting Inc.", viewProjects: "مشاريعنا", contactUs: "اتصل بنا" },
    about: { 
      title: "معلومات عنا", 
      p1: "تأسست شركة AECON & DEMEKS MEP Engineering Inc. في ديسمبر 2014 من قبل فريق من ذوي الخبرة يعطي الأولوية لرضا العملاء.", 
      p2: "تقدم خدمات في تصميم التركيبات الميكانيكية والمقاولات والتطبيقات الصناعية.", 
      p3: "الغرض من إنشاء AECON هو الاستفادة من خبرة مؤسسيها وفريقها لبناء مباني ومرافق عالية الجودة وفعالة وخالية من المشاكل بتكلفة معقولة.", 
      p4: "تعمل شركتنا في مجالات التطبيقات الميكانيكية والصناعية، وتقدم خدمات تخطيط المشاريع واستشارات التصميم والهندسة والمقاولات." 
    },
    services: { title: "خبراتنا", subtitle: "HVAC • PLUMBING • FIRE FIGHTING • BMS • DESIGN, CONSULTING & CONTRACTING", bldg: "A.1 التركيبات الميكانيكية للمباني", ind: "A.2 التطبيقات الصناعية" },
    servicesPage: {
      title: "خدماتنا",
      subtitle: "مجالات خبرتنا وجميع خدمات الهندسة والمقاولات والاستشارات الأخرى التي نقدمها.",
      otherServicesTitle: "خدمات أخرى",
      electricalTitle: "الخدمات الكهربائية",
      mechanicalTitle: "الخدمات الميكانيكية",
      viewDetails: "خدمات أخرى / تفاصيل",
      items: {
        elec: { title: "التركيبات الكهربائية والتيار الخفيف", desc: "تركيب أنظمة الجهد المتوسط (MV) والجهد المنخفض (LV) والإضاءة والكشف عن الحرائق والبيانات/الهاتف وكاميرات المراقبة وأنظمة التحكم في الوصول." },
        panel: { title: "تصنيع اللوحات الكهربائية", desc: "تصميم وإنتاج لوحات توزيع الجهد المنخفض، ولوحات مركز تحكم المحركات (MCC)، ولوحات التعويض والأتمتة." },
        auto: { title: "الأتمتة وأنظمة المباني الذكية", desc: "أتمتة المباني (BMS)، ومراقبة الطاقة، وتكامل أنظمة الإضاءة الذكية." },
        renew: { title: "أنظمة الطاقة المتجددة", desc: "حلول الطاقة الحالية مثل تركيب محطات الطاقة الشمسية (SPP) ومشاريع SPP على الأسطح." },
        mech: { title: "التصنيع الميكانيكي المخصص", desc: "تصنيع الهياكل الفولاذية المخصصة، وتصنيع الخزانات، وتصنيع الهياكل المخصصة أو الأنظمة المثبتة على قواعد." },
        energy: { title: "كفاءة الطاقة وإدارتها", desc: "تحليل استهلاك الطاقة في المرافق، وتطوير وتنفيذ مشاريع كفاءة الطاقة (VAP)." },
        test: { title: "الاختبار والتشغيل والتحقق", desc: "اختبار وتشغيل الأنظمة المثبتة وفقًا للمعايير الدولية، وخدمات التحقق (IQ, OQ, PQ)." },
        maint: { title: "الصيانة الدورية والتشغيل", desc: "الصيانة المخططة، وإصلاح الأعطال، وخدمات تشغيل/إدارة المرافق المقدمة بعد تسليم المرافق." },
        eng: { title: "التصميم والهندسة", desc: "التصميم المفاهيمي للأنظمة من الصفر، ورسم مشاريع التطبيق، وخدمات نمذجة معلومات البناء (BIM)." }
      }
    },
    projects: { title: "المراجع المميزة", subtitle: "بعض مشاريعنا المرموقة المكتملة محليًا ودوليًا.", viewAll: "عرض كل المراجع", investor: "المستثمر", location: "الموقع", capacity: "السعة", status: "الحالة" },
    projectsPage: { title: "مراجعنا", filterAll: "الكل", filterOngoing: "مستمر", filterCompleted: "مكتمل", sectorAll: "جميع القطاعات", sectorHotel: "فندق", sectorResidential: "سكني", sectorIndustrial: "صناعي", sectorInfrastructure: "بنية تحتية", sectorCommercial: "تجاري" },
    applications: { title: "أمثلة التطبيق", subtitle: "أمثلة على تطبيقاتنا الميدانية وأوصاف الوظائف.", viewDetails: "عرض التفاصيل" },
    footer: { desc: "مباني ومرافق عالية الجودة وفعالة وخالية من المشاكل بتكلفة معقولة.", contact: "اتصال", quickLinks: "روابط سريعة", rights: "كل الحقوق محفوظة.", kvkk: "KVKK", privacy: "سياسة الخصوصية", cookies: "سياسة ملفات الارتباط" },
    contact: { address: "العنوان", phone: "هاتف", email: "بريد إلكتروني", whatsapp: "راسلنا على واتساب" }
  }
};
