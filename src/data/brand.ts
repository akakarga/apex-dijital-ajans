export interface Founder {
  initials: string;
  name: string;
  discipline: string;
  university: string;
  city: string;
  focus: string;
}

export interface OperatingPrinciple {
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
}

export interface DeliveryPillar {
  title: string;
  description: string;
}

export const WHATSAPP_E164 = '905060928482';
export const WHATSAPP_DISPLAY = '0506\u00A0092\u00A084\u00A082';

export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(message)}`;
}

export const FOUNDERS: Founder[] = [
  {
    initials: 'GD',
    name: 'Gökhan Demir',
    discipline: 'Ekonomi',
    university: 'İSTE',
    city: 'İskenderun',
    focus: 'İş modeli analizi, büyüme stratejisi ve ticari kapsam mimarisi.',
  },
  {
    initials: 'MT',
    name: 'Muhammet Türkan',
    discipline: 'Bilgisayar Mühendisliği',
    university: 'İSTE',
    city: 'İskenderun',
    focus: 'Web ve mobil yazılım mimarisi, yapay zekâ otomasyonları ve sistem entegrasyonu.',
  },
  {
    initials: 'TK',
    name: 'Taha Yiğit Kılıç',
    discipline: 'Makine Mühendisliği',
    university: 'İSTE',
    city: 'İskenderun',
    focus: 'Sanayi süreç analizi, 3D teknik görselleştirme ve operasyonel iş akışı.',
  },
  {
    initials: 'ZE',
    name: 'Zafer Eryılmaz',
    discipline: 'Elektrik-Elektronik Mühendisliği',
    university: 'MKÜ',
    city: 'Antakya',
    focus: 'Donanım uyumu, sensör/IoT izleme panelleri ve saha altyapısı.',
  },
  {
    initials: 'MK',
    name: 'Mehmet Eren Kıvrak',
    discipline: 'Yönetim Bilişim Sistemleri',
    university: 'MKÜ',
    city: 'Antakya',
    focus: 'İşletme süreç tasarımı, bilgi sistemleri yönetimi ve dijital dönüşüm koordinasyonu.',
  },
];

export const OPERATING_PRINCIPLES: OperatingPrinciple[] = [
  {
    title: 'Ağır güven, keskin hız',
    description:
      'Kurumsal ciddiyetle planlar, haftalarca süren sunumlara takılmadan çalışan sistemler kurarız.',
  },
  {
    title: 'Tek muhatap, sıfır bahane',
    description:
      'Tasarım, yazılım, reklam ve donanım işlerini aynı ekip üzerinden takip edersiniz.',
  },
  {
    title: 'Ölçülebilir sonuç',
    description:
      'Başarıyı işinize uygun bir ölçütle takip ederiz. Bu bir teklif talebi, bir sipariş ya da kısalan işlem süresi olabilir.',
  },
  {
    title: 'Önce göster, sonra başla',
    description:
      'Soyut vaatler yerine mevcut düzeninizi inceler, somut ön analiz ve çalışan taslakla masaya otururuz.',
  },
];

export const SYSTEM_DELIVERY_PILLARS: DeliveryPillar[] = [
  {
    title: 'Tek elden analiz ve kurulum',
    description:
      'Mevcut kasa, stok, masa veya rezervasyon düzeninizi inceler, ihtiyaçları belirleriz.',
  },
  {
    title: 'Dijital kanallarla bütünleşik yapı',
    description:
      'Kasanızın web siteniz, QR menünüz ve sipariş kanallarınızla bağlantısını planlarız.',
  },
  {
    title: 'Kurulum, eğitim ve doğrudan destek',
    description:
      'Montaj, yazılım ayarları ve ekip eğitimini planlar, destek kapsamını yazılı teklifte belirtiriz.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'İhtiyacı netleştir',
    summary: 'Mevcut düzeninizi ve öncelikli darboğazı birlikte inceleriz.',
  },
  {
    number: '02',
    title: 'Çözümü kurgula',
    summary: 'İşletmenize özel tasarım, yazılım ve sistem mimarisini çıkarırız.',
  },
  {
    number: '03',
    title: 'Üret ve kur',
    summary: 'Onayladığınız tasarımı geliştirir, gerekli yazılım ve donanımı kurarız.',
  },
  {
    number: '04',
    title: 'Test et ve yayına al',
    summary: 'Hız, mobil uyum ve uçtan uca akışları doğrulayıp teslim ederiz.',
  },
  {
    number: '05',
    title: 'Bakım ve destek',
    summary: 'Yayın sonrası bakım, geliştirme ve destek kapsamını birlikte belirleriz.',
  },
];
