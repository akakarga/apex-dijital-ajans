import { assetUrl } from './brand';

export interface AgencyService {
  id: string;
  categoryId: number;
  name: string;
  summary: string;
  process: string;
  deliverables: string[];
}

export interface ServiceCategory {
  id: number;
  shortLabel: string;
  name: string;
  pillarSlug: string;
  image: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 1,
    shortLabel: 'Web & E‑Ticaret',
    name: 'Web Sitesi, E‑Ticaret ve Dijital Altyapı',
    pillarSlug: 'web-ve-eticaret',
    image: assetUrl('/images/web-dark-desk.jpg'),
  },
  {
    id: 2,
    shortLabel: 'Yapay Zekâ & Otomasyon',
    name: 'Yapay Zekâ ve İş Süreci Otomasyonu',
    pillarSlug: 'yapay-zeka-otomasyon',
    image: assetUrl('/images/ai-workflow-dark.jpg'),
  },
  {
    id: 3,
    shortLabel: 'Özel Yazılım & Mobil',
    name: 'Özel Yazılım, Web Panelleri ve Mobil Uygulama',
    pillarSlug: 'ozel-yazilim-mobil',
    image: assetUrl('/images/software-dark-studio.jpg'),
  },
  {
    id: 4,
    shortLabel: 'Sosyal Medya & Video',
    name: 'Sosyal Medya, Video Prodüksiyon ve Yayıncılık',
    pillarSlug: 'sosyal-medya-reklam',
    image: assetUrl('/images/media-cinema-set.jpg'),
  },
  {
    id: 5,
    shortLabel: 'Reklam & SEO',
    name: 'Dijital Reklam, SEO ve Performans Pazarlama',
    pillarSlug: 'sosyal-medya-reklam',
    image: assetUrl('/images/svc-media.jpg'),
  },
  {
    id: 6,
    shortLabel: 'Marka & 3D Tasarım',
    name: 'Marka Kimliği, Grafik, 3D ve Sunumlar',
    pillarSlug: 'marka-ve-3d-tasarim',
    image: assetUrl('/images/svc-brand.jpg'),
  },
  {
    id: 7,
    shortLabel: 'Etkinlik & PR',
    name: 'Etkinlik, Sponsorluk, PR ve Topluluk',
    pillarSlug: 'sosyal-medya-reklam',
    image: assetUrl('/images/pr-event-stage.jpg'),
  },
  {
    id: 8,
    shortLabel: 'Sanayi & B2B',
    name: 'Sanayi, Mühendislik ve Kurumsal Dönüşüm',
    pillarSlug: 'sanayi-ve-b2b',
    image: assetUrl('/images/svc-industry.jpg'),
  },
  {
    id: 9,
    shortLabel: 'İnteraktif & 360°',
    name: 'İnteraktif Deneyim, 360° ve Özel Kreatif',
    pillarSlug: 'marka-ve-3d-tasarim',
    image: assetUrl('/images/interactive-360-space.jpg'),
  },
];

export const AGENCY_SERVICES: AgencyService[] = [
  // Kategori 1: Web & E-Ticaret
  {
    id: 'web-landing',
    categoryId: 1,
    name: 'Tek Sayfalık Dönüşüm Sitesi',
    summary: 'Reklam ve kampanyalar için hızlı açılan, doğrudan WhatsApp ve form dönüşümü toplayan sayfa.',
    process:
      'Kampanyanızın veya tek bir ana hizmetinizin teklifini netleştiren, dikkat dağıtmadan ziyaretçiyi doğrudan mesaj ya da talep formuna götüren yüksek dönüşümlü sayfa tasarlayıp yayına alıyoruz.',
    deliverables: [
      'Reklam metinleriyle birebir uyumlu net sayfa kurgusu',
      'Mobilde saniyeler içinde açılan hafif ön yüz kodlaması',
      'WhatsApp, form ve reklam dönüşüm pikseli bağlantıları',
    ],
  },
  {
    id: 'web-kurumsal',
    categoryId: 1,
    name: 'Kurumsal Web Sitesi',
    summary: 'Mobil uyumlu, hızlı, kolay yönetilebilir ve arama motorlarına hazır kurumsal vitrin.',
    process:
      'Markanızın hizmetlerini, çalışma yaklaşımını ve iletişim akışını sade bir sayfa mimarisinde birleştiriyor; tüm cihazlarda kusursuz çalışan, teknik olarak temiz bir kurumsal web sitesi inşa ediyoruz.',
    deliverables: [
      'Marka kimliğine özel özgün arayüz tasarımı ve kodlama',
      'İçerik güncellemesi kolay yönetim yapısı ve teknik SEO',
      'Google Analytics, Haritalar ve hızlı iletişim kurulumu',
    ],
  },
  {
    id: 'web-cok-dilli',
    categoryId: 1,
    name: 'Çok Dilli İhracat, Sağlık Turizmi ve Otel Sitesi',
    summary: 'Birden fazla dilde yurt dışı müşteri veya hasta taleplerini doğrudan ekibinize taşıyan altyapı.',
    process:
      'Yurt dışı alıcıların kendi dillerinde güvenle bilgi alabileceği, her dil için arama motorlarına uyumlu ayrı URL ve doğrudan WhatsApp/talep yönlendirmesi sunan çok dilli web altyapısı kuruyoruz.',
    deliverables: [
      'Dil bazlı temiz URL ve çok dilli içerik mimarisi',
      'Ülke ve dil kırılımına göre ayrı iletişim yönlendirmesi',
      'Hızlı global erişim, teknik SEO ve rezervasyon/talep formu',
    ],
  },
  {
    id: 'web-yenileme',
    categoryId: 1,
    name: 'Mevcut Web Sitesi Yenileme ve Hızlandırma',
    summary: 'Eski, yavaş veya mobilde bozuk çalışan sitenin modern ve hızlı mimariye taşınması.',
    process:
      'Mevcut sitenizin tasarım, hız ve arama sıralaması sorunlarını analiz ediyor; Google sıralamanızı koruyan 301 yönlendirmelerle sitenizi modern, akıcı ve mobil öncelikli bir yapıya taşıyoruz.',
    deliverables: [
      'Mevcut site denetimi ve sıralama koruyan URL haritası',
      'Modern arayüz yenileme ve görsel/kod hız optimizasyonu',
      'Mobil uyumluluk, form ve dönüşüm akışı iyileştirmesi',
    ],
  },
  {
    id: 'web-eticaret',
    categoryId: 1,
    name: 'E‑Ticaret Mağaza Kurulumu',
    summary: 'Sanal POS, kargo bağlantısı ve modern ürün vitriniyle kendi alan adınızdan doğrudan satış.',
    process:
      'Ürün yapınıza en uygun e‑ticaret altyapısını seçip vitrin tasarımı, kategori düzeni, ödeme sistemi ve kargo entegrasyonunu uçtan uca kurarak ilk satışa hazır mağaza teslim ediyoruz.',
    deliverables: [
      'Ödeme (sanal POS) ve kargo firması entegrasyonları',
      'Mobilde hızlı sepet ve kolay ödeme deneyimi tasarımı',
      'Ürün/stok yükleme düzeni ve reklam dönüşüm pikselleri',
    ],
  },
  {
    id: 'web-pazaryeri',
    categoryId: 1,
    name: 'Pazaryeri Kurulum ve Mağaza Yönetimi',
    summary: 'Trendyol, Hepsiburada, Amazon ve benzeri kanallarda mağaza açılışı, stok bağlantısı ve düzen.',
    process:
      'Pazaryeri mağazalarınızın vitrin tasarımını, kategori/özellik eşleştirmelerini ve stok senkronizasyonunu düzenleyerek ürün görünürlüğünü ve sipariş verimliliğini artırıyoruz.',
    deliverables: [
      'Mağaza kurulumu, vitrin görselleri ve kategori optimizasyonu',
      'Arama uyumlu ürün başlığı ve açıklama standartları',
      'Kendi mağazanızla ortak stok ve sipariş takibi düzeni',
    ],
  },
  {
    id: 'web-qr-siparis',
    categoryId: 1,
    name: 'Komisyonsuz QR Menü ve Online Sipariş',
    summary: 'Restoran, kafe, klinik ve oteller için komisyonsuz dijital menü, masa siparişi ve rezervasyon.',
    process:
      'Müşterilerinizin uygulama indirmeden saniyeler içinde menünüze ulaşıp doğrudan masa veya paket siparişi verebileceği, aracı komisyonu olmayan hızlı QR ve web sipariş sistemi kuruyoruz.',
    deliverables: [
      'Görselli, anında güncellenebilir dijital QR menü',
      'Masa siparişi, paket sipariş veya randevu/rezervasyon akışı',
      'Masaüstü QR baskı şablonları ve WhatsApp sipariş bağlantısı',
    ],
  },
  {
    id: 'web-nfc-kartvizit',
    categoryId: 1,
    name: 'Dijital Kartvizit (NFC / QR) ve Ekip Profili',
    summary: 'Satış ve yönetim ekipleri için anında güncellenen, tek dokunuşla rehbere eklenen dijital kimlik.',
    process:
      'Ekibinizin her üyesi için markanıza özel mobil profil sayfaları hazırlıyor; NFC kart veya QR kod okutulduğunda iletişim bilgilerinin, kataloğun ve konumun tek tıkla kaydedilmesini sağlıyoruz.',
    deliverables: [
      'Marka kimliğine uyumlu kişisel ve kurumsal profil sayfaları',
      'Tek dokunuşla rehbere ekleme (vCard) ve WhatsApp bağlantısı',
      'NFC/QR kart baskısına hazır tasarım dosyaları',
    ],
  },
  {
    id: 'web-lms',
    categoryId: 1,
    name: 'Online Kurs, Akademi ve Üyelik Portalı',
    summary: 'Video eğitim, üyelik, ödeme ve öğrenci takibini tek platformda toplayan sistem.',
    process:
      'Eğitim içeriklerinizi güvenli biçimde sunabileceğiniz, öğrenci kaydı, ders ilerleme takibi, ödeme ve sertifika süreçlerini otomatikleştiren kurumsal akademi portalı kuruyoruz.',
    deliverables: [
      'Ders, modül ve güvenli video içerik yönetim paneli',
      'Online ödeme, üyelik yetkisi ve ilerleme takibi',
      'Otomatik sertifika veya topluluk alanı entegrasyonu',
    ],
  },
  {
    id: 'web-bakim',
    categoryId: 1,
    name: 'Web Bakım, Güvenlik ve Yedekleme',
    summary: 'Düzenli yedekleme, hız takibi, güvenlik güncellemeleri ve sürekli teknik destek.',
    process:
      'Yayındaki web sitenizin kesintisiz, güvenli ve güncel kalması için otomatik yedekleme, SSL/güvenlik kontrolleri, performans izleme ve içerik güncellemelerini düzenli yürütüyoruz.',
    deliverables: [
      'Otomatik periyodik yedekleme ve kesinti izleme',
      'Güvenlik, eklenti/paket ve hız optimizasyonu bakımı',
      'Hızlı içerik güncelleme ve teknik destek hattı',
    ],
  },

  // Kategori 2: Yapay Zekâ & Otomasyon
  {
    id: 'ai-whatsapp',
    categoryId: 2,
    name: '7/24 AI WhatsApp Müşteri ve Satış Asistanı',
    summary: 'İşletmenizin dili ve bilgileriyle eğitilmiş, mesai dışında dahi anında yanıt veren asistan.',
    process:
      'Hizmet bilgilerinizi, sık sorulan soruları ve konuşma tonunuzu sisteme tanımlıyor; gelen WhatsApp mesajlarını saniyeler içinde doğru yanıtlayıp sıcak talepleri ekibinize aktaran akışı kuruyoruz.',
    deliverables: [
      'İşletmenize özel bilgi tabanı ve doğal konuşma senaryoları',
      'Sıcak müşteri taleplerinde anlık ekip devri ve bildirim',
      'Görüşme özeti ve müşteri verisi kayıt otomasyonu',
    ],
  },
  {
    id: 'ai-instagram',
    categoryId: 2,
    name: 'Instagram DM ve Yorum Otomasyonu',
    summary: 'Gönderi yorumlarına ve DM mesajlarına otomatik yanıt, link ve talep yönlendirme akışı.',
    process:
      'Reels ve gönderilerinize gelen yorumlara anında yanıt verip ilgili müşteriyi DM üzerinden ürün, randevu veya WhatsApp hattına yönlendiren resmi API uyumlu akışlar kuruyoruz.',
    deliverables: [
      'Anahtar kelime bazlı yorum ve DM karşılama kurguları',
      'Katalog, randevu veya WhatsApp hattına otomatik yönlendirme',
      'Gelen taleplerin düzenli tablo veya CRM kaydı',
    ],
  },
  {
    id: 'ai-randevu',
    categoryId: 2,
    name: 'Otomatik Randevu, Hatırlatma ve Yorum Akışı',
    summary: 'Takvim kaydı, otomatik randevu hatırlatması ve işlem sonrası Google yorum yönlendirmesi.',
    process:
      'Randevu kaydından önceki hatırlatma mesajına ve hizmet sonrası memnuniyet/Google yorum davetine kadar tüm müşteri iletişimini el değmeden çalışan tek akışa dönüştürüyoruz.',
    deliverables: [
      'Canlı takvim bağlantılı randevu alma ve onay mesajı',
      'Randevu öncesi otomatik hatırlatma ile iptal oranını düşürme',
      'İşlem sonrası Google Haritalar yorum yönlendirme akışı',
    ],
  },
  {
    id: 'ai-crm',
    categoryId: 2,
    name: 'Müşteri Takip ve Mini‑CRM Otomasyonu',
    summary: 'Web, reklam ve mesajlardan gelen tüm müşteri taleplerinin tek ekranda düzenli takibi.',
    process:
      'Web formu, Meta reklamları ve WhatsApp’tan gelen tüm aday müşterileri otomatik olarak tek bir takip panosuna topluyor; aranan, teklif bekleyen ve kapanan işleri hatırlatmalarla düzenliyoruz.',
    deliverables: [
      'Tüm dijital kanallardan otomatik müşteri kaydı toplama',
      'Aşama bazlı satış takip ekranı ve geri dönüş hatırlatmaları',
      'Ekip içi görev atama ve haftalık talep özeti',
    ],
  },
  {
    id: 'ai-pdf-teklif',
    categoryId: 2,
    name: 'Otomatik PDF Teklif ve Rapor Üretimi',
    summary: 'Girilen bilgilere göre saniyeler içinde markalı PDF teklif ve özet rapor üreten sistem.',
    process:
      'Satış ekibinizin her seferinde Word veya Excel düzenlemesi yerine, basit bir formdan marka kimliğinize uygun logolu, düzenli ve hatasız PDF teklif üreten otomasyonu kuruyoruz.',
    deliverables: [
      'Marka kimliğinize özel kurumsal PDF teklif şablonu',
      'Form veya panel verisinden tek tıkla otomatik PDF oluşturma',
      'Üretilen teklifin arşivlenmesi ve paylaşım kolaylığı',
    ],
  },
  {
    id: 'ai-coklu-otomasyon',
    categoryId: 2,
    name: 'Çoklu Sistem İş Akışı Otomasyonu',
    summary: 'E-posta, form, CRM, tablo ve fatura araçlarını birbirine bağlayan otomatik veri aktarımı.',
    process:
      'Ekibinizin her gün elle kopyalayıp yapıştırdığı tekrarlayan ofis işlerini haritalıyor; kullandığınız yazılımları API ve otomasyon senaryolarıyla kesintisiz haberleştiriyoruz.',
    deliverables: [
      'Mevcut araçların süreç haritası ve darboğaz analizi',
      'Hata bildirimli, güvenilir otomatik veri aktarım akışları',
      'Senaryo dokümantasyonu ve ekip kullanım devri',
    ],
  },
  {
    id: 'ai-bilgi-bankasi',
    categoryId: 2,
    name: 'Şirket İçi Yapay Zekâ Bilgi Asistanı',
    summary: 'Katalog, teknik föy ve prosedür belgelerinizden ekibinize kaynak göstererek yanıt veren iç asistan.',
    process:
      'Şirket içi teknik belgelerinizi, ürün kataloglarınızı ve çalışma prosedürlerinizi güvenli bir bilgi havuzunda toplayarak ekibinizin aradığı bilgiye saniyeler içinde kaynaklı ulaşmasını sağlıyoruz.',
    deliverables: [
      'Kurum belgelerine dayalı güvenli iç arama ve soru‑cevap ekranı',
      'Yetkili personel erişim kontrolü ve güncel belge ekleme kolaylığı',
      'Uydurma yanıtı engelleyen kaynak referanslı çıktı düzeni',
    ],
  },
  {
    id: 'ai-sesli-asistan',
    categoryId: 2,
    name: 'Sesli Yapay Zekâ Çağrı Karşılama',
    summary: 'Gelen telefonları karşılayan, ön bilgi alan ve randevu oluşturan doğal sesli asistan.',
    process:
      'Yoğun saatlerde veya mesai dışında cevapsız kalan çağrıları doğal Türkçe konuşabilen sesli asistanla karşılıyor; arayanın ihtiyacını ve iletişim bilgisini anında ekibinize aktarıyoruz.',
    deliverables: [
      'Doğal Türkçe sesli karşılama senaryosu ve yönlendirme',
      'Ön bilgi toplama, randevu kaydı ve canlı personel aktarımı',
      'Çağrı özeti ve kayıtlı talep bildirim akışı',
    ],
  },
  {
    id: 'ai-gorsel-icerik',
    categoryId: 2,
    name: 'Yapay Zekâ Destekli Ürün Görseli ve Reklam Varyasyonu',
    summary: 'E-ticaret ve kampanyalar için yüksek kaliteli ürün görseli ve hızlı reklam varyasyonları.',
    process:
      'Ürünlerinizin ham fotoğraflarından tutarlı ışık, renk ve marka diline sahip stüdyo kalitesinde sahneler ve reklam testleri için çoklu görsel varyasyonlar üretiyoruz.',
    deliverables: [
      'Marka tonuna uyumlu temiz ürün ve atmosfer görselleri',
      'Farklı mecra ölçülerine (kare, dikey, yatay) hazır setler',
      'Reklam A/B testi için tutarlı görsel varyasyonları',
    ],
  },

  // Kategori 3: Özel Yazılım & Mobil
  {
    id: 'sw-kobi-panel',
    categoryId: 3,
    name: 'Özel İşletme, Bayi ve Sipariş Yönetim Paneli',
    summary: 'WhatsApp ve Excel kayıtlarını birleştiren, bayi, sipariş, stok ve cari takibini tek yerde toplayan panel.',
    process:
      'İşletmenizin sipariş alma, onaylama, stok düşme ve bayi takip adımlarını analiz edip her rolün yalnızca yetkili olduğu ekranı gördüğü hızlı ve güvenli bir web paneli geliştiriyoruz.',
    deliverables: [
      'Rol ve yetki bazlı yönetim, bayi ve operasyon ekranları',
      'Sipariş, stok, cari ve onay akışı veritabanı mimarisi',
      'Dışa aktarılabilir raporlar ve tam kaynak kod teslimi',
    ],
  },
  {
    id: 'sw-mvp',
    categoryId: 3,
    name: 'Girişimler İçin Hızlı Ürün ve SaaS Geliştirme',
    summary: 'İş fikrinizi hızla gerçek kullanıcıların test edebileceği çalışan web ürününe dönüştürme.',
    process:
      'Ürününüzün çekirdek değerini gereksiz karmaşadan ayırıp netleştiriyor; gerçek kullanıcı kaydı, ödeme veya temel iş akışıyla çalışan ölçeklenebilir ilk sürümü hayata geçiriyoruz.',
    deliverables: [
      'Ürün kapsam mimarisi ve tıklanabilir arayüz prototipi',
      'Üyelik, veritabanı ve çekirdek özelliklerin geliştirilmesi',
      'Canlı bulut yayını ve sonraki geliştirme yol haritası',
    ],
  },
  {
    id: 'sw-mobil',
    categoryId: 3,
    name: 'iOS ve Android Mobil Uygulama',
    summary: 'Müşteri sadakati, saha ekibi veya hizmet rezervasyonu için çift platform mobil uygulama.',
    process:
      'Hem iOS hem Android cihazlarda akıcı çalışan, bildirim, üyelik ve arka uç API bağlantılarıyla eksiksiz tasarlanmış mobil uygulamayı mağaza yayınına hazır hale getiriyoruz.',
    deliverables: [
      'iOS ve Android uyumlu modern mobil arayüz ve geliştirme',
      'Anlık bildirim, kullanıcı hesabı ve sunucu bağlantıları',
      'App Store ve Google Play yayın hazırlığı ve testleri',
    ],
  },
  {
    id: 'sw-sahada-ekip',
    categoryId: 3,
    name: 'Saha Servis ve Ekip Takip Uygulaması',
    summary: 'Teknik servis, kurulum veya dağıtım ekipleri için mobil iş emri, fotoğraf ve onay akışı.',
    process:
      'Sahadaki ekibinizin görev listesini telefondan görmesini, işlem öncesi/sonrası fotoğraf yüklemesini ve müşteri onayıyla işi kapatmasını sağlayan merkez‑saha uygulamasını kuruyoruz.',
    deliverables: [
      'Saha personeli için kolay kullanımlı mobil görev ekranı',
      'Fotoğraf, not ve dijital müşteri imza/onay kaydı',
      'Merkez ofis için canlı görev durumu ve servis geçmişi paneli',
    ],
  },
  {
    id: 'sw-uiux',
    categoryId: 3,
    name: 'Arayüz Tasarımı (UI/UX) ve Tıklanabilir Prototip',
    summary: 'Kodlamaya geçmeden önce ürünün tüm ekranlarını gerçek kullanıcı akışıyla görüp netleştirme.',
    process:
      'Yazılım geliştirme maliyetine girmeden önce tüm kullanıcı yolculuklarını çiziyor, tıklanabilir Figma prototipi ve bileşen sistemiyle ekip içi tam netlik sağlıyoruz.',
    deliverables: [
      'Kullanıcı akış diyagramı ve ekran mimarisi',
      'Masaüstü ve mobil için tıklanabilir yüksek sadakatli prototip',
      'Yazılım ekibine doğrudan devredilebilir tasarım sistemi',
    ],
  },
  {
    id: 'sw-entegrasyon',
    categoryId: 3,
    name: 'ERP, Muhasebe, Kargo ve Ödeme Entegrasyonu',
    summary: 'Mevcut muhasebe, sanal POS, kargo ve e-ticaret yazılımlarının sorunsuz veri alışverişi.',
    process:
      'Kullandığınız muhasebe, ERP, kargo veya ödeme sistemlerinin API dokümanlarını inceleyip çift yönlü veri senkronizasyonu, hata yönetimi ve günlük kayıt akışını güvenli biçimde bağlıyoruz.',
    deliverables: [
      'Sistemler arası veri eşleştirme ve güvenli API köprüsü',
      'Hata yakalama, tekrar deneme ve işlem kayıt (log) ekranı',
      'Uçtan uca canlı veri doğrulama testleri',
    ],
  },
  {
    id: 'sw-bi',
    categoryId: 3,
    name: 'Yönetici KPI ve Canlı Raporlama Ekranı',
    summary: 'Satış, stok, reklam ve nakit verilerini tek yönetici ekranında net olarak görme.',
    process:
      'Farklı tablolara ve yazılımlara dağılmış verilerinizi tek bir yönetici ekranında birleştirerek günlük ciro, stok devir hızı, reklam dönüşümü ve operasyon metriklerini anlık okunur kılıyoruz.',
    deliverables: [
      'İşletmenize özel temel performans göstergesi (KPI) kurgusu',
      'Otomatik güncellenen sade ve anlaşılır yönetici panosu',
      'Tarih, şube veya ürün bazlı filtreleme ve dışa aktarma',
    ],
  },
  {
    id: 'sw-kod-iyilestirme',
    categoryId: 3,
    name: 'Mevcut Yazılım Devralma ve İyileştirme',
    summary: 'Yarım kalmış, yavaş veya hatalı projelerin denetimi, temizlenmesi ve sürdürülebilir bakımı.',
    process:
      'Mevcut kod tabanınızı güvenlik, performans ve mimari açısından inceliyor; kritik hataları temizleyip projenizi tekrar geliştirilebilir ve güvenilir bir duruma getiriyoruz.',
    deliverables: [
      'Kod, veritabanı ve güvenlik açıkları teşhis raporu',
      'Kritik hata temizliği ve performans hızlandırmaları',
      'Düzenli sürüm yönetimi ve bakım planı',
    ],
  },
  {
    id: 'sw-bulut-guvenlik',
    categoryId: 3,
    name: 'Sunucu, Bulut Altyapı ve Güvenlik Kurulumu',
    summary: 'Yüksek erişilebilirlik, otomatik yedekleme ve güvenli dağıtım mimarisi.',
    process:
      'Uygulamalarınız ve veritabanlarınız için doğru bulut mimarisini kuruyor; SSL, güvenlik duvarı, otomatik yedekleme ve kesintisiz güncelleme hattını yapılandırıyoruz.',
    deliverables: [
      'Bulut sunucu, alan adı, SSL ve erişim güvenliği kurulumu',
      'Otomatik veritabanı yedekleme ve felaket kurtarma testi',
      'Otomatik derleme/yayın (CI/CD) ve çalışma durumu izleme',
    ],
  },

  // Kategori 4: Sosyal Medya & Video
  {
    id: 'med-sosyal-yonetim',
    categoryId: 4,
    name: 'Sosyal Medya Yönetimi ve Yayın Düzeni',
    summary: 'Marka kimliğine uyumlu düzenli içerik planı, görsel tasarım ve profil yönetimi.',
    process:
      'Hedef kitlenizin ilgisini çekecek aylık içerik takvimini oluşturuyor; görsel tasarım, metin yazımı, profil düzeni ve performans takibini markanızın diliyle uyumlu biçimde yürütüyoruz.',
    deliverables: [
      'Aylık içerik stratejisi ve onaylı yayın takvimi',
      'Marka kimliğine uygun gönderi ve hikâye tasarımları',
      'Düzenli etkileşim ve büyüme özeti raporu',
    ],
  },
  {
    id: 'med-reels',
    categoryId: 4,
    name: 'Reels, Shorts ve TikTok Video Kurgusu',
    summary: 'İlk saniyede dikkat yakalayan, izlenme ve mesaj dönüşümü odaklı dikey video kurguları.',
    process:
      'Ham çekimlerinizden veya stüdyo görüntülerinizden ritmi güçlü, temiz tipografili, ilk saniyede izleyiciyi tutan ve net harekete geçirici mesaja sahip dikey videolar kurguluyoruz.',
    deliverables: [
      'Dikkat çekici açılış (hook) ve akıcı ritim kurgusu',
      'Okunaklı alt yazı, renk düzenleme ve ses dengeleme',
      'Instagram, YouTube Shorts ve TikTok formatına hazır teslim',
    ],
  },
  {
    id: 'med-cekim',
    categoryId: 4,
    name: 'Yerinde Fotoğraf, Video ve Ürün Çekimi',
    summary: 'Mekân, ürün, ekip ve üretim sahası için profesyonel fotoğraf ve ticari video prodüksiyonu.',
    process:
      'Çekim öncesi sahne planını hazırlayıp işletmenizde veya stüdyoda doğru ışık ve kadrajla web sitenizde, kataloğunuzda ve sosyal medyada kullanabileceğiniz yüksek kaliteli görseller üretiyoruz.',
    deliverables: [
      'Çekim planı, sanat yönetimi ve yerinde prodüksiyon',
      'Renk ve ışık düzenlemesi tamamlanmış yüksek çözünürlüklü fotoğraflar',
      'Web ve sosyal medya kullanımına hazır kısa video klipleri',
    ],
  },
  {
    id: 'med-drone',
    categoryId: 4,
    name: 'Hava (Drone) ve Tanıtım Filmi Çekimi',
    summary: 'Fabrika, tesis, otel, proje ve etkinlikler için yüksek çözünürlüklü tanıtım filmi.',
    process:
      'Tesisinizin veya projenizin ölçeğini ve üretim gücünü en etkileyici açılardan gösteren hava ve yer çekimlerini birleştirip kurumsal sunum ve web vitrinine hazır tanıtım filmi üretiyoruz.',
    deliverables: [
      'Senaryo akışı, saha ve hava (drone) çekimi',
      'Sinematik kurgu, renk düzenleme ve lisanslı müzik tasarımı',
      'Yatay kurumsal film ve dikey sosyal medya kesitleri',
    ],
  },
  {
    id: 'med-youtube',
    categoryId: 4,
    name: 'YouTube Kanal Yönetimi ve Podcast Prodüksiyonu',
    summary: 'Kurumsal ve kişisel kanallar için bölüm kurgusu, kapak tasarımı ve yayın optimizasyonu.',
    process:
      'Uzun format video ve podcast bölümlerinizi baştan sona kurguluyor; tıklanma odaklı kapak tasarımı, arama uyumlu başlıklar ve bölümden çıkarılan kısa kesitlerle kanalınızı düzenli büyütüyoruz.',
    deliverables: [
      'Uzun bölüm video/ses kurgusu ve temiz ses işleme',
      'Yüksek kontrastlı kapak (thumbnail) ve kanal düzeni',
      'Her bölümden sosyal medya için dikey kısa kesitler',
    ],
  },
  {
    id: 'med-kisisel-marka',
    categoryId: 4,
    name: 'Yönetici, Kurucu ve Uzman Kişisel Marka Yönetimi',
    summary: 'LinkedIn ve Instagram’da güven veren uzman konumlandırması ve düzenli içerik üretimi.',
    process:
      'Kurucu ve uzmanların kendi sektöründeki birikimini yapay durmayan, gerçek ve otoriter bir içerik düzenine dönüştürerek organik güven ve nitelikli iş bağlantıları üretiyoruz.',
    deliverables: [
      'Kişisel konumlandırma, profil düzeni ve içerik sütunları',
      'Kısa görüşmelerden çıkarılan özgün LinkedIn ve video içerikleri',
      'Düzenli yayın planı ve görünürlük analizi',
    ],
  },
  {
    id: 'med-ugc',
    categoryId: 4,
    name: 'Performans Odaklı Reklam Kurguları (UGC)',
    summary: 'E-ticaret ve hizmet markaları için doğal, tıklama odaklı kısa reklam videoları.',
    process:
      'Klasik reklam gibi durup geçilen videolar yerine gerçek kullanım deneyimini anlatan, farklı açılış cümleleriyle test edilebilir yüksek dönüşümlü reklam videoları hazırlıyoruz.',
    deliverables: [
      'Satış psikolojisine uygun senaryo ve açılış varyasyonları',
      'Doğal anlatımlı, yüksek tempolu reklam kurguları',
      'Meta ve TikTok reklam yöneticisine hazır teslim',
    ],
  },
  {
    id: 'med-denetim',
    categoryId: 4,
    name: 'Sosyal Medya ve İçerik Stratejisi Denetimi',
    summary: 'Mevcut hesapların detaylı incelenmesi ve somut içerik planı.',
    process:
      'Mevcut hesaplarınızı biyografi, görsel bütünlük, video performansı ve rakip konumlandırması açısından tek tek inceleyip hemen uygulanabilir net bir iyileştirme raporu sunuyoruz.',
    deliverables: [
      'Mevcut hesap ve rakip karşılaştırma teşhis raporu',
      'İçerik sütunları, görsel dil ve format önerileri',
      'Önceliklendirilmiş ilk ay uygulama yol haritası',
    ],
  },

  // Kategori 5: Reklam & SEO
  {
    id: 'ads-meta',
    categoryId: 5,
    name: 'Meta Ads (Instagram & Facebook) Performans Yönetimi',
    summary: 'Doğru hedefleme, dönüşüm ölçümü ve A/B testleriyle ölçülebilir müşteri talebi.',
    process:
      'Reklam hesabınızın dönüşüm altyapısını doğru kuruyor; hedef kitle, kreatif ve mesaj testleriyle bütçenizi boşa harcamadan WhatsApp, form veya satış dönüşümüne odaklı yönetiyoruz.',
    deliverables: [
      'Business Manager, Pixel ve Conversion API kurulumu',
      'Hedef kitle kırılımı ve çoklu kreatif A/B test kampanyaları',
      'Harcama ve talep maliyetini gösteren şeffaf performans raporu',
    ],
  },
  {
    id: 'ads-google',
    categoryId: 5,
    name: 'Google Arama ve Alışveriş Reklamları',
    summary: 'Hizmetinizi veya ürününüzü o an arayan müşterilere arama sonuçlarında ulaşma.',
    process:
      'Satın alma niyeti yüksek anahtar kelimeleri belirleyip gereksiz tıklamaları engelleyen negatif kelime listeleri ve net reklam metinleriyle doğrudan sıcak müşteri talebi topluyoruz.',
    deliverables: [
      'Anahtar kelime, negatif kelime ve bölge hedefleme mimarisi',
      'Arama, çağrı veya Alışveriş (Shopping) kampanya kurulumu',
      'Dönüşüm izleme ve düzenli teklif optimizasyonu',
    ],
  },
  {
    id: 'ads-linkedin-tiktok',
    categoryId: 5,
    name: 'LinkedIn B2B ve TikTok Reklam Kampanyaları',
    summary: 'Kurumsal karar vericilere veya genç tüketici kitlesine doğrudan erişen kampanya kurgusu.',
    process:
      'B2B karar vericilere unvan ve sektör bazlı LinkedIn kampanyaları ya da yüksek erişimli TikTok reklam akışları kurgulayarak doğru kitleye en verimli kanaldan ulaşıyoruz.',
    deliverables: [
      'Sektör, unvan veya ilgi alanı bazlı nokta atışı hedefleme',
      'Platform diline özel reklam metni ve görsel/video kurgusu',
      'Lead formu ve web sitesi dönüşüm optimizasyonu',
    ],
  },
  {
    id: 'ads-haritalar',
    categoryId: 5,
    name: 'Google Haritalar ve Yerel SEO Optimizasyonu',
    summary: 'Bölgenizdeki aramalarda işletmenizin haritalarda üst sıralarda ve güvenilir görünmesi.',
    process:
      'Google İşletme Profilinizi doğru kategoriler, hizmet listesi, kaliteli fotoğraflar ve yerel anahtar kelimelerle yapılandırarak bölgesel aramalarda telefon ve yol tarifi trafiğini artırıyoruz.',
    deliverables: [
      'Google İşletme Profili kategori, hizmet ve açıklama optimizasyonu',
      'Fotoğraf düzeni, soru‑cevap ve yorum yönetim akışı',
      'Bölgesel arama görünürlüğü ve yerel dizin tutarlılığı',
    ],
  },
  {
    id: 'ads-seo',
    categoryId: 5,
    name: 'Teknik SEO ve Organik Büyüme',
    summary: 'Site hızı, içerik mimarisi ve arama motoru uyumuyla sürdürülebilir organik trafik.',
    process:
      'Sitenizin taranabilirlik, hız, yapılandırılmış veri ve başlık mimarisini teknik olarak temizliyor; müşterilerinizin gerçekten aradığı konulara göre kalıcı organik büyüme planı uyguluyoruz.',
    deliverables: [
      'Teknik SEO denetimi, hız ve dizin (Search Console) iyileştirmesi',
      'Anahtar kelime haritası ve sayfa içi (On‑Page) optimizasyon',
      'Yapılandırılmış veri (Schema) ve aylık sıralama takibi',
    ],
  },
  {
    id: 'ads-cro',
    categoryId: 5,
    name: 'Dönüşüm Optimizasyonu ve Analitik Kurulumu',
    summary: 'Pixel, CAPI ve Analytics kurulumuyla ziyaretçilerin neden ayrıldığını bulup satışa çevirme.',
    process:
      'Mevcut reklam trafiğinizin hangi adımda koptuğunu gerçek veriyle ölçüyor; form, buton, sayfa akışı ve takip etiketlerini düzelterek aynı reklam bütçesinden daha fazla talep üretiyoruz.',
    deliverables: [
      'GA4, Tag Manager, Meta Pixel ve sunucu taraflı takip kurulumu',
      'Kullanıcı davranış ve dönüşüm hunisi darboğaz analizi',
      'Sayfa akışı ve harekete geçirici buton iyileştirme uygulamaları',
    ],
  },
  {
    id: 'ads-eposta',
    categoryId: 5,
    name: 'E‑Posta ve WhatsApp Yeniden Pazarlama Akışları',
    summary: 'Mevcut müşterileri ve yarım kalan sepetleri otomatik akışlarla tekrar satışa döndürme.',
    process:
      'Sitenizi ziyaret eden veya daha önce sizden alışveriş yapan müşterilere doğru zamanda otomatik hatırlatma, sepet kurtarma ve kampanya bildirimleri gönderen izinli iletişim akışları kuruyoruz.',
    deliverables: [
      'Terk edilen sepet ve hoş geldiniz otomasyon senaryoları',
      'Müşteri segmentasyonu ve marka dilinde şablon tasarımı',
      'Açılma, tıklama ve geri kazanılan satış ölçümü',
    ],
  },
  {
    id: 'ads-rakip',
    categoryId: 5,
    name: 'Pazar, Rakip ve Dijital Talep Analizi',
    summary: 'Sektördeki rakiplerin reklam, arama ve konumlandırma haritasını çıkaran net analiz.',
    process:
      'Sektörünüzdeki doğrudan rakiplerin aktif reklamlarını, web mimarilerini, arama hacimlerini ve müşteri yorumlarındaki boşlukları inceleyip size avantaj sağlayacak net strateji raporu hazırlıyoruz.',
    deliverables: [
      'Rakip reklam, web sitesi ve mesaj konumlandırma incelemesi',
      'Bölgesel ve ulusal arama talebi fırsat haritası',
      'En hızlı sonuç verecek kanal ve bütçe önceliklendirme planı',
    ],
  },

  // Kategori 6: Marka & 3D Tasarım
  {
    id: 'brd-logo',
    categoryId: 6,
    name: 'Logo ve Kurumsal Kimlik Tasarımı',
    summary: 'Baskıdan ekrana her boyutta keskin, akılda kalıcı ve zamansız marka görünümü.',
    process:
      'Sektörünüzde sıradanlıktan ayrılan, küçük uygulama ikonundan bina tabelasına kadar her yüzeyde kusursuz okunan vektörel logo, renk sistemi ve kurumsal kırtasiye kimliği tasarlıyoruz.',
    deliverables: [
      'Özgün vektörel logo seti (koyu, açık, tek renk ve ikon sürümleri)',
      'Renk paleti, tipografi seçimi ve temel uygulama örnekleri',
      'Kartvizit, antetli, imza ve sosyal medya profil kiti',
    ],
  },
  {
    id: 'brd-kitap',
    categoryId: 6,
    name: 'Kapsamlı Marka Rehberi',
    summary: 'Logo kullanımı, renk, tipografi ve tüm uygulama kurallarını sabitleyen marka standardı.',
    process:
      'Markanızla çalışan her tasarımcının, matbaanın veya ekibin aynı kaliteyi koruyabilmesi için logo ölçülerinden fotoğraf diline kadar tüm kuralları kapsayan kalıcı bir marka kitabı hazırlıyoruz.',
    deliverables: [
      'Logo geometri, güvenli alan ve yanlış kullanım standartları',
      'Baskı (CMYK/Pantone) ve dijital (RGB/HEX) renk rehberi',
      'Tipografi, grid, görsel dil ve uygulama şablonları',
    ],
  },
  {
    id: 'brd-sunum',
    categoryId: 6,
    name: 'Şirket Profili, Teklif Şablonu ve Yatırımcı Sunumu',
    summary: 'B2B görüşmelerde ve ihracat toplantılarında güven veren modern kurumsal sunum dosyaları.',
    process:
      'Şirketinizin hikâyesini, üretim gücünü ve çözüm kapsamını sade veri görselleriyle anlatan; ekibinizin kolayca düzenleyip paylaşabileceği kurumsal tanıtım ve teklif dosyaları tasarlıyoruz.',
    deliverables: [
      'Anlatım akışı ve içerik sadeleştirme kurgusu',
      'Markaya özel yüksek kaliteli PDF ve düzenlenebilir sunum şablonu',
      'Çok dilli ihracat veya yatırımcı toplantısına hazır mizanpaj',
    ],
  },
  {
    id: 'brd-ambalaj',
    categoryId: 6,
    name: 'Ambalaj, Kutu ve Etiket Tasarımı',
    summary: 'Rafta ve kargoda markanızın kalitesini ilk dokunuşta hissettiren baskıya hazır tasarımlar.',
    process:
      'Ürününüzün fiziksel formuna, malzeme dokusuna ve yasal bilgi yerleşimine uygun, rafta dikkat çeken ve matbaa bıçak izine birebir uyumlu baskıya hazır ambalaj tasarımları hazırlıyoruz.',
    deliverables: [
      'Bıçak izine uygun kutu, şişe veya etiket grafik tasarımı',
      'Üretim öncesi gerçekçi 3D ambalaj önizlemeleri',
      'Matbaa baskısına hazır CMYK, taşma paylı ve gofre/lak katmanlı dosyalar',
    ],
  },
  {
    id: 'brd-katalog',
    categoryId: 6,
    name: 'Basılı ve Dijital Ürün Kataloğu',
    summary: 'Satış ekiplerinin hem fuarda hem WhatsApp’tan anında paylaşabileceği düzenli kataloglar.',
    process:
      'Ürün gruplarınızı kolay taranabilir bir ızgara ve teknik bilgi düzeninde tasarlayarak hem matbaa baskısına hem de mobilde hızlı açılan tıklanabilir dijital PDF sürümüne hazır hale getiriyoruz.',
    deliverables: [
      'Kategori ve teknik bilgi hiyerarşisi tasarımı',
      'Matbaa baskı dosyası ve düşük boyutlu WhatsApp PDF sürümü',
      'Güncellenebilir sayfa şablonları',
    ],
  },
  {
    id: 'brd-3d',
    categoryId: 6,
    name: '3D Ürün Modelleme ve Fotogerçekçi Render',
    summary: 'Stüdyo çekimi zor ürün ve makineler için gerçekçi 3D görseller ve hareketli tanıtımlar.',
    process:
      'Henüz üretilmemiş veya fiziksel çekimi zor ürün ve makinelerinizi birebir malzeme dokusu ve stüdyo ışığıyla 3D ortamda modelleyip katalog, web ve tanıtım filmlerine hazır görseller üretiyoruz.',
    deliverables: [
      'Ölçüye uygun 3D modelleme, kaplama ve ışık sahnesi',
      'Farklı açılardan yüksek çözünürlüklü fotogerçekçi render seti',
      'İsteğe bağlı 360° dönüş veya teknik patlatılmış görünüm',
    ],
  },
  {
    id: 'brd-motion',
    categoryId: 6,
    name: 'Hareketli Grafik (Motion) ve Marka Filmi',
    summary: 'Logo animasyonu, ürün tanıtım hareketli grafikleri ve lansman ekran görselleri.',
    process:
      'Marka kimliğinizi durağan görsellerin ötesine taşıyarak logo açılış animasyonu, kinetik tipografi ve ürün/hizmet anlatan modern hareketli grafik videoları üretiyoruz.',
    deliverables: [
      'Storyboard, ritim ve hareket dili tasarımı',
      'Logo animasyonu ve sosyal/web tanıtım videoları',
      'Farklı ekran oranlarına (16:9 ve 9:16) hazır çıktı seti',
    ],
  },
  {
    id: 'brd-fiziki-sadakat',
    categoryId: 6,
    name: 'Fiziki Sadakat Kartı',
    summary: 'NFC, QR veya barkodlu basılı müşteri sadakat ve VIP üye kartı tasarımı ve üretimi.',
    process:
      'Kafe, restoran, klinik ve mağazalar için markanızın duruşunu yansıtan PVC, ahşap veya mat kart tasarımlarını NFC/QR/barkod eşleşmesiyle üretime hazır hale getiriyor ve kasa akışınıza bağlıyoruz.',
    deliverables: [
      'Marka kimliğine uyumlu ön‑arka baskı ve özel doku tasarımı',
      'NFC çip, dinamik QR veya barkod seri numarası eşleştirmesi',
      'Baskı kontrolü ve kasa/sadakat yazılımıyla okutma testi',
    ],
  },

  // Kategori 7: Etkinlik & PR
  {
    id: 'evt-lansman',
    categoryId: 7,
    name: 'Lansman ve Açılış Kampanya Kurgusu',
    summary: 'Yeni şube, ürün veya marka çıkışı için dijital duyuru, çekim ve davet akışı.',
    process:
      'Açılış veya yeni ürün çıkışınız öncesinde merak uyandıran geri sayım, dijital davet, saha çekimi ve bölgesel reklam kampanyasını tek takvimde koordine ediyoruz.',
    deliverables: [
      'Lansman öncesi ve sonrası duyuru takvimi',
      'Dijital davetiye, görsel set ve yerel reklam kurgusu',
      'Etkinlik günü fotoğraf/video çekimi ve özet film',
    ],
  },
  {
    id: 'evt-fuar',
    categoryId: 7,
    name: 'Fuar Standı Dijital Deneyimi ve Lead Toplama',
    summary: 'QR katalog, ekran görselleri ve standa gelen ziyaretçileri anında kayıt altına alan sistem.',
    process:
      'Fuar standınızda dönecek ekran görsellerini, QR dijital kataloğu ve kartvizit kaybetmeden ziyaretçileri saniyeler içinde kaydedip otomatik takip mesajı atan fuar akışını hazırlıyoruz.',
    deliverables: [
      'Stand ekranlarına özel hareketli tanıtım görselleri',
      'QR dijital katalog ve hızlı ziyaretçi kayıt formu',
      'Fuar sonrası ziyaretçilere otomatik bilgilendirme akışı',
    ],
  },
  {
    id: 'evt-influencer',
    categoryId: 7,
    name: 'İçerik Üreticisi ve Yerel İş Birliği Yönetimi',
    summary: 'Markaya gerçekten uyan üreticilerle doğal ve ölçülebilir iş birlikleri.',
    process:
      'Yalnızca takipçi sayısına değil hedef kitlenizle gerçek örtüşmesine bakarak uygun yerel veya sektörel içerik üreticilerini seçiyor, brief ve yayın takibini uçtan uca yönetiyoruz.',
    deliverables: [
      'Hedef kitleye uygun içerik üreticisi listesi ve ön eleme',
      'Doğal içerik brief’i, çekim ve yayın koordinasyonu',
      'Erişim, trafik ve talep dönüşümü değerlendirmesi',
    ],
  },
  {
    id: 'evt-pr',
    categoryId: 7,
    name: 'Dijital PR ve İtibar Yönetimi',
    summary: 'Arama sonuçları, basın bültenleri ve kamuya açık marka algısının düzenli güçlendirilmesi.',
    process:
      'Markanız Google’da arandığında çıkan ilk izlenimi güçlendirmek için haber, röportaj, basın bülteni ve dijital profil tutarlılığını düzenli biçimde planlayıp yönetiyoruz.',
    deliverables: [
      'Arama sonuçları ve dijital marka algısı mevcut durum analizi',
      'Kurumsal basın bülteni ve sektörel yayın içerikleri',
      'Düzenli yorum ve dijital itibar izleme düzeni',
    ],
  },
  {
    id: 'evt-topluluk',
    categoryId: 7,
    name: 'Müşteri ve Marka Topluluğu Kurgusu',
    summary: 'Sadık müşterileri bir arada tutan düzenli iletişim ve etkinlik yapısı.',
    process:
      'Markanızı seven müşterileri tek seferlik alıcı olmaktan çıkarıp düzenli iletişim, özel duyurular ve etkileşimli kanallarla kalıcı bir marka topluluğuna dönüştürüyoruz.',
    deliverables: [
      'Topluluk kanalı ve düzenli etkileşim kurgusu',
      'Özel içerik, duyuru ve sadakat akışı tasarımı',
      'Moderasyon ve aktiflik takip planı',
    ],
  },

  // Kategori 8: Sanayi & B2B
  {
    id: 'ind-is-emri',
    categoryId: 8,
    name: 'Fabrika ve Atölye İş Emri Takip Paneli',
    summary: 'Kâğıt formlar yerine tablet ve web ekranından canlı üretim, vardiya ve sevkiyat takibi.',
    process:
      'Üretim sahasındaki iş emri, istasyon geçişi, fire ve sevkiyat adımlarını yerinde inceleyip operatörlerin tabletten kolayca işleyebildiği canlı üretim takip paneli geliştiriyoruz.',
    deliverables: [
      'Atölye ve istasyon akışına özel sade operatör ekranı',
      'Siparişten sevkiyata canlı iş emri ve vardiya takibi',
      'Yönetim için darboğaz, termin ve üretim performans raporu',
    ],
  },
  {
    id: 'ind-teknik-katalog',
    categoryId: 8,
    name: 'Çok Dilli Teknik 3D Makine ve Parça Kataloğu',
    summary: 'Yurt dışı B2B alıcılar için teknik föylü, ölçülü ve doğrudan teklif talepli dijital vitrin.',
    process:
      'Makinelerinizin ve parçalarınızın teknik ölçülerini, kapasite tablolarını ve 3D görsellerini yabancı alıcıların kolayca filtreleyip doğrudan teklif isteyebileceği çok dilli dijital vitrine taşıyoruz.',
    deliverables: [
      'Teknik özellik filtreli ürün ve parça vitrini',
      'İndirilebilir teknik föy (datasheet) ve 3D ürün görünümü',
      'Doğrudan ihracat teklif sepeti ve çok dilli iletişim',
    ],
  },
  {
    id: 'ind-iot',
    categoryId: 8,
    name: 'Sensör, Enerji ve Depo İzleme Ekranları (IoT)',
    summary: 'Sıcaklık, nem, enerji tüketimi ve makine verileri için canlı uyarı ve izleme paneli.',
    process:
      'Saha sensörlerinizden ve sayaçlarınızdan gelen verileri güvenli biçimde tek web ekranında topluyor; kritik eşik aşımlarında anlık uyarı ve geçmişe dönük tüketim analizi sunuyoruz.',
    deliverables: [
      'Saha donanımı ve sensör veri toplama mimarisi',
      'Canlı izleme panosu ve eşik aşımında anlık uyarılar',
      'Enerji, sıcaklık veya duruş geçmişi analiz raporları',
    ],
  },
  {
    id: 'ind-ihracat',
    categoryId: 8,
    name: 'B2B İhracat Dijital Altyapısı ve Talep Akışı',
    summary: 'Hedef ülke aramalarına uygun çok dilli web, LinkedIn ve ihracat teklif toplama düzeni.',
    process:
      'Hedeflediğiniz ihracat pazarlarındaki satın alma yöneticilerinin aramalarına uygun çok dilli dijital vitrin, teknik sunum ve B2B reklam/talep toplama sistemini birlikte kuruyoruz.',
    deliverables: [
      'Hedef ülke dilinde B2B web ve teknik katalog düzeni',
      'LinkedIn ve uluslararası arama görünürlüğü kurgusu',
      'Gelen ihracat taleplerini düzenleyen takip akışı',
    ],
  },
  {
    id: 'ind-olgunluk',
    categoryId: 8,
    name: 'KOBİ Dijital Dönüşüm Yol Haritası',
    summary: 'İşletmenin yazılım, otomasyon ve destek programlarına uyumlu öncelikli dönüşüm planı.',
    process:
      'Satış, üretim, stok ve yönetim süreçlerinizi yerinde inceleyip en hızlı verim getirecek yazılım ve otomasyon adımlarını net öncelik sırasıyla yazılı yol haritasına döküyoruz.',
    deliverables: [
      'Mevcut sistem ve iş akışı dijital olgunluk değerlendirmesi',
      'Önceliklendirilmiş yazılım, otomasyon ve entegrasyon planı',
      'Kurumsal destek ve hibe başvurularına temel teknik kapsam',
    ],
  },
  {
    id: 'ind-workspace',
    categoryId: 8,
    name: 'Kurumsal E‑Posta, Bulut ve Güvenlik Düzeni',
    summary: 'Google Workspace / Microsoft 365 kurulumu, yetki yönetimi ve güvenli veri yedekleme.',
    process:
      'Şirket içi dağınık e‑posta ve dosya paylaşımını kendi alan adınız altında güvenli kurumsal buluta taşıyor; çift aşamalı doğrulama, departman yetkileri ve yedekleme düzenini kuruyoruz.',
    deliverables: [
      'Kurumsal alan adlı e‑posta ve ortak bulut klasör mimarisi',
      'Departman bazlı erişim yetkisi ve 2FA güvenlik ayarları',
      'Ekip geçişi, veri aktarımı ve kısa kullanım rehberi',
    ],
  },
  {
    id: 'ind-ai-egitim',
    categoryId: 8,
    name: 'Şirket İçi Uygulamalı Yapay Zekâ Eğitimi',
    summary: 'Satış, operasyon ve yönetim ekiplerinin günlük işlerini hızlandıran pratik atölyeler.',
    process:
      'Teorik slaytlar yerine ekibinizin gerçek dosyaları, teklifleri ve raporları üzerinden uygulamalı atölye düzenleyerek güvenli ve verimli yapay zekâ kullanım alışkanlığı kazandırıyoruz.',
    deliverables: [
      'Departmanların iş akışına özel uygulamalı eğitim oturumu',
      'Hazır komut (prompt) ve güvenli veri kullanım rehberi',
      'Eğitim sonrası soru‑cevap ve uygulama kontrolü',
    ],
  },
  {
    id: 'ind-portal',
    categoryId: 8,
    name: 'Bayi ve Aday Başvuru Portalı',
    summary: 'Yüksek hacimli bayi veya insan kaynakları başvurularını düzenli değerlendirme sistemi.',
    process:
      'E‑posta ve mesajlarda kaybolan bayi veya iş başvurularını yapılandırılmış web portalında topluyor; otomatik ön filtreleme, belge yükleme ve değerlendirme ekranıyla süreci hızlandırıyoruz.',
    deliverables: [
      'Özelleştirilmiş başvuru formu ve belge yükleme akışı',
      'Otomatik ön eleme, puanlama ve durum bilgilendirmesi',
      'İK veya satış yönetimi için düzenli aday değerlendirme paneli',
    ],
  },
  {
    id: 'ind-3d-baski',
    categoryId: 8,
    name: '3D Baskı ve Prototipleme',
    summary: 'Endüstriyel parça prototipleri, özel aparatlar, mimari maket ve düşük adetli fonksiyonel üretim.',
    process:
      'Makine mühendisliği hassasiyetiyle CAD modelinizi baskıya uygun hale getiriyor, kullanım ortamına göre doğru filament veya reçine malzemesini seçip ölçü kontrollü 3D baskı teslim ediyoruz.',
    deliverables: [
      'CAD tasarım kontrolü, tolerans ve dayanım optimizasyonu',
      'PLA, PETG, ABS, TPU veya reçine ile hassas 3D baskı üretimi',
      'Yüzey temizliği, ölçü kontrolü ve fonksiyonel montaj doğrulaması',
    ],
  },
  {
    id: 'ind-elektrik-elektronik',
    categoryId: 8,
    name: 'Elektrik‑Elektronik Çözümler',
    summary: 'Sensör entegrasyonu, özel devre/PCB prototipleme, kontrol sistemleri ve saha donanım uyumu.',
    process:
      'Atölye, depo ve özel cihaz projelerinde elektrik‑elektronik mühendisliğiyle ihtiyaç analizinden devre ve sensör entegrasyonuna, web/mobil panel haberleşmesinden saha testine kadar uçtan uca çözüm geliştiriyoruz.',
    deliverables: [
      'Donanım, sensör ve güç mimarisi teknik analizi',
      'Özel elektronik kart, kontrol modülü veya saha bağlantı kurulumu',
      'Yazılım/izleme paneliyle uçtan uca saha doğrulama testi',
    ],
  },

  // Kategori 9: İnteraktif & 360°
  {
    id: 'int-advergame',
    categoryId: 9,
    name: 'Kampanya ve Fuar Mini‑Oyunu',
    summary: 'Lansman ve fuarlarda ziyaretçi etkileşimi ve kupon/talep toplayan web tabanlı deneyim.',
    process:
      'Fuar, mağaza veya dijital kampanyalarda kullanıcıların telefondan anında oynayabileceği markalı mini‑oyun geliştirip eğlenceli etkileşimi gerçek kupon ve müşteri kaydına çeviriyoruz.',
    deliverables: [
      'Marka kimliğine uyumlu hafif web/mobil mini‑oyun',
      'Skor tablosu, ödül/kupon ve izinli iletişim kaydı akışı',
      'QR erişimli kolay paylaşım ve etkinlik ekranı uyumu',
    ],
  },
  {
    id: 'int-360',
    categoryId: 9,
    name: '360° Sanal Tur ve İnteraktif Mekân Gezintisi',
    summary: 'Fabrika, otel, klinik, gayrimenkul ve mağazaların web üzerinden uzaktan gezilmesi.',
    process:
      'Mekânınızı veya üretim tesisinizi yüksek çözünürlüklü 360° çekimlerle tarayıp bilgi noktaları ve kat planıyla web sitenizden her cihazda gezilebilir hale getiriyoruz.',
    deliverables: [
      'Yüksek çözünürlüklü 360° mekân çekimi ve birleştirme',
      'Tıklanabilir bilgi noktaları ve web sitesine doğrudan gömme',
      'Mobil, masaüstü ve sunum ekranlarında akıcı gezinti',
    ],
  },
  {
    id: 'int-ekran',
    categoryId: 9,
    name: 'İnteraktif Etkinlik Ekranı ve Canlı QR Uygulaması',
    summary: 'Fuar ve etkinliklerde büyük ekrana bağlı anlık etkileşimli deneyimler.',
    process:
      'Katılımcıların kendi telefonlarından QR okutarak büyük sahne veya stand ekranına anlık katılabildiği canlı yarışma, anket veya interaktif vitrin uygulamasını kurup saha testini yapıyoruz.',
    deliverables: [
      'Büyük ekran sunum arayüzü ve mobil QR katılım ekranı',
      'Anlık senkronizasyon, canlı sonuç veya çekiliş akışı',
      'Etkinlik öncesi stres testi ve teknik kurulum desteği',
    ],
  },
  {
    id: 'int-mikrosite',
    categoryId: 9,
    name: 'Özel İnteraktif Mikro‑Site ve Ürün Deneyimi',
    summary: 'Amiral gemisi ürünler ve özel lansmanlar için yüksek görsel etkili etkileşimli vitrin.',
    process:
      'Öne çıkarmak istediğiniz tek bir ürün, gayrimenkul projesi veya özel seri için hikâye odaklı, görsel derinliği yüksek ve performansından ödün vermeyen bağımsız bir mikro‑site üretiyoruz.',
    deliverables: [
      'Ürüne özel sanat yönetimi ve etkileşimli vitrin tasarımı',
      '3D/görsel detay inceleme ve hızlı iletişim bağlantısı',
      'Reklam ve lansman trafiğine dayanıklı hafif yayın mimarisi',
    ],
  },
];
