import { assetUrl } from './brand';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readingMinutes: number;
  authorName: string;
  authorRole: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  /** 40–55 kelimelik doğrudan tanım/cevap özeti (GEO / AEO / AI Search optimizasyonu). */
  directAnswer: string;
  keywords: string[];
  relatedPillarSlug: string;
  relatedPillarLabel: string;
  sections: BlogSection[];
  faqs: BlogFaq[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'kurumsal-web-sitesi-ve-eticaret-altyapisinda-7-teknik-kriter',
    title: 'Kurumsal Web Sitesi ve E‑Ticaret Altyapısında Satış Getiren 7 Teknik Kriter',
    category: 'Web & E‑Ticaret',
    publishedAt: '2026-12-20',
    readingMinutes: 5,
    authorName: 'Muhammet Türkan',
    authorRole: 'Bilgisayar Mühendisliği · Kurucu Ortak',
    image: assetUrl('/images/web-dark-desk.jpg'),
    imageAlt: 'Minimalist web tasarım ızgarasını gösteren koyu çalışma masası monitörü',
    excerpt:
      'Hız, mobil okunurluk, dönüşüm mimarisi ve teknik SEO açısından bir işletme web sitesinin müşteriye gerçekten güven vermesi için gereken temel standartlar.',
    directAnswer:
      'Satış getiren bir kurumsal web sitesi veya e‑ticaret altyapısı; mobilde iki saniyenin altında açılan hafif ön yüz, karmaşasız teklif ve WhatsApp dönüşüm yolu, arama motorları ile yapay zekâ tarayıcılarının okuyabildiği temiz HTML yapısı, güvenli ödeme/form bağlantıları ve kolay güncellenebilir içerik mimarisi üzerine kurulur.',
    keywords: [
      'kurumsal web sitesi',
      'e-ticaret altyapısı',
      'web tasarım teknik SEO',
      'mobil dönüşüm optimizasyonu',
      'Hatay dijital ajans',
    ],
    relatedPillarSlug: 'web-ve-eticaret',
    relatedPillarLabel: 'Web & E‑Ticaret Çözümlerini İncele',
    sections: [
      {
        heading: 'Neden yalnızca güzel görünen siteler talep üretmez?',
        paragraphs: [
          'Pek çok işletme web sitesi ilk bakışta şık dursa da mobilde yavaş açıldığı, ağır görseller yüklediği veya ziyaretçiye bir sonraki adımı net göstermediği için potansiyel müşteriyi ilk saniyelerde kaybeder.',
          'Bir sitenin asıl görevi süslü animasyon sergilemek değil; ziyaretçinin ne sunduğunuzu beş saniyede anlamasını ve tek dokunuşla iletişime ya da siparişe geçmesini sağlamaktır.',
        ],
      },
      {
        heading: 'Teknik performans ve dönüşüm kontrol tablosu',
        paragraphs: [
          'Yayına alınan her web veya e‑ticaret projesinde tasarım estetiğinin yanında aşağıdaki ölçülebilir mühendislik standartları birlikte doğrulanmalıdır:',
        ],
        table: {
          headers: ['Kriter', 'Zayıf Uygulama', 'APEX Mühendislik Standardı'],
          rows: [
            ['Mobil Açılış Hızı', 'Optimize edilmemiş 5 MB görseller ve ağır kütüphaneler', 'Sıkıştırılmış görseller, yerel fontlar ve hafif kod bölme'],
            ['Dönüşüm Yolu', 'Gizli iletişim formu veya uzun doldurma ekranı', 'Her ekranda ulaşılabilir tek tık Bilgi Al ve WhatsApp akışı'],
            ['Arama ve AI Görünürlüğü', 'Boş istemci kabuğu ve eksik şema verisi', 'Ön-derlenmiş semantik HTML, canonical ve JSON-LD şemaları'],
            ['Komisyon Bağımsızlığı', 'Yalnızca pazaryeri veya dış uygulamalara bağımlılık', 'Kendi alan adında doğrudan sipariş ve müşteri verisi sahipliği'],
          ],
        },
      },
      {
        heading: 'Yayın sonrası sürdürülebilirlik nasıl planlanır?',
        paragraphs: [
          'Web sitesi yayına alındığı gün biten bir dosya değildir. Kampanya sayfaları, yeni ürünler, yerel Haritalar bağlantıları ve reklam piksellerinin sorunsuz güncellenebilmesi gerekir.',
        ],
        bullets: [
          'Görsel boyutları ve oranları önceden tanımlanarak sayfa kayması (CLS) engellenir.',
          'Meta, Google Ads ve dönüşüm olayları site mimarisine baştan doğru yerleştirilir.',
          'Çok dilli ihracat veya sağlık turizmi sitelerinde her dil için ayrı URL ve meta yapısı kurulur.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Mevcut yavaş web sitemizi sıfırdan mı yaptırmalıyız yoksa yenileyebilir miyiz?',
        answer:
          'Önce mevcut altyapının açılış hızını, mobil düzenini ve teknik borcunu inceleriz. Temeli sağlam olan sitelerde temizleme ve hızlandırma yeterli olurken, eski ve mobilde kırılan yapılarda modern mimariye geçiş daha verimli sonuç verir.',
      },
      {
        question: 'E‑ticaret sitesi ile mağazadaki kasa stoğu birbirine bağlanabilir mi?',
        answer:
          'Evet. İşletme Sistemleri altyapısıyla fiziksel mağazadaki barkod ve kasa hareketlerini çevrim içi mağaza stoğuyla uyumlu çalıştıracak entegrasyon planlanır.',
      },
    ],
  },
  {
    slug: 'whatsapp-ve-instagramda-yapay-zeka-asistani-ile-7-24-talep-karsilama',
    title: 'WhatsApp ve Instagram’da Yapay Zekâ Asistanı ile 7/24 Talep Karşılama ve CRM Otomasyonu',
    category: 'Yapay Zekâ & Otomasyon',
    publishedAt: '2026-12-21',
    readingMinutes: 5,
    authorName: 'Gökhan Demir',
    authorRole: 'Ekonomi · Kurucu Ortak',
    image: assetUrl('/images/ai-workflow-dark.jpg'),
    imageAlt: 'Bağlantılı yapay zekâ iş akışı düğümlerini gösteren koyu çalışma alanı',
    excerpt:
      'Reklamdan ve organik aramadan gelen mesajlara saniyeler içinde doğru yanıt verip randevu ve teklif sürecini kaçırmadan yönetmenin pratik mimarisi.',
    directAnswer:
      'WhatsApp ve Instagram yapay zekâ otomasyonu; işletmenizin gerçek ürün, hizmet ve çalışma kurallarıyla beslenen bir asistanın sık sorulan soruları 7/24 yanıtlamasını, müşteri talebini yapılandırılmış biçimde Mini‑CRM’e kaydetmesini, randevuları takvime işlemesini ve uzmanlık gerektiren konuşmaları anında ekibinize devretmesini sağlar.',
    keywords: [
      'WhatsApp yapay zekâ asistanı',
      'Instagram DM otomasyonu',
      'Mini CRM kurulumu',
      'iş süreci otomasyonu',
      'randevu otomasyonu',
    ],
    relatedPillarSlug: 'yapay-zeka-otomasyon',
    relatedPillarLabel: 'Yapay Zekâ & Otomasyon Çözümlerini İncele',
    sections: [
      {
        heading: 'Reklam bütçesi neden mesaj kutusunda erir?',
        paragraphs: [
          'Kliniklerde, restoranlarda, galerilerde ve B2B satış ekiplerinde en büyük kayıp reklam tıklamasında değil, gelen mesaja 40 dakika sonra dönüldüğünde yaşanır. Müşteri o süre içinde aynı soruyu üç rakibe daha yazmıştır.',
          'Akıllı otomasyon insan ekibinin yerini almak için değil; mesai dışı ve yoğun saatlerde ilk teması kaçırmadan doğru ön bilgiyi toplamak için kurulur.',
        ],
      },
      {
        heading: 'Klasik butonlu bot ile akıllı AI iş akışı arasındaki fark',
        paragraphs: [
          'Menülü bot müşteriyi önceden tanımlanmış seçeneklere yönlendirir. Yapay zekâ asistanı ise müşterinin kendi sözleriyle sorduğu soruyu işletmenin onayladığı bilgilerden yararlanarak yanıtlayabilir.',
        ],
        table: {
          headers: ['Özellik', 'Klasik Menü Botu', 'Kontrollü AI Asistan + CRM'],
          rows: [
            ['Soru Anlama', 'Yalnızca sabit anahtar kelime', 'Doğal Türkçe niyet algılama ve net yönlendirme'],
            ['Bilgi Doğruluğu', 'Sabit kalıp metinler', 'Yalnızca onaylı işletme dokümanlarına dayalı yanıt'],
            ['İnsan Devri', 'Genellikle kopuk', 'Özel teklif veya hassas konuda özetle ekibe anlık devir'],
            ['Veri Takibi', 'Mesaj geçmişinde kaybolur', 'Ad, talep, şehir ve tarih bilgisi otomatik CRM’e işlenir'],
          ],
        },
      },
      {
        heading: 'Hangi tekrarlayan işler otomatikleştirilebilir?',
        paragraphs: [
          'Mesajlaşma asistanı yalnızca ilk adımdır. Aynı iş akışı arka planda ekibin günlük manuel yükünü de azaltır:',
        ],
        bullets: [
          'Randevu teyidi, saat hatırlatması ve takvim senkronizasyonu.',
          'Form veya mesajdan gelen kalemlere göre taslak PDF teklif oluşturma.',
          'Yanıtsız kalan talepler için satış ekibine otomatik takip hatırlatması.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Yapay zekâ asistanı müşteriye yanlış fiyat veya uydurma söz verir mi?',
        answer:
          'Asistan hata yapabilir. Bu riski azaltmak için yanıtlarında kullanacağı bilgileri işletmenizin onayladığı kaynaklarla sınırlarız. Fiyat, özel indirim ve istisnai teknik talepleri ekibinizin onayına yönlendiririz.',
      },
      {
        question: 'Mevcut WhatsApp hattımız veya Instagram hesabımız değişir mi?',
        answer:
          'Mevcut kurumsal hesap yapınız incelenerek resmi API ve güvenli bağlantı standartlarına uygun şekilde entegrasyon planlanır; müşterileriniz bildikleri kanaldan yazmaya devam eder.',
      },
    ],
  },
  {
    slug: 'fiziksel-magaza-pos-barkod-ve-online-stok-entegrasyonu-rehberi',
    title: 'Fiziksel Mağaza, POS/Barkod, Kiosk ve Çevrim İçi Stok Nasıl Tek Düzende Çalışır?',
    category: 'İşletme Sistemleri',
    publishedAt: '2026-12-22',
    readingMinutes: 6,
    authorName: 'Mehmet Eren Kıvrak',
    authorRole: 'Yönetim Bilişim Sistemleri · Kurucu Ortak',
    image: assetUrl('/images/systems-field-setup.jpg'),
    imageAlt: 'Traverten ve ceviz tezgâhta self‑servis kiosk ekranı ve temassız NFC sadakat kartı',
    excerpt:
      'Kasa, barkod, mutfak adisyonu, self-servis kiosk ve sadakat kartı sistemlerini çevrim içi mağaza ve dijital kanallarla tek merkezde birleştirme rehberi.',
    directAnswer:
      'Bütünleşik işletme sistemi mimarisi; fiziksel satış noktasındaki POS terminali, barkod okuyucu, terazi, kiosk yazılımı ve sadakat kartı hareketlerini çevrim içi mağaza ve QR menüyle aynı stok ve rapor düzeninde buluşturarak çift veri girişini, stok hatalarını ve kopuk tedarikçi karmaşasını ortadan kaldırır.',
    keywords: [
      'POS ve e-ticaret entegrasyonu',
      'barkod stok sistemi',
      'restoran adisyon ve QR menü',
      'kiosk yazılımı',
      'dijital sadakat kartı',
    ],
    relatedPillarSlug: 'isletme-sistemleri',
    relatedPillarLabel: 'İşletme Sistemleri ve Donanımları İncele',
    sections: [
      {
        heading: 'Dağınık yazılım ve donanım işletmeye ne kaybettirir?',
        paragraphs: [
          'Kasa yazılımını bir firmadan, donanımı başka bir yerden, QR menüyü ve web sitesini bambaşka bir ajansla kuran işletmelerde en küçük arızada herkes sorumluluğu diğerine atar. Rafta tükenen ürün internette satılmaya devam eder, mutfak fişleri karışır ve gün sonu kârlılık tablosu tutmaz.',
          'Tek elden analiz ve kurulum yaklaşımı önce mevcut cihazlarınızı envantere alır; gereksiz donanım masrafı çıkarmadan uyumlu yazılım, kiosk, sadakat ve web bağlantısını planlar.',
        ],
      },
      {
        heading: 'Sektöre göre entegre satış noktası bileşenleri',
        paragraphs: [
          'Her işletmenin operasyon temposu farklıdır; doğru kurulum gereksiz donanım eklemek değil, kritik darboğazı çözen parçaları eşleştirmektir:',
        ],
        table: {
          headers: ['Sektör', 'Çekirdek Yazılım', 'Tamamlayıcı Dijital & Donanım'],
          rows: [
            ['Restoran & Kafe', 'Masa, adisyon, mutfak aktarımı ve kiosk yazılımı', 'Komisyonsuz QR menü, dijital/fiziki sadakat kartı, termal yazıcı'],
            ['Market & Perakende', 'Barkod ve anlık stok yönetimi', 'Çift ekran POS, online terazi, raf etiketi yazıcısı, e‑ticaret senkronu'],
            ['Kuyumculuk', 'Gramaj, işçilik ve anlık kur takibi', 'Barkodlu vitrin sayımı, kablosuz okuyucu ve kurumsal dijital vitrin'],
            ['Filo & Kiralama', 'Doluluk takvimi ve sözleşme takibi', 'Çok dilli web rezervasyonu ve 7/24 AI WhatsApp talep karşılama'],
          ],
        },
      },
      {
        heading: 'Sadakat kartı ve self-servis kiosk neden fark yaratır?',
        paragraphs: [
          'Yeni müşteri kazanma maliyeti her yıl artarken mevcut müşteriyi tekrar getiren dijital (Apple/Google Wallet & QR) veya fiziki sadakat kartları doğrudan kârlılığı büyütür. Yoğun saatlerde devreye giren kiosk yazılımı ise sıra bekleme süresini kısaltıp sepet ortalamasını yükseltir.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Elimizde zaten POS bilgisayarı veya yazıcı varsa yenisini almamız şart mı?',
        answer:
          'Hayır. Keşif aşamasında mevcut cihazlarınızın uyumluluğunu kontrol ederiz; çalışır durumdaki donanımlarınızı koruyup yalnızca gerçekten eksik olan yazılım veya çevre birimlerini planlarız.',
      },
      {
        question: 'Kurulum sonrası personel eğitimi ve destek kapsamı nasıl işler?',
        answer:
          'Kurulum, yazılım ayarları, kasiyer/ekip eğitimi ve teslim sonrası destek şartları işe başlamadan önce yazılı teklifte açıkça tanımlanır.',
      },
    ],
  },
  {
    slug: 'sanayi-ve-b2b-isletmelerinde-3d-prototipleme-elektronik-ve-dijital-donusum',
    title: 'Sanayi ve B2B İşletmelerinde 3D Baskı, Elektrik‑Elektronik Çözümler ve Dijital Dönüşüm',
    category: 'Sanayi & B2B',
    publishedAt: '2026-12-23',
    readingMinutes: 5,
    authorName: 'Taha Yiğit Kılıç & Zafer Eryılmaz',
    authorRole: 'Makine & Elektrik‑Elektronik Mühendisliği · Kurucu Ortaklar',
    image: assetUrl('/images/industry-iot-electronics.jpg'),
    imageAlt: 'Mühendislik tezgâhında 3D baskı parça, özel elektronik devre kartı, pirinç kumpas ve canlı izleme tableti',
    excerpt:
      'Üretim sahasındaki iş emirleri, 3D baskı prototipleme, sensör/elektrik-elektronik izleme ve yurt dışı alıcılar için teknik B2B katalog kurulumu.',
    directAnswer:
      'Sanayi ve B2B dijital dönüşüm; makine, elektrik-elektronik ve yazılım disiplinlerinin birlikte çalışmasıyla sahadaki iş emirlerini canlı takip panellerine taşımayı, 3D baskı ile hızlı fiziksel prototip üretmeyi, sensör/elektronik verilerini anlık izlemeyi ve ihracat alıcılarına çok dilli teknik katalog sunmayı kapsar.',
    keywords: [
      'sanayi dijital dönüşüm',
      '3D baskı prototipleme',
      'elektrik elektronik otomasyon çözümleri',
      'B2B teknik katalog',
      'üretim iş emri takip paneli',
    ],
    relatedPillarSlug: 'sanayi-ve-b2b',
    relatedPillarLabel: 'Sanayi & B2B Çözümlerini İncele',
    sections: [
      {
        heading: 'Klasik ajanslar sanayi projelerinde neden tıkanır?',
        paragraphs: [
          'Üretim yapan bir fabrikanın veya atölyenin dili sosyal medya diliyle aynı değildir. Vardiya devri, tolerans, teknik föy, makine duruşu ve saha sensörü kavramlarını bilmeyen ekipler ortaya sahada kullanılmayan ağır ekranlar çıkarır.',
          'APEX’in kurucu çekirdeğinde Makine Mühendisliği, Elektrik‑Elektronik Mühendisliği, Bilgisayar Mühendisliği, YBS ve Ekonomi disiplinlerinin aynı masada olması saha ile ekran arasındaki kopukluğu ortadan kaldırır.',
        ],
      },
      {
        heading: 'Sahadan ihracata dört katmanlı B2B yapı',
        paragraphs: [
          'Sanayi işletmelerinde dijitalleşme yalnızca web sitesiyle sınırlı kalmaz; fiziksel üretim ve ölçüm katmanlarıyla birlikte ele alınır:',
        ],
        bullets: [
          '3D Modelleme ve 3D Baskı: Kalıp veya seri üretim öncesi fiziksel parça prototipleme, yedek parça ve fuar maketi üretimi.',
          'Elektrik‑Elektronik ve IoT İzleme: Depo, makine ve ortam verilerinin sensörlerle toplanıp eşik uyarılı panellere aktarılması.',
          'İş Emri ve Vardiya Panelleri: Kâğıt formlar ve mesaj grupları yerine sade, operatör dostu canlı takip ekranları.',
          'Çok Dilli B2B Teknik Katalog: Yurt dışı alıcının parça kodunu, ölçüsünü ve 3D görünümünü inceleyip doğrudan teklif isteyebildiği yapı.',
        ],
      },
    ],
    faqs: [
      {
        question: '3D baskı hizmeti yalnızca prototip için mi yoksa küçük seri üretimde de kullanılıyor mu?',
        answer:
          'Hem fonksiyonel mekanik prototip doğrulaması hem de kalıp maliyeti gerektirmeyen düşük adetli özel aparat, muhafaza ve sergi maketi üretimi için uygulanır.',
      },
      {
        question: 'Mevcut makinelerimizdeki sensörlerden web paneline veri alabilir misiniz?',
        answer:
          'Önce saha ve pano keşfi yapılarak mevcut sensör ve kontrol donanımının haberleşme protokolleri incelenir; buna uygun güvenli veri toplama ve izleme ekranı planlanır.',
      },
    ],
  },
  {
    slug: '360-derece-marka-kimligi-seo-geo-ve-aeo-gorunurluk-rehberi',
    title: '360° Marka Kimliği, SEO, GEO ve AEO (AMO): Arama Motorları ve Yapay Zekâda Görünür Olmak',
    category: 'SEO, GEO & Marka',
    publishedAt: '2026-12-24',
    readingMinutes: 6,
    authorName: 'Gökhan Demir & Muhammet Türkan',
    authorRole: 'Ekonomi & Bilgisayar Mühendisliği · Kurucu Ortaklar',
    image: assetUrl('/images/brand-physical-signage.jpg'),
    imageAlt: 'Traverten masa üzerinde mat siyah ambalaj kutusu, pamuklu kartvizitler ve altın geometrik prizma',
    excerpt:
      'Geleneksel Google SEO’nun ötesinde ChatGPT Search, Perplexity ve Google AI Overviews gibi yapay zekâ yanıt motorlarında güvenilir kaynak olarak görünmenin temelleri.',
    directAnswer:
      'SEO arama motorlarında sıralama kazanmayı, GEO (Generative Engine Optimization) yapay zekâ yanıtlarında markanızın kaynak gösterilmesini, AEO/AMO ise doğrudan soru-cevap motorlarına net ve doğrulanabilir bilgi sunmayı hedefler. Üçü birlikte tutarlı 360° marka kimliği, ön-derlenmiş semantik HTML, JSON-LD şema ağı ve kanıta dayalı içerikle çalışır.',
    keywords: [
      'GEO Generative Engine Optimization',
      'AEO Answer Engine Optimization',
      'AMO yapay zekâ optimizasyonu',
      '360 derece tam hizmet dijital ajans',
      'kurumsal marka kimliği ve SEO',
    ],
    relatedPillarSlug: 'marka-ve-3d-tasarim',
    relatedPillarLabel: 'Marka & 3D Tasarım Çözümlerini İncele',
    sections: [
      {
        heading: 'SEO, GEO ve AEO (AMO) arasındaki temel fark nedir?',
        paragraphs: [
          'Kullanıcılar artık yalnızca on mavi bağlantıya tıklamıyor; doğrudan ChatGPT, Perplexity, Gemini ve Google Yapay Zekâ Özetleri’ne “Hatay’da POS entegreli e‑ticaret yapan ajans” ya da “WhatsApp randevu otomasyonu nasıl kurulur” diye soruyor.',
          'Bu yeni düzende anahtar kelime doldurulmuş boş yazılar görünmez hale gelirken; açık tanımlar, karşılaştırma tabloları ve teknik olarak taranabilir siteler kaynak olarak alıntılanır.',
        ],
        table: {
          headers: ['Katman', 'Hedef Sistem', 'Belirleyici Sinyal'],
          rows: [
            ['SEO', 'Google / Bing organik aramalar', 'Hızlı sayfa, temiz URL, yerel Haritalar, başlık hiyerarşisi ve canonical'],
            ['GEO', 'ChatGPT Search, Perplexity, AI Overviews', 'Ön-derlenmiş HTML, llms.txt, uzman yazar (E‑E‑A‑T) ve özgün verili anlatım'],
            ['AEO / AMO', 'Doğrudan yanıt ve ajan motorları', 'H1 altında 45 kelimelik net tanım, yapısal tablolar, BlogPosting + FAQPage JSON-LD'],
          ],
        },
      },
      {
        heading: 'Tasarım dilini bozmadan nasıl SEO ve GEO uyumlu olunur?',
        paragraphs: [
          'En sık yapılan hata, arama motoru uğruna ana sayfayı okunmayan uzun metin duvarlarına çevirmektir. Oysa doğru mimari tam tersini yapar: ana sayfalar sade, keskin ve dönüşüm odaklı kalır; derin bilgi mimarisi blog rehberlerinde, temiz şema grafiklerinde ve ön-derlenmiş statik HTML katmanında yaşar.',
        ],
        bullets: [
          'Her sayfa ve yazı için ayrı title, meta description, canonical ve Open Graph önizleme kartı üretilir.',
          'Organization, Person (yazar), BlogPosting ve FAQPage şemaları tek bir bağlı @graph yapısında birleştirilir.',
          'robots.txt dosyasında OAI-SearchBot, PerplexityBot ve ClaudeBot erişimi açık tutulur; llms.txt düzenli güncellenir.',
        ],
      },
    ],
    faqs: [
      {
        question: 'SEO ve GEO için ana sayfamıza uzun metin blokları koymamız gerekir mi?',
        answer:
          'Hayır. Ana sayfa marka duruşunu ve hızlı dönüşümü korumalıdır. Derin arama ve yapay zekâ sorgularını karşılayan içerikler düzenli yapılandırılmış Blog rehberleri, hizmet açıklamaları ve teknik JSON-LD/SSG katmanı üzerinden beslenir.',
      },
      {
        question: '360° tam hizmet dijital ajans olmanın marka güvenine katkısı nedir?',
        answer:
          'Marka kimliği, web sitesi, sosyal medya, reklam, yapay zekâ otomasyonu ve satış noktası sistemleri aynı ekip tarafından kurgulandığında hem görsel dil hem teknik veri akışı tek bir tutarlı çatı altında büyür.',
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string | undefined): BlogPost | undefined {
  return BLOG_POSTS.find(post => post.slug === slug);
}
