import { assetUrl } from './brand';

export interface LogoPair {
  logoMono: string;
  logoColor: string;
}

interface LogoItem extends LogoPair {
  id: string;
  placeholder: false;
}

export interface MarqueePartner extends LogoItem {
  name: string;
  kind: 'İştirak' | 'Sponsor' | 'Portföy';
  width: number;
}

export interface PartnerItem extends LogoItem {
  name: string;
  field: string;
  about: string;
  highlights: string[];
  websiteUrl: string;
  websiteLabel?: string;
  portfolioHref?: string;
  portfolioLabel?: string;
}

export interface AgencyProject extends LogoItem {
  title: string;
  category: string;
  summary: string;
  publicRepoUrl?: string;
}

export interface PortfolioCase {
  id: string;
  title: string;
  source: string;
  sector: string;
  category: string;
  summary: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  href: string;
  hrefLabel: string;
  internalTo?: string;
  internalLabel?: string;
}

function logos(id: string, format: 'cards' | 'marquee'): LogoItem {
  return {
    id,
    placeholder: false,
    logoMono: assetUrl(`/images/ecosystem/${format}/mono/${id}.png`),
    logoColor: assetUrl(`/images/ecosystem/${format}/color/${id}.png`),
  };
}

// The normalized marquee images share a 160px height. Reserve their width before loading.
export const MARQUEE_PARTNERS: MarqueePartner[] = [
  { ...logos('iste', 'marquee'), name: 'İskenderun Teknik Üniversitesi', kind: 'Sponsor', width: 377 },
  { ...logos('eva-bayan-kuaforu', 'marquee'), name: 'EVA Bayan Kuaförü', kind: 'Portföy', width: 147 },
  { ...logos('zak-yazilim', 'marquee'), name: 'ZAK Yazılım', kind: 'İştirak', width: 249 },
  { ...logos('base-coffee-roastery', 'marquee'), name: 'Base Coffee Roastery', kind: 'Sponsor', width: 187 },
  { ...logos('dmy360-ajans', 'marquee'), name: 'DMY360Ajans', kind: 'İştirak', width: 384 },
  { ...logos('hatay-mku', 'marquee'), name: 'Hatay Mustafa Kemal Üniversitesi', kind: 'Sponsor', width: 162 },
  { ...logos('sanal360tur-hatay', 'marquee'), name: 'Sanaltur360', kind: 'İştirak', width: 257 },
  { ...logos('bizden-soyle', 'marquee'), name: 'Bizden Söyle', kind: 'Sponsor', width: 162 },
  { ...logos('aspire-leaders', 'marquee'), name: 'Aspire Leaders', kind: 'Sponsor', width: 301 },
  { ...logos('robotik-kutuphanem', 'marquee'), name: 'Robotik Kütüphanem', kind: 'İştirak', width: 162 },
  { ...logos('aspire-turkiye', 'marquee'), name: 'Aspire Türkiye Alumni Hub', kind: 'İştirak', width: 384 },
];

export const AFFILIATE_ITEMS: PartnerItem[] = [
  {
    ...logos('zak-yazilim', 'cards'),
    name: 'ZAK Yazılım',
    field: 'İşletme Yazılımları & Saha Sistemleri',
    about:
      '2018’den beri Hatay İskenderun merkezli olarak işletmelerin satış noktası ve saha operasyonlarını dijitalleştiren yazılım ve donanım çözüm ortağıdır. Barkod ve stok yönetiminden restoran adisyon ve kuyumculuk sistemlerine, dokunmatik POS terminallerinden yazarkasa ve terazi kurulumlarına kadar uçtan uca altyapı sunar; Hatay, Adana ve KKTC genelinde 81 aktif işletmede çalışmaktadır.',
    highlights: [
      'Market, mağaza ve şarküteriler için hızlı barkodlu satış ve anlık stok takibi',
      'Restoran ve kafelerde masa planı, mutfak yazıcısı, adisyon ve paket servis düzeni',
      'Kuyumculuk gramaj/işçilik takibi ile araç kiralama filo yönetim yazılımları',
      'Dokunmatik POS, barkod okuyucu, online terazi ve yerinde saha kurulum desteği',
    ],
    websiteUrl: 'https://zakyazilim.com/index.php',
    portfolioHref: '/portfoy#zak-saha-sistemleri',
    portfolioLabel: 'Portföy çalışmasını gör',
  },
  {
    ...logos('sanal360tur-hatay', 'cards'),
    name: 'Sanaltur360',
    field: '360° Sanal Tur & Dijital İkiz',
    about:
      'Otel, restoran, mağaza, showroom ve sağlık kliniklerini yüksek çözünürlüklü 360° sanal turlara ve etkileşimli dijital ikizlere dönüştüren görsel teknoloji iştirakidir. Google Haritalar, Street View, Apple Maps ve Tripadvisor konum entegrasyonlarıyla işletmelerin harita görünürlüğünü ve çevrim içi mekân etkileşimini güçlendirir.',
    highlights: [
      'Mobil ve VR uyumlu, yüksek çözünürlüklü 360° panoramik mekân çekimleri',
      'Google Street View, Google Maps, Apple Maps ve Tripadvisor konum kaydı',
      'Tıklanabilir bilgi noktaları (infospot), dijital ikiz ve web sitesi gömme altyapısı',
      'Konaklama, yeme-içme, perakende ve sağlıkta 250+ tamamlanmış proje',
    ],
    websiteUrl: 'https://www.sanaltur360.com/',
    portfolioHref: '/portfoy#sanaltur360-mekanlar',
    portfolioLabel: 'Portföy çalışmasını gör',
  },
  {
    ...logos('dmy360-ajans', 'cards'),
    name: 'DMY360Ajans',
    field: 'Medya, 360° Sanal Tur, QR & Sadakat Sistemleri',
    about:
      'İskenderun Teknik Üniversitesi Teknopark bünyesinde faaliyet gösteren DMY360 Medya Reklam Ajans; 360° sanal tur, dijital ikiz, QR menü, NFC kartvizit, Hepgel dijital sadakat kartı, harita konum kaydı ve firmaya özel yapay zekâ destekli CRM çözümleri sunar. 20’den fazla sektörde 250’yi aşkın tamamlanan proje ve 500’ü aşkın sahne çekimiyle işletmelerin dijital görünürlüğünü tek merkezden yönetir.',
    highlights: [
      '360° sanal tur, dijital ikiz, drone çekimi ve işletme tanıtım / yol tarifi videoları',
      'Hepgel dijital sadakat kartı, işletmeye özel QR menü ve NFC dijital kartvizit (vCard / biolink)',
      'Google, Apple, Yandex, Tripadvisor ve Instagram harita kaydı ile reklam ve sosyal medya yönetimi',
      'Kurumsal kimlik, web sitesi, marka/patent danışmanlığı ve firmaya özel yapay zekâ destekli CRM',
    ],
    websiteUrl: 'https://dmy360ajans.com/',
    portfolioHref: '/portfoy#dmy360-ajans',
    portfolioLabel: 'Portföy çalışmasını gör',
  },
  {
    ...logos('robotik-kutuphanem', 'cards'),
    name: 'Robotik Kütüphanem',
    field: '3D Baskı, Robotik & Donanım Atölyesi',
    about:
      'Üniversite mühendislik öğrencilerinin kurduğu; 3D baskı üretimi, gömülü sistem prototipleme ve açık erişimli robotik eğitim içeriklerini bir araya getiren donanım ve atölye iştirakidir. Kişiselleştirilebilir 3D Atölyesi, 1.100’den fazla uygulamalı donanım projesi ve tarayıcı tabanlı Devre Laboratuvarı ile APEX’in 3D baskı ve prototip süreçlerine üretim gücü sağlar.',
    highlights: [
      'İsimlik, tabela, pano, prototip parça ve çok renkli PLA 3D baskı üretimi',
      'Arduino Uno/Nano, ESP32, Raspberry Pi ve Python’da 1.100+ devre ve kod arşivi',
      'Tarayıcıda çalışan etkileşimli Devre Laboratuvarı ve Kartlı Devre Stüdyosu',
      '13 TEKNOFEST kaptanlığı, TÜBİTAK 4006 ve İHA-1 sertifikalı mühendislik deneyimi',
    ],
    websiteUrl: 'https://www.xn--robotikktphanem-6vbb.com/',
    portfolioHref: '/portfoy#robotik-kutuphanem-3d',
    portfolioLabel: 'Portföy çalışmasını gör',
  },
  {
    ...logos('aspire-turkiye', 'cards'),
    name: 'Aspire Türkiye Alumni Hub',
    field: 'Girişimcilik & Mezun Ekosistemi',
    about:
      'Türkiye’deki Aspire programı mezunları tarafından gönüllülük esasıyla yürütülen girişimcilik ve fırsat altyapısıdır. İlk nesil üniversiteliler ve üreticiler için burs, fon, staj ve kuluçka bilgilerini açık, takip edilebilir yollara dönüştürür; beş tematik laboratuvar üzerinden fikir aşamasından prototipe geçişi destekler.',
    highlights: [
      'Opportunity Lab: burs, fellowship, staj ve uluslararası çağrıların açık derlemesi',
      'Build Lab: first-gen kuluçka programı, problem atölyeleri ve akran incelemesi',
      'Funding & Resource Lab: AB proje yazımı ve uluslararası fon okuryazarlığı',
      'Research-to-Action & Field Lab: saha pilotları, peer matching ve açık rehberler',
    ],
    websiteUrl: 'https://aspirehubs.org/',
  },
];

export const SPONSOR_ITEMS: PartnerItem[] = [
  {
    ...logos('iste', 'cards'),
    name: 'İskenderun Teknik Üniversitesi',
    field: 'Akademik & Teknoloji Ekosistemi',
    about:
      'İskenderun merkezli teknik üniversite olarak mühendislik, teknoloji, inovasyon ve girişimcilik odaklı eğitim ve uygulamalı araştırma yürütür. İSTE-TTO, araştırma merkezleri ve öğrenci topluluklarıyla bölgedeki genç teknoloji girişimlerine güçlü bir akademik zemin sunar.',
    highlights: [
      'Mühendislik, havacılık, denizcilik ve teknoloji odaklı fakülte yapısı',
      'İSTE-TTO, Ar-Ge projeleri ve uygulamalı mühendislik laboratuvarları',
      'Teknoversite vizyonu, öğrenci kulüpleri ve bölgesel girişimcilik desteği',
    ],
    websiteUrl: 'https://www.iste.edu.tr/',
  },
  {
    ...logos('hatay-mku', 'cards'),
    name: 'Hatay Mustafa Kemal Üniversitesi',
    field: 'Akademik & Gençlik Ekosistemi',
    about:
      '1992’den bu yana Antakya Tayfur Sökmen Kampüsü merkezli olarak lisans ve lisansüstü eğitim veren Hatay’ın köklü üniversitesidir. TEKNOFEST toplulukları, oyun geliştirme yarışmaları ve liderlik zirveleriyle bölgenin nitelikli genç yeteneklerini destekler.',
    highlights: [
      'Çok disiplinli fakülteler, enstitü ve meslek yüksekokullarıyla geniş akademi',
      'TEKNOFEST toplulukları, liderlik zirveleri ve öğrenci proje yarışmaları',
      'Antakya ve Hatay genelinde sürdürülebilir araştırma ve topluluk ağı',
    ],
    websiteUrl: 'https://mku.edu.tr/',
  },
  {
    ...logos('aspire-leaders', 'cards'),
    name: 'Aspire Leaders',
    field: 'Küresel Liderlik & Girişimcilik Ağı',
    about:
      'Harvard Business School öncülüğünde başlatılan ve 195 ülkeden ilk nesil üniversite öğrencilerini destekleyen küresel liderlik enstitüsüdür. Ücretsiz çevrim içi liderlik programı, yapay zekâ destekli hızlandırıcılar, mentorluk ve tohum fonlarıyla genç liderlerin etki projelerini büyütür.',
    highlights: [
      '195 ülkede 800.000+ gence ulaşan küresel liderlik ve mezun topluluğu',
      'Ücretsiz Aspire Leaders Program ve yapay zekâ destekli hızlandırıcı eğitimleri',
      'Mezun etki projelerine tohum fonu, uluslararası mentorluk ve kariyer erişimi',
    ],
    websiteUrl: 'https://www.aspireleaders.org/',
  },
  {
    ...logos('bizden-soyle', 'cards'),
    name: 'Bizden Söyle',
    field: 'Yemek Siparişi & Canlı Teslimat Platformu',
    about:
      'Hatay Arsuz merkezli olarak müşteri, restoran ortağı ve kuryeyi tek uygulamada buluşturan yemek siparişi ve canlı teslimat platformudur. Mobil uygulama ve tarayıcı üzerinden çevredeki restoranları listeler, harita üstünde canlı kurye takibi ve güvenli ödeme altyapısıyla hızlı teslimat sağlar.',
    highlights: [
      'Müşteri, restoran ve kuryeyi tek ekosistemde birleştiren sipariş platformu',
      'Hazırlık aşamasından kapıya kadar harita üzerinden canlı kurye konum takibi',
      'Çoklu sepet, 3D Secure veya kapıda ödeme seçenekleri ve 7/24 canlı destek',
    ],
    websiteUrl: 'https://bizdensoyle.com/',
  },
  {
    ...logos('base-coffee-roastery', 'cards'),
    name: 'Base Coffee Roastery',
    field: 'Nitelikli Kahve & Topluluk Mekânı',
    about:
      'Hatay Arsuz (Karaağaç Konarlı) merkezli nitelikli kahve kavurma ve kafe markasıdır. Özenle hazırlanan kahve çeşitleri, focaccia ve sağlıklı içeceklerinin yanı sıra 09.00–06.00 saatleri arasındaki uzun çalışma düzeni, sessiz çalışma alanı ve topluluk etkinlikleriyle bölgedeki gençlere ve üreticilere buluşma noktası sunar.',
    highlights: [
      'Nitelikli kavrulmuş kahve çeşitleri, focaccia ve sağlıklı içecek seçkisi',
      'Sessiz çalışma ortamı ve vize dönemleri dahil 09.00–06.00 arası kesintisiz açık saatler',
      'Müzik, atölye ve yerel topluluk etkinlikleriyle Arsuz–İskenderun buluşma noktası',
    ],
    websiteUrl: 'https://www.instagram.com/basecoffeeroastery_/',
    websiteLabel: 'Instagram sayfasını ziyaret et',
  },
];

// Alphabetically sorted (tr-TR, A -> Z)
export const AGENCY_PROJECTS: AgencyProject[] = [
  {
    ...logos('agriscore', 'cards'),
    title: 'Agriscore',
    category: 'Finans & Veri Bilimi',
    summary: 'Tarımsal üretim kayıtlarını ve nakit akışını birlikte değerlendirerek kredi incelemesine destek olur.',
  },
  {
    ...logos('bluwa', 'cards'),
    title: 'Bluwa',
    category: 'Donanım & IoT',
    summary: 'Akıllı su yönetimi ve su tasarrufu için geliştirilen IoT destekli çözüm ve tanıtım projesi.',
  },
  {
    ...logos('chekon', 'cards'),
    title: 'Chekon',
    category: 'Finans & Veri Bilimi',
    summary: 'Gelir, gider ve abonelikleri bir araya getirerek harcama kararlarının bütçeye etkisini gösteren kişisel ekonomi asistanı.',
  },
  {
    ...logos('gokkubbe', 'cards'),
    title: 'Gökkubbe',
    category: 'Donanım & IoT',
    summary: 'Arduino ve VL53L0X mesafe sensörüyle çevreyi tarayıp verileri Web Serial radar panelinde gösterir.',
  },
  {
    ...logos('izkaydet', 'cards'),
    title: 'İzKaydet',
    category: 'Web & Eklenti',
    summary: 'Web sitelerinde kullanıcı adımlarını kaydeden ve aynı akışları tekrar sınamayı sağlayan tarayıcı eklentisi.',
  },
  {
    ...logos('jarvis', 'cards'),
    title: 'Jarvis',
    category: 'Masaüstü & Mobil',
    summary: 'Windows üzerinde Türkçe çalışan, yerel ve bulut tabanlı yapay zekâ araçlarını birleştiren masaüstü asistanı.',
  },
  {
    ...logos('kapicim', 'cards'),
    title: 'Kapıcım',
    category: 'Web & Eklenti',
    summary: 'Apartman ve site yönetimlerinde aidat, banka hareketi, bakım ve karar kayıtlarını bina bazında toplar.',
  },
  {
    ...logos('kargas-workflow', 'cards'),
    title: 'Karga\'s Workflow',
    category: 'Yapay Zekâ & Otomasyon',
    summary: 'Kanıt tabanlı araştırma, yazılım geliştirme ve yapay zekâ iş akışı disiplinini düzenleyen çalışma sistemi.',
    publicRepoUrl: 'https://github.com/akakarga/Karga-s-Workflow',
  },
  {
    ...logos('ogrenceasy', 'cards'),
    title: 'Öğrenceasy',
    category: 'Web & Eklenti',
    summary: 'İSTE öğrencilerinin ders programlarına uygun etkinlikleri ve mekânları bulup İskenderun’da günlerini planlamasını sağlar.',
  },
  {
    ...logos('pinti', 'cards'),
    title: 'Pinti',
    category: 'Finans & Veri Bilimi',
    summary: 'E-ticaret satıcılarının komisyon, kargo, reklam ve iadeleri hesaba katarak ürün kârlılığını incelemesini sağlar.',
    publicRepoUrl: 'https://github.com/akakarga/pinti',
  },
  {
    ...logos('pistol-wars', 'cards'),
    title: 'Pistol Wars',
    category: 'Donanım & Oyun',
    summary: 'Silahların geri tepmesiyle hareket edilen, tek tuşla oynanan iki boyutlu fizik tabanlı düello oyunu.',
    publicRepoUrl: 'https://github.com/akakarga/pistol-wars-overdrive',
  },
  {
    ...logos('raventrade', 'cards'),
    title: 'RavenTrade',
    category: 'Finans & Veri Bilimi',
    summary: 'Piyasa verilerini toplamak, işlem stratejilerini geçmiş verilerle sınamak ve gerçek emir vermeden izlemek için geliştirilen platform.',
  },
  {
    ...logos('ravuno', 'cards'),
    title: 'Ravuno',
    category: 'Masaüstü & Mobil',
    summary: 'Git kullanan yazılım ekiplerinin proje güncelliğini, değişiklikleri ve olası çakışmaları yerel olarak takip etmesini sağlar.',
  },
  {
    ...logos('sortiva', 'cards'),
    title: 'Sortiva',
    category: 'Masaüstü & Mobil',
    summary: 'Bilgisayardaki dosyaları yerel öncelikli yapay zekâ ile sınıflandırmaya ve düzenlemeye yardımcı masaüstü uygulaması.',
  },
  {
    ...logos('tamam', 'cards'),
    title: 'Tamam',
    category: 'Masaüstü & Mobil',
    summary: 'Ocağı kapatma ve kapıyı kilitleme gibi günlük güvenlik kontrollerini Android cihazda çevrimdışı kaydeder.',
  },
  {
    ...logos('telco-churn', 'cards'),
    title: 'Telco Churn',
    category: 'Finans & Veri Bilimi',
    summary: 'Telekom müşterilerinin abonelikten ayrılma olasılığını tahmin eden makine öğrenmesi API’si ve sonuç paneli.',
    publicRepoUrl: 'https://github.com/akakarga/telco-customer-churn-prediction-team23-yztap2p',
  },
  {
    ...logos('turkish-finbot', 'cards'),
    title: 'Turkish FinBot',
    category: 'Finans & Veri Bilimi',
    summary: 'Borsa İstanbul verilerini birden fazla yapay zekâ ajanıyla analiz eder ve stratejileri geçmiş verilerle sınar.',
  },
  {
    ...logos('vibeatlas', 'cards'),
    title: 'VibeAtlas',
    category: 'Yapay Zekâ & Otomasyon',
    summary: 'Yaratıcı fikirleri konseptlere ve görsel ilham haritalarına dönüştürmeye yardımcı olan web uygulaması.',
  },
  {
    ...logos('yzta-bilissel-performans', 'cards'),
    title: 'YZTA Bilişsel Performans',
    category: 'Finans & Veri Bilimi',
    summary: 'Bilişsel performans skorunu makine öğrenmesiyle tahmin eden YZTA 2026 Datathon veri bilimi çalışması.',
  },
  {
    ...logos('zihingym', 'cards'),
    title: 'ZihinGYM',
    category: 'Yapay Zekâ & Otomasyon',
    summary: 'Yapay zekâdan yardım almadan önce kendi çözümünü üretmeyi teşvik eden düşünme egzersizleri uygulaması.',
  },
];

export const PORTFOLIO_CASES: PortfolioCase[] = [
  {
    id: 'zak-saha-sistemleri',
    title: '81 Aktif İşletmede Satış Noktası & Saha Sistemleri',
    source: 'ZAK Yazılım İş Ortaklığı',
    sector: 'Restoran, Perakende & Kuyumculuk · Hatay, Adana & KKTC',
    category: 'İşletme Sistemleri',
    summary:
      'ZAK Yazılım iş ortaklığıyla restoran, kafe, market, kuruyemişçi ve kuyumcularda barkod, stok, masa/adisyon ve POS donanım kurulumları sahada aktif olarak çalışıyor. İkram Künefe, Sandal Restaurant, Yelken Döner, Doğu Unlu Mamülleri, BERÇAĞ Kuyumculuk ve Müze De Bahçe (Lefkoşa) dahil 81 işletmede kesintisiz kullanım sürüyor.',
    deliverables: [
      'Restoran ve kafelerde masa düzeni, mutfak yazıcısı, adisyon ve paket servis kurulumu',
      'Market, şarküteri ve kuyumcularda barkodlu hızlı satış, stok ve canlı kur takibi',
      'Dokunmatik POS terminali, barkod okuyucu, online terazi ve yerinde ekip eğitimi',
    ],
    image: '/images/portfolio/zak-musteri-haritasi.jpg',
    imageAlt: 'ZAK Yazılım müşteri haritasında Hatay, Adana ve KKTC genelindeki 81 aktif işletme',
    href: 'https://zakreferans.zakgoldman.com/',
    hrefLabel: '81 aktif müşteri haritası',
    internalTo: '/cozumler/isletme-sistemleri',
    internalLabel: 'İşletme Sistemleri',
  },
  {
    id: 'sanaltur360-mekanlar',
    title: '360° Sanal Tur & Dijital İkiz Uygulamaları',
    source: 'Sanaltur360 İştiraki',
    sector: 'Otel, Kafe, Perakende & Sağlık · Hatay & Gaziantep',
    category: '360° & Dijital İkiz',
    summary:
      'Sanaltur360 iştirakimizle konaklama, yeme-içme, showroom ve sağlık işletmelerinin mekânları 7/24 gezilebilir 360° sanal turlara dönüştürülüyor. Azul Hotel, Kahve Diyarı İskenderun, Tatlım Bank Ali Kılınç, Panorama Lavidas, Güçlü Kuruyemiş, Kırmızıoğlu Group, Zeno Mobilya ve Çözüm KBB Merkezi öne çıkan canlı projeler arasında yer alıyor.',
    deliverables: [
      'Yüksek çözünürlüklü 360° panoramik çekim ve VR uyumlu etkileşimli gezinti',
      'Google Street View, Google Haritalar ve Apple Maps konum entegrasyonu',
      'Tıklanabilir bilgi noktaları (infospot) ve web sitesine gömülebilir tur altyapısı',
    ],
    image: '/images/portfolio/sanaltur360-azul-otel.jpg',
    imageAlt: 'Sanaltur360 tarafından hazırlanan Azul Otel Arsuz 360 derece sanal tur görünümü',
    href: 'https://www.sanaltur360.com/sanal-turlar',
    hrefLabel: 'Canlı 360° turları incele',
  },
  {
    id: 'dmy360-ajans',
    title: '360° Sanal Tur, QR Menü, Hepgel & Dijital Görünürlük',
    source: 'DMY360Ajans İştiraki',
    sector: 'Perakende, Yeme-İçme & Yerel İşletmeler · İskenderun & Arsuz',
    category: 'Medya & 360°',
    summary:
      'İSTE Teknopark merkezli DMY360 Medya Reklam Ajans iştirakimizle işletmelerin harita, telefon ve masa içi görünürlüğü tek merkezden kuruluyor. Meyli Butik (Arsuz), Kasido Waffle Numune, Güçlü Kuruyemiş (İskenderun) ve So Big Burger (Arsuz) dahil 20’den fazla sektörde 250+ tamamlanan proje ve 500+ sahne çekimiyle canlı uygulamalar yürütülüyor.',
    deliverables: [
      '360° sanal tur, dijital ikiz, drone çekimi ve işletme tanıtım / yol tarifi videoları',
      'İşletmeye özel QR menü, NFC dijital kartvizit ve Hepgel dijital sadakat kartı',
      'Google, Apple, Yandex ve Tripadvisor harita kaydı ile reklam ve yapay zekâ destekli CRM',
    ],
    image: '/images/portfolio/dmy360-ajans.jpg',
    imageAlt: 'DMY360 Medya Reklam Ajans 360 derece sanal tur, QR menü, NFC kartvizit ve harita görünürlüğü vitrini',
    href: 'https://dmy360ajans.com/',
    hrefLabel: 'DMY360Ajans sitesini incele',
    internalTo: '/istirakler#dmy360-ajans',
    internalLabel: 'İştirak profili',
  },
  {
    id: 'robotik-kutuphanem-3d',
    title: '3D Baskı Atölyesi, Devre Simülasyonu & Donanım Arşivi',
    source: 'Robotik Kütüphanem İştiraki',
    sector: '3D Baskı, Gömülü Sistem & Eğitim · Türkiye Geneli',
    category: '3D Baskı & Donanım',
    summary:
      'Robotik Kütüphanem iştirakimiz, APEX projelerinin 3D baskı ve gömülü donanım prototipleme ayağını yürütüyor. Tarayıcı üzerinden model hazırlayan 3D Atölye, Arduino/ESP32/Raspberry Pi için 1.100’den fazla uygulamalı proje arşivi ve etkileşimli Devre Laboratuvarı ile tasarımdan fiziksel üretime hızlı geçiş sağlanıyor.',
    deliverables: [
      'İsimlik, tabela, pano, prototip parça ve kişiye özel çok renkli PLA 3D baskı',
      'Arduino Uno/Nano, ESP32, Raspberry Pi ve Python’da 1.100+ devre ve kod arşivi',
      'Tarayıcı tabanlı etkileşimli Devre Laboratuvarı ve sensör/mikrodenetleyici simülasyonu',
    ],
    image: '/images/portfolio/robotik-3d-atolye.jpg',
    imageAlt: 'Robotik Kütüphanem 3D Atölye tarayıcı içi 3D baskı tasarım ve baskı tablası önizlemesi',
    href: 'https://www.xn--robotikktphanem-6vbb.com/3d-at%C3%B6lye',
    hrefLabel: '3D Atölye ve projeleri incele',
    internalTo: '/cozumler/sanayi-ve-b2b',
    internalLabel: 'Sanayi & 3D Baskı',
  },
  {
    id: 'eva-bayan-kuaforu',
    title: 'EVA Bayan Kuaförü · Marka Vitrini & Web Deneyimi',
    source: 'APEX Üretimi',
    sector: 'Güzellik & Salon · Talas, Kayseri',
    category: 'Marka & Web',
    summary:
      'Talas, Kayseri’deki EVA Bayan Kuaförü için marka diliyle uyumlu sinematik vitrin web tasarımı, logo uyarlaması, sosyal medya görselleri ve tek dokunuşla WhatsApp randevu akışı geliştirildi.',
    deliverables: [
      'Sinematik video açılışlı, mobil uyumlu editoryal web tasarımı',
      'Gerçek saç ve renk çalışmaları galerisi ile filtrelenebilir hizmet menüsü',
      'Marka logosu, sosyal medya içerikleri ve doğrudan WhatsApp randevu akışı',
    ],
    image: '/images/portfolio/eva-bayan-kuaforu.jpg',
    imageAlt: 'EVA Bayan Kuaförü için tasarlanan sinematik web vitrini açılış ekranı',
    href: 'https://www.instagram.com/evabayankuaforu/',
    hrefLabel: 'Instagram sayfasını gör',
  },
];
