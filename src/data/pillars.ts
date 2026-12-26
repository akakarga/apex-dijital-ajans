import { assetUrl } from './brand';

export interface VisualFrame {
  src: string;
  alt: string;
  caption: string;
  position?: string;
}

export interface SolutionPillar {
  slug: string;
  shortTitle: string;
  title: string;
  tagline: string;
  cardNote: string;
  image: string;
  imageAlt: string;
  gallery: VisualFrame[];
  categoryIds: number[];
  isBusinessSystems?: boolean;
  problemsSolved: { problem: string; solution: string }[];
}

export const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    slug: 'web-ve-eticaret',
    shortTitle: 'Web & E‑Ticaret',
    title: 'Web Sitesi ve E‑Ticaret Altyapısı',
    tagline: 'Ziyaretçileriniz telefondan ürünleri inceleyebilsin, teklif isteyebilsin ve sipariş verebilsin.',
    cardNote: 'Kurumsal siteler, çok dilli ihracat vitrinleri, e‑ticaret ve QR sipariş sistemleri.',
    image: assetUrl('/images/web-dark-desk.jpg'),
    imageAlt: 'Koyu taş çalışma masasında minimalist web tasarım ızgarası gösteren stüdyo monitörü',
    gallery: [
      {
        src: assetUrl('/images/web-mobile-hands.jpg'),
        alt: 'Gün ışığında elde tutulan akıllı telefonda sade mobil e‑ticaret ürün galerisi',
        caption: 'Ürün sayfasından siparişe kısa bir yol.',
      },
      {
        src: assetUrl('/images/svc-web.jpg'),
        alt: 'Dizüstü bilgisayar ve telefonda bütünleşik kurumsal web ve mağaza arayüzü',
        caption: 'Aynı mağaza, masaüstüne ve telefona uyarlanan tasarım.',
      },
    ],
    categoryIds: [1],
    problemsSolved: [
      {
        problem: 'Yavaş açılan veya telefonda dağınık duran site yüzünden müşteri kaybı.',
        solution: 'Sayfayı yavaşlatan dosyaları inceler, görselleri optimize eder ve ekranları mobilde test ederiz.',
      },
      {
        problem: 'Yemek ve pazaryeri uygulamalarına giden yüksek komisyon yükü.',
        solution: 'Kendi alan adınız üzerinde doğrudan sipariş ve ödeme alan bağımsız mağaza.',
      },
      {
        problem: 'Ziyaretçi siteye giriyor ama iletişime geçmeden çıkıyor.',
        solution: 'Net kapsam anlatımı ve tek tık WhatsApp / bilgi alma akışı.',
      },
    ],
  },
  {
    slug: 'yapay-zeka-otomasyon',
    shortTitle: 'Yapay Zekâ & Otomasyon',
    title: 'Yapay Zekâ ve İş Süreci Otomasyonu',
    tagline: 'Müşteri sorularını yanıtlayan, randevuları takvime işleyen ve ekibinize haber veren sistemler kuruyoruz.',
    cardNote: 'WhatsApp/Instagram AI asistanları, otomatik randevu, Mini‑CRM ve PDF teklif akışları.',
    image: assetUrl('/images/ai-workflow-dark.jpg'),
    imageAlt: 'Koyu obsidyen masada bağlantılı akıllı iş akışı düğümlerini gösteren ekran ve telefon',
    gallery: [
      {
        src: assetUrl('/images/svc-ai.jpg'),
        alt: 'Gün ışığında çalışma masasında mesajlaşma ve randevu asistanını gösteren akıllı telefon',
        caption: 'WhatsApp ve Instagram’da sık sorulan sorulara otomatik yanıt.',
      },
      {
        src: assetUrl('/images/hero-agency.jpg'),
        alt: 'Çoklu cihazda düzenli dijital müşteri akışı ve arayüz görünümü',
        caption: 'Formdan takvime, CRM’den teklife kadar otomatik veri akışı.',
      },
    ],
    categoryIds: [2],
    problemsSolved: [
      {
        problem: 'Mesai dışında veya yoğun saatlerde geç dönülen müşteri rakibe gidiyor.',
        solution: 'Asistan sık sorulan soruları yanıtlar, uzmanlık gerektiren talepleri ekibinize aktarır.',
      },
      {
        problem: 'Teklif hazırlamak, randevu teyit etmek ve tablo doldurmak saatler alıyor.',
        solution: 'Takvimi, teklif şablonlarını ve müşteri kayıtlarını bağlayarak tekrarlanan veri girişini azaltırız.',
      },
      {
        problem: 'Reklamdan gelen telefon ve mesajlar takip edilmeden unutuluyor.',
        solution: 'Her talebin kayıt altına alındığı hatırlatmalı müşteri takip düzeni.',
      },
    ],
  },
  {
    slug: 'ozel-yazilim-mobil',
    shortTitle: 'Özel Yazılım & Mobil',
    title: 'Özel Yazılım, Web Panelleri ve Mobil Uygulama',
    tagline: 'Bayi siparişlerini, stokları ve saha işlerini ekibinizin çalışma biçimine göre tek uygulamada topluyoruz.',
    cardNote: 'Bayi, sipariş ve stok panelleri, iOS/Android uygulamalar ve ERP/API entegrasyonları.',
    image: assetUrl('/images/software-dark-studio.jpg'),
    imageAlt: 'Koyu ceviz mühendislik masasında veri grafikleri ve yönetim paneli gösteren monitör ve tablet',
    gallery: [
      {
        src: assetUrl('/images/svc-software.jpg'),
        alt: 'Aydınlık çalışma yüzeyinde sade operasyon ve analiz ekranları gösteren tablet ve telefon',
        caption: 'Yönetici, saha ekibi ve bayiler için her cihazdan erişilebilir paneller.',
      },
      {
        src: assetUrl('/images/software-architecture.jpg'),
        alt: 'Koyu bazalt çalışma masasında sistem akış diyagramı ve mühendislik dizüstü bilgisayarı',
        caption: 'Prototipten canlı sisteme uçtan uca yazılım mühendisliği.',
      },
    ],
    categoryIds: [3],
    problemsSolved: [
      {
        problem: 'Siparişler mesaj gruplarında, stok ve cari kayıtlar dağınık dosyalarda kayboluyor.',
        solution: 'Bayi, sipariş, stok ve yönetici raporunu tek ekranda toplayan özel web paneli.',
      },
      {
        problem: 'Mevcut yazılım ekibin çalışma biçimine uymuyor.',
        solution: 'Ekibinizin gerçek ihtiyaçlarına göre kurgulanan yalın ve ölçeklenebilir sistem.',
      },
      {
        problem: 'Farklı muhasebe, kargo ve ödeme araçları birbirinden kopuk çalışıyor.',
        solution: 'Mevcut araçlarınızı birbirine bağlayan güvenli API entegrasyonları.',
      },
    ],
  },
  {
    slug: 'sosyal-medya-reklam',
    shortTitle: 'Sosyal Medya & Reklam',
    title: 'Sosyal Medya, Video Prodüksiyon ve Reklam',
    tagline: 'Ürün çekiminden yayına kadar içeriğinizi hazırlıyor, hangi reklamın talep getirdiğini takip ediyoruz.',
    cardNote: 'Kısa video kurgusu, yerinde prodüksiyon, Meta ve Google Ads, yerel Haritalar ve SEO.',
    image: assetUrl('/images/media-cinema-set.jpg'),
    imageAlt: 'Ticari video çekim setinde sinema kamerası, yönetmen monitörü ve ürün aydınlatması',
    gallery: [
      {
        src: assetUrl('/images/svc-media.jpg'),
        alt: 'Doğal gün ışığı alan fotoğraf ve ürün çekim stüdyosu',
        caption: 'Marka diline uyumlu ürün, mekân ve dikey video prodüksiyonu.',
      },
      {
        src: assetUrl('/images/social-campaign-mobile.jpg'),
        alt: 'Doğal gün ışığında akıllı telefonda dikey sosyal medya kampanya ızgarası ve sinema lensi',
        caption: 'Doğru hedefleme ve dönüşüm takibiyle yönetilen performans kampanyaları.',
      },
    ],
    categoryIds: [4, 5, 7],
    problemsSolved: [
      {
        problem: 'Düzensiz paylaşımlar ve amatör görseller markanın gerçek kalitesini düşürüyor.',
        solution: 'Tutarlı yayın takvimi, profesyonel çekim ve dikkat çeken kısa video kurguları.',
      },
      {
        problem: 'Gelişigüzel verilen reklamlar bütçeyi tüketip satışa dönmüyor.',
        solution: 'Dönüşüm pikselleri, net hedefleme ve düzenli testlerle ölçülebilir reklam yönetimi.',
      },
      {
        problem: 'Müşteriler Google Haritalar’da aradığında işletmeyi bulamıyor.',
        solution: 'İşletme profilini, konum bilgisini ve yerel aramalar için sayfa içeriklerini düzenleriz.',
      },
    ],
  },
  {
    slug: 'marka-ve-3d-tasarim',
    shortTitle: 'Marka & 3D Tasarım',
    title: 'Marka Kimliği, Grafik, 3D ve İnteraktif Deneyim',
    tagline: 'İlk bakışta güven veren, baskıdan dijital ekrana her temas noktasında tutarlı görsel duruş.',
    cardNote: 'Logo, kurumsal kimlik, ambalaj, sunum dosyaları, 3D ürün modelleme ve 360° deneyimler.',
    image: assetUrl('/images/svc-brand.jpg'),
    imageAlt: 'Traverten yüzeyde mat siyah ambalaj kutusu, altın geometrik simge, kâğıt dokuları ve renk kartelaları',
    gallery: [
      {
        src: assetUrl('/images/brand-physical-signage.jpg'),
        alt: 'Traverten masa üzerinde mat siyah ambalaj kutusu, pamuklu kartvizitler ve altın geometrik prizma',
        caption: 'Mekân, tabela ve fiziksel dünyada ağırlığını hissettiren marka dili.',
      },
      {
        src: assetUrl('/images/interactive-360-space.jpg'),
        alt: 'Gün ışığı alan traverten galeride 3D obje sergileyen çerçevesiz ekran',
        caption: 'Ölçülü tipografi, baskı standardı ve 3D interaktif marka deneyimi.',
      },
    ],
    categoryIds: [6, 9],
    problemsSolved: [
      {
        problem: 'Logo, teklif dosyası, tabela ve sosyal medya birbirinden tamamen kopuk görünüyor.',
        solution: 'Tüm mecralarda aynı kaliteyi koruyan net ve ölçeklenebilir marka kimliği.',
      },
      {
        problem: 'Fiziksel ürün veya mekânı müşteriye uzaktan ikna edici göstermek zor.',
        solution: 'Fotogerçekçi 3D modelleme, hareketli grafik ve 360° interaktif vitrinler.',
      },
      {
        problem: 'Baskı ve dijital yayın için her seferinde yeni dosya hazırlamak gerekiyor.',
        solution: 'Ekibin tekrar kullanabileceği logo dosyaları, baskı şablonları ve ekran ölçüleri hazırlarız.',
      },
    ],
  },
  {
    slug: 'sanayi-ve-b2b',
    shortTitle: 'Sanayi & B2B',
    title: 'Sanayi, Mühendislik ve Kurumsal B2B Dönüşüm',
    tagline: 'Fabrikadaki iş emrinden yurt dışındaki alıcının teklif talebine kadar üretim ve satış verilerini bağlıyoruz.',
    cardNote: 'İş emri takip panelleri, çok dilli teknik 3D kataloglar, IoT izleme ve B2B ihracat altyapısı.',
    image: assetUrl('/images/svc-industry.jpg'),
    imageAlt: 'Modern CNC atölyesinde hassas işlenmiş metal parçalar ve teknik üretim ekranı gösteren tablet',
    gallery: [
      {
        src: assetUrl('/images/industry-iot-electronics.jpg'),
        alt: 'Mühendislik tezgâhında 3D baskı parça, özel elektronik devre kartı, pirinç kumpas ve canlı izleme tableti',
        caption: '3D baskı prototipleme, elektrik‑elektronik entegrasyon ve canlı izleme ekranları.',
      },
      {
        src: assetUrl('/images/studio-engineering.jpg'),
        alt: 'Teknik çizim defteri ve hassas ölçüm aletleriyle çalışma alanı',
        caption: 'Teknik çizimleri ve ölçüm verilerini üretim ekibinin iş akışına göre düzenliyoruz.',
      },
    ],
    categoryIds: [8],
    problemsSolved: [
      {
        problem: 'Sahadaki iş emirleri ve vardiya notları farklı dosyalarda tutuluyor.',
        solution: 'Operatörün kaydettiği iş emrini ve üretim durumunu aynı ekranda gösteririz.',
      },
      {
        problem: 'Yurt dışı alıcılar teknik ürün bilgisine ve hızlı teklif kanalına ulaşamıyor.',
        solution: 'Çok dilli teknik katalogda parça bilgilerini, çizimleri ve teklif formunu bir araya getiririz.',
      },
      {
        problem: 'Makine ve depo ölçümlerindeki değişiklikler geç fark ediliyor.',
        solution: 'Mevcut sensörlerin bağlantısını inceler, izleme ekranı ve eşik uyarıları kurarız.',
      },
    ],
  },
  {
    slug: 'isletme-sistemleri',
    shortTitle: 'İşletme Sistemleri',
    title: 'İşletme Sistemleri ve Satış Noktası Donanımı',
    tagline: 'Kasada satış tamamlandığında fiş kesilir ve stok kaydı aynı anda güncellenir.',
    cardNote: 'Barkod ve stok takibi, restoran adisyon sistemi, kuyumcu ve filo yazılımları, POS donanımı kurulumu.',
    image: assetUrl('/images/commerce-bridge.jpg'),
    imageAlt: 'Gün ışığında traverten satış tezgâhında çift ekranlı dokunmatik POS terminali ve termal fiş yazıcısı',
    gallery: [
      {
        src: assetUrl('/images/systems-field-setup.jpg'),
        alt: 'Traverten ve ceviz tezgâhta self‑servis kiosk ekranı ve temassız NFC sadakat kartı',
        caption: 'Kiosk, sadakat kartı, QR menü ve satış noktası tek düzende çalışır.',
      },
      {
        src: assetUrl('/images/web-mobile-hands.jpg'),
        alt: 'Mobilde dijital vitrin ve çevrim içi sipariş akışını kullanan müşteri',
        caption: 'Çevrim içi sipariş ve mağaza stoğu keşiften eğitime tek muhatapla yönetilir.',
      },
    ],
    categoryIds: [],
    isBusinessSystems: true,
    problemsSolved: [
      {
        problem: 'Kasada bir sorun olduğunda kiminle görüşüleceği belirsiz.',
        solution: 'Cihaz, yazılım ve bağlantı sorunlarının takibini tek ekip üzerinden yürütürüz.',
      },
      {
        problem: 'Mevcut cihazlarla uyumsuz yazılım veya gereksiz donanım maliyeti çıkarılıyor.',
        solution: 'Önce eldeki cihazları kontrol eder, ihtiyaç duyulan yazılım ve donanımı birlikte belirleriz.',
      },
      {
        problem: 'Mağazadaki satışlar çevrim içi stoklara yansımıyor.',
        solution: 'Kasa ve mağaza yazılımlarının uyumunu denetler, stok hareketleri için veri aktarımını kurarız.',
      },
    ],
  },
];
