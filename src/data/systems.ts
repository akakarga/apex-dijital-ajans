import { assetUrl } from './brand';

export type BusinessSystemKind = 'software' | 'hardware';

export interface HardwareSpec {
  label: string;
  value: string;
}

export interface BusinessSystemItem {
  id: string;
  kind: BusinessSystemKind;
  name: string;
  summary: string;
  process: string;
  deliverables: string[];
  specs?: HardwareSpec[];
  image?: string;
  imageAlt?: string;
}

export interface SectorBlueprint {
  id: string;
  label: string;
  headline: string;
  description: string;
  softwareIds: string[];
  hardwareIds: string[];
  highlights: string[];
}

export const BUSINESS_SOFTWARE_ITEMS: BusinessSystemItem[] = [
  {
    id: 'sys-sw-barkod',
    kind: 'software',
    name: 'Barkod ve Stok Yönetim Sistemi',
    summary: 'Hızlı perakende satış, anlık stok hareketi, raf etiketi ve gün sonu kasa raporu.',
    process:
      'Mağazanızdaki ürün gruplarını, barkod yapısını ve kasa akışını düzenleyip tek ekrandan hızlı satış ve anlık stok düşümü sağlayan sistemi kuruyoruz.',
    deliverables: [
      'Ürün, kategori ve barkod şablonlarının kurulumu',
      'Kasa, stok ve gün sonu kârlılık rapor ekranları',
      'Kasiyer ve depo ekibi için uygulamalı kullanım eğitimi',
    ],
  },
  {
    id: 'sys-sw-restoran',
    kind: 'software',
    name: 'Restoran, Masa ve Adisyon Sistemi',
    summary: 'Masa düzeni, mutfak yazıcısı aktarımı, adisyon ve paket servis takibi tek ekranda.',
    process:
      'Salon, teras, mutfak ve paket servis akışınızı dijital masa planına aktarıyor; sipariş alındığı anda ilgili mutfak veya bar yazıcısına hatasız iletilmesini sağlıyoruz.',
    deliverables: [
      'Mekânınıza özel masa planı ve dijital menü tanımı',
      'Mutfak yazıcısı, garson ekranı ve paket servis eşleşmesi',
      'Gün sonu kasa, iptal ve ürün satış analizi raporları',
    ],
  },
  {
    id: 'sys-sw-kuyumcu',
    kind: 'software',
    name: 'Kuyumculuk Stok ve Kur Yönetimi',
    summary: 'Gramaj, işçilik hesabı, barkodlu vitrin sayımı ve anlık altın kuru güncellemesi.',
    process:
      'Ayar, gram, işçilik ve has değer hesaplarını canlı kur verisiyle birleştirerek vitrin sayımı ve satış ekranında hatasız çalışan düzen kuruyoruz.',
    deliverables: [
      'Barkodlu ürün etiketi ve hızlı vitrin sayım akışı',
      'Canlı kur, gramaj ve işçilik hesaplama kurulumu',
      'Müşteri emanet, sipariş ve kasa takibi ayarları',
    ],
  },
  {
    id: 'sys-sw-rentacar',
    kind: 'software',
    name: 'Araç Kiralama ve Filo Takip Sistemi',
    summary: 'Filo doluluk takvimi, rezervasyon, sözleşme kaydı ve bakım hatırlatmaları.',
    process:
      'Araç filonuzun müsaitlik durumunu, müşteri sözleşmelerini, sigorta/muayene tarihlerini ve webden gelen rezervasyon taleplerini tek kontrol panelinde topluyoruz.',
    deliverables: [
      'Canlı filo doluluk ve rezervasyon takvimi kurulumu',
      'Sözleşme, teslim tutanağı ve cari kayıt düzeni',
      'Bakım, sigorta ve muayene otomatik hatırlatmaları',
    ],
  },
  {
    id: 'sys-sw-eticaret',
    kind: 'software',
    name: 'Bütünleşik E‑Ticaret ve Kasa Altyapısı',
    summary: 'Mağaza stoğuyla uyumlu çevrim içi satış, sanal POS ve kargo takip akışı.',
    process:
      'Fiziksel mağazanızdaki kasa ve stok yapısını çevrim içi mağazanızla senkronize ederek aynı ürünün hem rafta hem internette doğru stokla satılmasını sağlıyoruz.',
    deliverables: [
      'Mağaza ve çevrim içi stok senkronizasyonu',
      'Sanal POS ve kargo entegrasyonu kurulumu',
      'Tek panelden sipariş ve sevkiyat yönetimi',
    ],
  },
  {
    id: 'sys-sw-web',
    kind: 'software',
    name: 'Sektörel İşletme Web Altyapısı',
    summary: 'Hızlı açılan, mobil uyumlu ve saha operasyonunuzla uyumlu kurumsal web kurulumu.',
    process:
      'Sektörünüze özel içerik yapısı, ürün/hizmet vitrini ve doğrudan iletişim akışıyla saha operasyonunuzu destekleyen hızlı bir kurumsal web altyapısı hazırlıyoruz.',
    deliverables: [
      'Sektöre uygun mobil öncelikli tasarım ve yönetim paneli',
      'Haritalar, WhatsApp ve hızlı talep yönlendirme bağlantıları',
      'Arama motoru temel teknik ayarları ve canlı yayın',
    ],
  },
  {
    id: 'sys-sw-mobil',
    kind: 'software',
    name: 'İşletmeye Özel Mobil Uygulama',
    summary: 'Müşteri sadakati, saha satışı veya sipariş takibi için Android ve iOS uygulamaları.',
    process:
      'Müşterilerinizin telefondan kolayca sipariş vermesi veya saha ekibinizin anlık veri girmesi için mevcut işletme yazılımınızla haberleşen mobil uygulama geliştiriyoruz.',
    deliverables: [
      'Android ve iOS uyumlu kullanıcı arayüzü ve geliştirme',
      'Mevcut stok, sipariş veya kasa sistemiyle bağlantı',
      'Mağaza yayın hazırlığı ve ekip kullanım devri',
    ],
  },
  {
    id: 'sys-sw-guvenlik',
    kind: 'software',
    name: 'İş Yeri Kamera ve Alarm Sistemleri',
    summary: 'Mağaza, depo ve atölye alanları için keşifli kamera, kayıt ve alarm altyapısı.',
    process:
      'Mekânınızın kör noktalarını ve giriş çıkışlarını yerinde veya proje üzerinden inceleyip uygun kamera, kayıt cihazı ve uzaktan mobil izleme düzenini planlayıp kuruyoruz.',
    deliverables: [
      'Mekân keşfi ve kamera/sensör yerleşim planı',
      'Kayıt cihazı, kablolama ve mobil izleme kurulumu',
      'Test, devreye alma ve kullanım bilgilendirmesi',
    ],
  },
  {
    id: 'sys-sw-ozel',
    kind: 'software',
    name: 'Kuruma Özel Süreç Yazılımı',
    summary: 'Hazır sistemlerin karşılamadığı bayi, üretim, depo veya saha iş akışlarına özel yazılım.',
    process:
      'İşletmenizin kendine özgü operasyon kurallarını analiz edip gereksiz modüller olmadan tam ekibinizin çalışma biçimine oturan özel yazılım geliştiriyoruz.',
    deliverables: [
      'Süreç analizi ve ekran akış prototipi',
      'Yetki seviyeli özel yazılım geliştirme ve test',
      'Eğitim, devreye alma ve bakım planı',
    ],
  },
  {
    id: 'sys-sw-kiosk',
    kind: 'software',
    name: 'Kiosk Yazılımı',
    summary: 'Restoran, mağaza ve kurumlar için self‑servis sipariş, sıra alma ve bilgilendirme ekran yazılımı.',
    process:
      'Dokunmatik dikey veya masaüstü kiosk ekranlarınız için müşterinin sıra beklemeden ürün seçip sipariş veya talep oluşturabileceği, mutfak ve kasa sisteminizle haberleşen sade kiosk yazılımı kuruyoruz.',
    deliverables: [
      'Dokunmatik ekrana özel büyük tipografili self‑servis arayüz',
      'Mutfak yazıcısı, adisyon, ödeme veya sıra sistemi entegrasyonu',
      'Uzaktan menü, görsel ve kampanya güncelleme paneli',
    ],
  },
  {
    id: 'sys-sw-dijital-sadakat',
    kind: 'software',
    name: 'Dijital Sadakat Kartı',
    summary: 'Apple Wallet, Google Wallet ve QR tabanlı puan, damga ve düzenli müşteri ödül sistemi.',
    process:
      'Müşterilerinizin uygulama indirme zorunluluğu olmadan telefon cüzdanına veya QR ile erişebileceği markalı sadakat kartını kuruyor, puan kazanımı ve tekrar ziyaret kampanyalarını kasa akışınıza bağlıyoruz.',
    deliverables: [
      'Apple Wallet, Google Wallet ve QR uyumlu markalı dijital kart',
      'Kasa ve personel için hızlı puan/damga okutma ekranı',
      'Müşteri tekrar ziyaret ve kampanya bildirim raporları',
    ],
  },
];

export const BUSINESS_HARDWARE_ITEMS: BusinessSystemItem[] = [
  {
    id: 'sys-hw-tek-pc',
    kind: 'hardware',
    name: 'Dokunmatik Tek Ekranlı POS Terminali',
    summary: 'Riopos 15.6" dokunmatik ekran, Intel Core i5 işlemci, 8 GB RAM ve 128 GB M.2 SSD satış terminali.',
    process:
      'Yoğun kasa ve servis temposuna uygun dokunmatik terminali seçip yazılım, yazıcı ve okuyucu bağlantıları hazır şekilde tezgâhınızda devreye alıyoruz.',
    specs: [
      { label: 'Marka', value: 'Riopos' },
      { label: 'Ekran', value: '15.6" kapasitif dokunmatik' },
      { label: 'İşlemci', value: 'Intel Core i5 (6. nesil, 2.4 GHz)' },
      { label: 'Bellek & Disk', value: '8 GB RAM · 128 GB M.2 SSD' },
      { label: 'Sistem Uyumu', value: 'Windows 10 / POSReady 7 uyumlu' },
      { label: 'Gövde', value: 'Açık çerçeveli katlanabilir masaüstü stand' },
    ],
    deliverables: [
      'Kasa yazılımına uyumlu donanım tedariği ve montaj',
      'Çevre birimi (yazıcı, okuyucu, çekmece) bağlantı testi',
      'Kasiyer ekranı ayarları ve yerinde devreye alma',
    ],
    image: assetUrl('/images/hardware/pos-tek-ekran.jpg'),
    imageAlt: 'Riopos dokunmatik tek ekranlı POS terminali',
  },
  {
    id: 'sys-hw-cift-pc',
    kind: 'hardware',
    name: 'Dokunmatik Çift Ekranlı POS Terminali',
    summary: 'Riopos 15.6" ana ekran + müşteri ekranı, Intel Core i5, 8 GB RAM ve 128 GB M.2 SSD.',
    process:
      'Kasiyer tarafında hızlı işlem ekranı, müşteri tarafında ise sepet toplamı ve kampanya görünümü sunan çift ekranlı kasa sistemini kullanıma hazır teslim ediyoruz.',
    specs: [
      { label: 'Marka', value: 'Riopos' },
      { label: 'Ekranlar', value: '15.6" ana dokunmatik + arka müşteri ekranı' },
      { label: 'İşlemci', value: 'Intel Core i5 (6. nesil, 2.4 GHz)' },
      { label: 'Bellek & Disk', value: '8 GB RAM · 128 GB M.2 SSD' },
      { label: 'Sistem Uyumu', value: 'Windows 10 / POSReady 7 uyumlu' },
      { label: 'Gövde', value: 'Çift yönlü masaüstü stand' },
    ],
    deliverables: [
      'Çift ekranlı terminal kurulumu ve ekran yapılandırması',
      'Müşteri ekranında ürün listesi ve toplam görünümü',
      'Tüm kasa çevre birimleriyle uçtan uca test',
    ],
    image: assetUrl('/images/hardware/pos-cift-ekran.jpg'),
    imageAlt: 'Riopos müşteri ekranlı dokunmatik çift ekranlı POS terminali',
  },
  {
    id: 'sys-hw-terazi',
    kind: 'hardware',
    name: 'Online Barkodlu Terazi',
    summary: 'CAS ER serisi paslanmaz kefeli, 3 LCD ekranlı, ticari onaylı ve barkod sistemine bağlı terazi.',
    process:
      'Tartılı ürünlerinizin fiyat, PLU kodu ve barkod şablonlarını kasa yazılımıyla haberleşecek biçimde teraziye tanımlayıp tek tartımda kasaya okunmasını sağlıyoruz.',
    specs: [
      { label: 'Marka / Seri', value: 'CAS ER Serisi' },
      { label: 'Kefe', value: 'Paslanmaz çelik düz kefe' },
      { label: 'Gösterge', value: '3 pencereli arka aydınlatmalı LCD (ağırlık, birim, toplam)' },
      { label: 'Tuş Takımı', value: 'Sayısal tuşlar, M1–M3 hafıza ve dara/sıfırlama' },
      { label: 'Onay & Güç', value: 'Ticari onaylı (M mühürlü) · dahili şarjlı akü & adaptör' },
      { label: 'Entegrasyon', value: 'Barkod ve kasa sistemleriyle online veri aktarımı' },
    ],
    deliverables: [
      'Ürün/PLU listesinin teraziye aktarımı ve etiket tasarımı',
      'Barkod sistemiyle anlık veri haberleşmesi kurulumu',
      'Tartım ve kasa okutma doğrulama testi',
    ],
    image: assetUrl('/images/hardware/online-terazi.jpg'),
    imageAlt: 'CAS online barkodlu dijital satış noktası terazisi',
  },
  {
    id: 'sys-hw-barkod-yazici',
    kind: 'hardware',
    name: 'Barkod ve Raf Etiket Yazıcısı',
    summary: 'Riopos direkt termal (şeritsiz), şeffaf rulo penceresi ve seri baskı kapasiteli etiket yazıcısı.',
    process:
      'Günlük baskı hacminize ve etiket ölçünüze uygun termal yazıcıyı kuruyor, mağazanıza özel ürün ve raf etiketi tasarımlarını tek tıkla yazdırılacak şekilde ayarlıyoruz.',
    specs: [
      { label: 'Marka', value: 'Riopos' },
      { label: 'Baskı Türü', value: 'Direkt termal (ribon / şerit gerektirmez)' },
      { label: 'Kullanım', value: 'Ürün barkodu, raf etiketi ve koli etiketi' },
      { label: 'Gövde', value: 'Şeffaf üst rulo izleme penceresi, mandallı kapak' },
      { label: 'Kontrol', value: 'POWER / ERROR LED göstergeleri ve üst FEED tuşu' },
      { label: 'Entegrasyon', value: 'POS ve stok yazılımından doğrudan toplu baskı' },
    ],
    deliverables: [
      'Etiket ölçüsüne uygun yazıcı kurulumu ve kalibrasyon',
      'Ürün, raf ve fiyat etiketi şablon tasarımı',
      'Stok yazılımından doğrudan toplu baskı testi',
    ],
    image: assetUrl('/images/hardware/barkod-yazici.jpg'),
    imageAlt: 'Riopos masaüstü termal barkod ve raf etiketi yazıcısı',
  },
  {
    id: 'sys-hw-kablosuz-okuyucu',
    kind: 'hardware',
    name: 'Kablosuz Barkod Okuyucu',
    summary: 'Riopos 1D/2D karekod okuyabilen, ergonomik gövdeli kablosuz el tipi barkod okuyucu.',
    process:
      'Büyük koliler, raf sayımları ve hareketli kasa işlemleri için menzili yüksek kablosuz barkod okuyucuyu terminalinize eşleştirip hızlı okuma ayarlarını tamamlıyoruz.',
    specs: [
      { label: 'Marka', value: 'Riopos' },
      { label: 'Okuma Türü', value: '1D çizgili barkod ve 2D karekod (QR)' },
      { label: 'Bağlantı', value: 'Kablosuz kullanım (USB alıcı / Bluetooth desteği)' },
      { label: 'Ergonomi', value: 'Kaymaz dokulu tabanca gövde ve korumalı başlık' },
      { label: 'Kullanım', value: 'Depo sayımı, büyük koli ve reyon içi hareketli okutma' },
    ],
    deliverables: [
      'Terminal eşleştirmesi ve kablosuz bağlantı kurulumu',
      '1D/2D barkod formatı ve Türkçe karakter ayarları',
      'Depo sayım ve satış ekranı okutma testi',
    ],
    image: assetUrl('/images/hardware/kablosuz-barkod-okuyucu.jpg'),
    imageAlt: 'Riopos kablosuz el tipi 2D barkod okuyucu',
  },
  {
    id: 'sys-hw-masaustu-okuyucu',
    kind: 'hardware',
    name: 'Masaüstü Sabit Barkod Okuyucu',
    summary: 'Tscan eller serbest, çok yönlü 1D/2D karekod ve telefon ekranından okuyabilen USB okuyucu.',
    process:
      'Kasiyerin iki elini serbest bırakarak sıra bekleme süresini azaltan yüksek hızlı masaüstü okuyucuyu tezgâha yerleştirip satış yazılımıyla senkronize ediyoruz.',
    specs: [
      { label: 'Marka', value: 'Tscan' },
      { label: 'Okuma Türü', value: '1D barkod ve 2D karekod (QR) · çok yönlü okuma' },
      { label: 'Sensör', value: 'Geniş pencereli imager · telefon ekranından okuma' },
      { label: 'Kullanım', value: 'Eller serbest (hands-free) otomatik algılama' },
      { label: 'Bağlantı', value: 'USB tak-çalıştır (ek sürücü gerektirmez)' },
      { label: 'Gövde', value: 'Açı ayarlı kompakt masaüstü stand' },
    ],
    deliverables: [
      'Eller serbest 1D/2D yüksek hızlı okuyucu kurulumu',
      'Kasa yazılımı otomatik odak ve satır geçme ayarı',
      'Yoğun sepet okutma hız testi',
    ],
    image: assetUrl('/images/hardware/masaustu-barkod-okuyucu.jpg'),
    imageAlt: 'Tscan masaüstü sabit eller serbest 2D barkod okuyucu',
  },
  {
    id: 'sys-hw-termal-yazici',
    kind: 'hardware',
    name: 'Termal Fiş ve Mutfak Yazıcısı',
    summary: 'Hızlı ve sessiz direkt termal baskılı, üst çıkışlı kompakt kasa fişi ve mutfak adisyon yazıcısı.',
    process:
      'Kasa noktasına veya mutfak/bar alanına uygun ağ veya USB bağlantılı termal yazıcıyı kurup fiş başlığı, logo ve sipariş çıktısı düzenini hazır hale getiriyoruz.',
    specs: [
      { label: 'Baskı Türü', value: 'Direkt termal (mürekkep ve şerit gerektirmez)' },
      { label: 'Performans', value: 'Hızlı ve sessiz kasa fişi / mutfak adisyonu baskısı' },
      { label: 'Kâğıt Çıkışı', value: 'Üstten çıkışlı tırtıklı kesim ağzı' },
      { label: 'Kontrol', value: 'Üst panel FEED tuşu ve 3 durum LED göstergesi' },
      { label: 'Entegrasyon', value: 'POS yazılımı ve para çekmecesi tetikleme uyumu' },
    ],
    deliverables: [
      'Ethernet/USB bağlantısı ve kasa/mutfak yönlendirme ayarı',
      'Markanıza özel fiş başlığı ve mutfak adisyon tasarımı',
      'Kesintisiz sipariş yönlendirme testi',
    ],
    image: assetUrl('/images/hardware/termal-fis-yazici.jpg'),
    imageAlt: 'Kompakt termal fiş ve mutfak adisyon yazıcısı',
  },
  {
    id: 'sys-hw-para-cekmecesi',
    kind: 'hardware',
    name: 'Çelik Para Çekmecesi',
    summary: 'Mat siyah elektrostatik boyalı çelik gövdeli, anahtarlı kilitli ve yazıcı tetiklemeli para çekmecesi.',
    process:
      'Tezgâh ölçünüze uygun çelik gövdeli para çekmecesini fiş yazıcısı üzerinden yalnızca nakit satışta otomatik açılacak biçimde güvenli olarak bağlıyoruz.',
    specs: [
      { label: 'Gövde', value: 'Elektrostatik mat siyah boyalı dayanıklı çelik kasa' },
      { label: 'Güvenlik', value: 'Ön panel anahtarlı silindir kilit mekanizması' },
      { label: 'Ön Yuva', value: 'Çekmeceyi açmadan slip ve belge atma yarık yuvası' },
      { label: 'Tetikleme', value: 'Fiş yazıcısı üzerinden nakit satışta otomatik açılma' },
      { label: 'Taban', value: 'Tezgâhı koruyan kaymaz kauçuk ayaklar' },
    ],
    deliverables: [
      'Tezgâh uyumlu kasa çekmecesi montajı',
      'Yazıcı üzerinden otomatik tetikleme bağlantısı',
      'Kilit ve nakit bölmesi kontrolü',
    ],
    image: assetUrl('/images/hardware/celik-para-cekmecesi.jpg'),
    imageAlt: 'Anahtarlı çelik kasa para çekmecesi',
  },
  {
    id: 'sys-hw-pos',
    kind: 'hardware',
    name: 'Yeni Nesil Yazarkasa POS',
    summary: 'inPOS m530 · TÜBİTAK ve GİB onaylı, 3.5" dokunmatik ekranlı, 4G ve temassız destekli yazarkasa POS.',
    process:
      'Satış noktanızdaki kasa yazılımıyla yeni nesil yazarkasa POS cihazı arasındaki ödeme ve fiş aktarım sürecini koordine ederek tutar giriş hatalarını ortadan kaldırıyoruz.',
    specs: [
      { label: 'Marka / Model', value: 'inPOS m530' },
      { label: 'Onay & Güvenlik', value: 'TÜBİTAK ve GİB onaylı · PCI v6.0, EMV, PayPass, PayWave' },
      { label: 'Ekran & Tuşlar', value: '3.5" renkli kapasitif dokunmatik + aydınlatmalı fiziksel tuş takımı' },
      { label: 'İşlemci & Hafıza', value: '4 çekirdekli işlemci · 20 yıl mali hafıza · sınırsız EKÜ' },
      { label: 'Ödeme Türleri', value: 'Temassız (NFC), çipli kart, manyetik kart ve QR ödeme' },
      { label: 'Bağlantı', value: '4G / 2G mobil ve masaüstü kullanım · çoklu banka & yemek kartı' },
    ],
    deliverables: [
      'Mevcut satış yazılımıyla entegrasyon planı ve bağlantısı',
      'Tutar aktarımı ve fiş çıktısı uçtan uca kontrolü',
      'Kasiyer için pratik ödeme alma eğitimi',
    ],
    image: assetUrl('/images/hardware/yazarkasa-pos.jpg'),
    imageAlt: 'inPOS m530 yeni nesil yazarkasa POS cihazı',
  },
];

export const ALL_BUSINESS_SYSTEMS: BusinessSystemItem[] = [
  ...BUSINESS_SOFTWARE_ITEMS,
  ...BUSINESS_HARDWARE_ITEMS,
];

export const SECTOR_BLUEPRINTS: SectorBlueprint[] = [
  {
    id: 'restoran',
    label: 'Restoran & Kafe',
    headline: 'Masa, mutfak, paket servis ve QR sipariş tek düzende.',
    description:
      'Garson siparişi, mutfak fiş yazıcısı, komisyonsuz QR menü ve haritalar görünürlüğü birlikte kurulur.',
    softwareIds: ['sys-sw-restoran'],
    hardwareIds: ['sys-hw-tek-pc', 'sys-hw-termal-yazici', 'sys-hw-para-cekmecesi'],
    highlights: [
      'Komisyonsuz QR menü ve doğrudan WhatsApp paket sipariş',
      'Google Haritalar görünürlüğü ve yorum akışı',
      'Kasa, mutfak ve ekip eğitimi tek kurulumda',
    ],
  },
  {
    id: 'perakende',
    label: 'Market & Perakende',
    headline: 'Hızlı kasa, anlık stok doğruluğu ve çevrim içi mağaza uyumu.',
    description:
      'Çift ekran POS, barkod okuyucu, online terazi ve raf etiketleri mağaza stoğuyla senkron çalışır.',
    softwareIds: ['sys-sw-barkod', 'sys-sw-eticaret'],
    hardwareIds: ['sys-hw-cift-pc', 'sys-hw-masaustu-okuyucu', 'sys-hw-terazi', 'sys-hw-barkod-yazici'],
    highlights: [
      'Tek tık raf etiketi ve barkodlu ürün girişi',
      'Anlık kasa ve depo stok takibi',
      'İsteğe bağlı çevrim içi mağaza bağlantısı',
    ],
  },
  {
    id: 'kuyumcu',
    label: 'Kuyumculuk',
    headline: 'Anlık kur, gramaj ve işçilik takibi vitrin prestijiyle birleşir.',
    description:
      'Barkodlu vitrin sayımı, güncel altın kuru hesaplaması ve markaya yakışan dijital vitrin bir arada.',
    softwareIds: ['sys-sw-kuyumcu'],
    hardwareIds: ['sys-hw-cift-pc', 'sys-hw-barkod-yazici', 'sys-hw-kablosuz-okuyucu'],
    highlights: [
      'Barkodlu hızlı vitrin ve kasa sayımı',
      'Güncel kur ve işçilik bilgilerini kullanan satış ekranı',
      'Yüksek kaliteli ürün çekimi ve dijital vitrin',
    ],
  },
  {
    id: 'filo',
    label: 'Araç Kiralama & Filo',
    headline: 'Rezervasyon, sözleşme ve çok dilli müşteri talebi tek panelde.',
    description:
      'Web ve WhatsApp üzerinden gelen talepler doğrudan filo doluluk takvimine bağlanır.',
    softwareIds: ['sys-sw-rentacar', 'sys-sw-web'],
    hardwareIds: ['sys-hw-tek-pc', 'sys-hw-termal-yazici'],
    highlights: [
      'Çok dilli online araç vitrini ve rezervasyon',
      '7/24 AI WhatsApp talep karşılama',
      'Filo doluluk, sözleşme ve bakım takibi',
    ],
  },
];
