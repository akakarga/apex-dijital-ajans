export type MarqueePartnerKind = 'İştirak' | 'Sponsor' | 'İş Ortağı';

export interface MarqueePartner {
  id: string;
  name: string;
  kind: MarqueePartnerKind;
  logo?: string;
  href?: string;
  placeholder?: boolean;
}

export interface PortfolioCase {
  id: string;
  title: string;
  sector: string;
  category: string;
  year: string;
  summary: string;
  deliverables: string[];
  image?: string;
  href?: string;
  placeholder?: boolean;
}

export interface AgencyProject {
  id: string;
  title: string;
  stage: 'Aktif Geliştirme' | 'Yayında' | 'Ar-Ge & Ürün' | 'Hazırlık';
  discipline: string;
  summary: string;
  highlights: string[];
  image?: string;
  placeholder?: boolean;
}

export interface AffiliateItem {
  id: string;
  name: string;
  field: string;
  summary: string;
  logo?: string;
  href?: string;
  placeholder?: boolean;
}

export interface SponsorItem {
  id: string;
  name: string;
  tier: string;
  summary: string;
  logo?: string;
  href?: string;
  placeholder?: boolean;
}

/**
 * Ana sayfa hero altındaki kayan logo şeridi.
 * Gerçek SVG/PNG logoları public/images/partners/ altına eklediğinizde
 * name, logo ve placeholder: false alanlarını doldurmanız yeterlidir.
 */
export const MARQUEE_PARTNERS: MarqueePartner[] = [
  { id: 'slot-01', name: 'İştirak 01', kind: 'İştirak', placeholder: true },
  { id: 'slot-02', name: 'Sponsor 01', kind: 'Sponsor', placeholder: true },
  { id: 'slot-03', name: 'İştirak 02', kind: 'İştirak', placeholder: true },
  { id: 'slot-04', name: 'Sponsor 02', kind: 'Sponsor', placeholder: true },
  { id: 'slot-05', name: 'İş Ortağı 01', kind: 'İş Ortağı', placeholder: true },
  { id: 'slot-06', name: 'Sponsor 03', kind: 'Sponsor', placeholder: true },
  { id: 'slot-07', name: 'İştirak 03', kind: 'İştirak', placeholder: true },
  { id: 'slot-08', name: 'Sponsor 04', kind: 'Sponsor', placeholder: true },
];

/**
 * /portfoy — Yayın izni alınmış vaka çalışmaları.
 * Gerçek projeler eklendiğinde placeholder: false yapılarak canlı vaka kartına dönüşür.
 */
export const PORTFOLIO_CASES: PortfolioCase[] = [
  {
    id: 'case-slot-01',
    title: 'Kurumsal Web & E‑Ticaret Vaka Yuvası 01',
    sector: 'Perakende & E‑Ticaret',
    category: 'Web & E‑Ticaret',
    year: 'Taslak Yuva',
    summary:
      'Yayın onayı tamamlanan ilk kurumsal web veya e‑ticaret vaka çalışması; ekran görüntüleri, mimari kapsam ve ölçülebilir sonuçlarıyla bu alana eklenecektir.',
    deliverables: ['Özel arayüz ve hız mimarisi', 'Mobil dönüşüm ve WhatsApp akışı', 'Canlı yayın ve ölçümleme'],
    placeholder: true,
  },
  {
    id: 'case-slot-02',
    title: 'Marka Kimliği & 3D Uygulama Vaka Yuvası 02',
    sector: 'Marka & Üretim',
    category: 'Marka & 3D Tasarım',
    year: 'Taslak Yuva',
    summary:
      'Logo, kurumsal rehber, ambalaj veya 3D ürün görselleştirme projelerinin önce/sonra sunumu ve gerçek uygulama fotoğrafları bu yuvaya yerleştirilecektir.',
    deliverables: ['Kurumsal kimlik ve marka rehberi', 'Ambalaj, baskı ve fiziki sadakat kartı', '3D ürün ve mekân görselleştirme'],
    placeholder: true,
  },
  {
    id: 'case-slot-03',
    title: 'Yapay Zekâ & İşletme Sistemi Vaka Yuvası 03',
    sector: 'Hizmet & Saha Operasyonu',
    category: 'İşletme Sistemleri',
    year: 'Taslak Yuva',
    summary:
      'WhatsApp otomasyonu, kiosk yazılımı veya satış noktası POS/barkod kurulumuna ait gerçek saha çalışması ve iş akışı özeti bu alana eklenecektir.',
    deliverables: ['Kasa, stok ve çevrim içi entegrasyon', '7/24 AI talep karşılama akışı', 'Ekip eğitimi ve saha devri'],
    placeholder: true,
  },
  {
    id: 'case-slot-04',
    title: 'Sanayi, Mühendislik & B2B Vaka Yuvası 04',
    sector: 'Sanayi & İhracat',
    category: 'Sanayi & B2B',
    year: 'Taslak Yuva',
    summary:
      'Çok dilli teknik katalog, üretim takip paneli, 3D prototipleme veya elektrik-elektronik saha izleme projesinin gerçek çıktıları bu alana eklenecektir.',
    deliverables: ['Üretim ve iş emri takip ekranı', 'Çok dilli B2B teknik ürün kataloğu', 'Sensör/elektronik entegrasyon'],
    placeholder: true,
  },
];

/**
 * /projeler — APEX’in yürüttüğü özgün yazılım, ürün ve Ar-Ge projeleri.
 */
export const AGENCY_PROJECTS: AgencyProject[] = [
  {
    id: 'proj-slot-01',
    title: 'Proje Yuvası 01 · Yazılım & Otomasyon Ürünü',
    stage: 'Hazırlık',
    discipline: 'Bilgisayar Mühendisliği & YBS',
    summary:
      'APEX bünyesinde geliştirilen özgün SaaS, yapay zekâ iş akışı veya sektörel yazılım projesinin mimarisi ve canlı bağlantısı hazır olduğunda burada yayınlanacaktır.',
    highlights: ['Gerçek ürün ekranı ve teknik özet alanı hazır', 'Canlı bağlantı veya demo erişimi bağlanabilir'],
    placeholder: true,
  },
  {
    id: 'proj-slot-02',
    title: 'Proje Yuvası 02 · Donanım, IoT & 3D Prototip',
    stage: 'Hazırlık',
    discipline: 'Makine & Elektrik-Elektronik Müh.',
    summary:
      '3D baskı prototipleme, sensör izleme veya elektrik-elektronik tabanlı saha mühendisliği projeleri doğrulandıkça bu alana eklenecektir.',
    highlights: ['Teknik çizim ve prototip görseli alanı hazır', 'Saha ölçüm ve entegrasyon detayları eklenebilir'],
    placeholder: true,
  },
  {
    id: 'proj-slot-03',
    title: 'Proje Yuvası 03 · Sadakat & Kiosk Deneyimi',
    stage: 'Hazırlık',
    discipline: 'İşletme Sistemleri & Tasarım',
    summary:
      'Dijital/fiziki sadakat kartı ve self-servis kiosk yazılımı ekosistemine yönelik dikey ürün çalışmaları bu bölümde sergilenecektir.',
    highlights: ['Kiosk ve sadakat akışı görsel alanı hazır', 'Sektörel kurulum örneği eklenebilir'],
    placeholder: true,
  },
];

/**
 * /istirakler — APEX iştirakleri ve bağlı girişimler.
 */
export const AFFILIATE_ITEMS: AffiliateItem[] = [
  {
    id: 'aff-slot-01',
    name: 'İştirak Yuvası 01',
    field: 'Marka / Girişim Alanı Bekleniyor',
    summary: 'İştirak logosu, faaliyet alanı ve kısa tanıtımı onaylandığında bu karta eklenecektir.',
    placeholder: true,
  },
  {
    id: 'aff-slot-02',
    name: 'İştirak Yuvası 02',
    field: 'Marka / Girişim Alanı Bekleniyor',
    summary: 'İştirak logosu, faaliyet alanı ve kısa tanıtımı onaylandığında bu karta eklenecektir.',
    placeholder: true,
  },
  {
    id: 'aff-slot-03',
    name: 'İştirak Yuvası 03',
    field: 'Marka / Girişim Alanı Bekleniyor',
    summary: 'İştirak logosu, faaliyet alanı ve kısa tanıtımı onaylandığında bu karta eklenecektir.',
    placeholder: true,
  },
];

/**
 * /sponsorlar — Etkinlik, topluluk ve proje sponsorları.
 */
export const SPONSOR_ITEMS: SponsorItem[] = [
  {
    id: 'spn-slot-01',
    name: 'Sponsor Yuvası 01',
    tier: 'Ana Destekçi Yuvası',
    summary: 'Sponsor marka logosu ve destek kapsamı paylaşıldığında tek renkli kurumsal standartla bu alanda yer alacaktır.',
    placeholder: true,
  },
  {
    id: 'spn-slot-02',
    name: 'Sponsor Yuvası 02',
    tier: 'Teknoloji & Saha Yuvası',
    summary: 'Sponsor marka logosu ve destek kapsamı paylaşıldığında tek renkli kurumsal standartla bu alanda yer alacaktır.',
    placeholder: true,
  },
  {
    id: 'spn-slot-03',
    name: 'Sponsor Yuvası 03',
    tier: 'Etkinlik & Topluluk Yuvası',
    summary: 'Sponsor marka logosu ve destek kapsamı paylaşıldığında tek renkli kurumsal standartla bu alanda yer alacaktır.',
    placeholder: true,
  },
  {
    id: 'spn-slot-04',
    name: 'Sponsor Yuvası 04',
    tier: 'Çözüm Destekçisi Yuvası',
    summary: 'Sponsor marka logosu ve destek kapsamı paylaşıldığında tek renkli kurumsal standartla bu alanda yer alacaktır.',
    placeholder: true,
  },
];
