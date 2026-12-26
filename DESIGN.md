# Apex Dijital Ajans | Web tasarımı

27 Aralık 2026 · V7 · [Ürün özeti](PRODUCT.md)

## Sanat yönetimi

V2 monogramın düz, üç parçalı geometrisi korunur. Açılışta tek bir koyu bazalt cephe fotoğrafı ve altın noktayla biten iki satırlı “Dijitalde fark yaratanlar.” başlığı kullanılır. Fotoğraf sabit kalır. Alt logo şeridi üst menünün çizgisiyle aynı genişliktedir. Kullanıcı hareketi azaltmayı seçtiğinde şerit durur.

Ana sayfa ve yedi çözümün giriş alanı en az görünür ekran yüksekliğini doldurur (`100svh` / `100dvh`). Kısa ekranlarda başlık, görsel ve boşluklar birlikte uyarlanır. Büyütülmüş metin daha fazla alan gerektirdiğinde sayfa dikey olarak uzayabilir.

Obsidyen `#090B0E` açılış ve kapanışta, karbon `#12161D` sipariş akışında, fildişi `#F6F5F0` ve `#EDEAE2` seçim ve okuma yüzeylerinde kullanılır. Şampanya altın `#D4A853` logoya, noktaya ve çizim detaylarına ayrılır. Kobalt `#2563EB` eylemleri ve etkin seçimleri belirtir.

Ana sayfa çözüm dizini geniş ekranda imleç veya klavye odağıyla görseli değiştirir. Dar ekranda bağlantıların kendi görsel ve açıklamaları doğrudan görünür. Sipariş akışı aynı hizada üç eşit oranlı (`1.18`) fotoğraf kartı, kapanış çizimi ise özgün ApexMark bileşenini kullanır. Çözüm sayfalarında tam yükseklikte koyu açılış, iki eşit `16/10` tamamlayıcı kare, sola yaslı açılır açıklamalar ve her hizmet seçildiğinde açılan kapsam açıklaması bulunur.

## Dar alanlarda okunabilirlik

- Kurucu kartları geniş ekranda dört bağlantıyı tek sırada tutar. Kart daraldığında “Yakında” bilgisi simge ve kanal adının altına geçer. 920 piksel ve altında iki sütun kullanılır. Kurucu değiştiğinde kare fotoğrafın boyutu korunur.
- 600 piksel ve altında blog karşılaştırmaları satır başlığıyla gruplanır. Her değerin üstünde ait olduğu sütunun adı görünür. Masaüstünde yazı kartlarının yazarları aynı satırda hizalanır.
- Ürün önizlemesinde kapatma düğmesi kaydırırken görünür kalır. Fotoğrafı beklenen donanım açıkça belirtilir. Mevcut fotoğrafın çerçeveye sığması için `object-fit: contain` kullanılır.

## Uygulama

- `src/index.css` temel stilleri, ana sayfayı ve ortak bileşenleri içerir. `src/pages.css` iç sayfaları, `src/fonts.css` yerel yazı tiplerini tanımlar. Host Grotesk, Schibsted Grotesk ve JetBrains Mono için Türkçe alt kümeler `public/fonts` içindedir. Lisans ve telif bildirimleri aynı klasördedir.
- `src/components/Services.tsx` katalog ve çözüm sayfalarının ortak seçim listesidir. `BusinessSystems.tsx` sektör seçimlerini, `Founders.tsx` her iki kurucu görünümünü yönetir.
- Tarayıcının kendi kaydırması ve CSS geçişleri kullanılır. Hareket azaltma tercihinde geçişler ve yumuşak kaydırma kapanır. İçeriğin görünmesi animasyon tamamlanmasına bağlı değildir.
- Bağımlılık ve kilit dosyası değişmedi. Kısıtlı Windows ortamında Vite’ın varsayılan yapılandırma yükleyicisi üst dizini okuyamadığı için derleme ve önizleme komutları `--configLoader runner` kullanır. Yerel önizleme için `npm.cmd run preview -- --host 127.0.0.1 --port 4186` kullanılabilir.

## V7 yerel kontrolü

27 Aralık 2026 · Windows, Node 24.14.1, npm 11.11.0, Vite 6.4.6 ve Chromium 148.

- `npm run typecheck` ve `npm run build` geçti. Üretim derlemesi hem kök dizinde hem de `/apex-dijital-ajans/` altında yerel olarak doğrulandı.
- 23 sayfa ve 404 görünümünde, 58 ekran ölçüsünde toplam 1.392 yerleşim incelendi. Belge taşması, ekran altında boş şerit, taşan blog tablosu veya kırık görsel görülmedi. Ana sayfa ile yedi çözümün açılışları her ölçüde ilk ekranı doldurdu.
- Alt kategori bağlantıları, kurucu kartları, blog araması, dokuz ürün önizlemesi ve WhatsApp mesajı önizlemesi denendi. Mesaj gönderilmedi. Fiziksel cihaz, Firefox ve Safari kontrolü yapılmadı.

## Önceki yerel kontrol

23 Aralık 2026 · Windows, Node 24.14.1, npm 11.11.0, Vite 6.4.6.

- `npm run typecheck` ve `npm run build` çıkış kodu 0. Üretim çıktısı `dist/`.
- Chromium üretim önizlemesinde 13 ana yol (`/` dâhil tüm çözümler, katalog, hakkımızda, bilgi al, gizlilik, 404), `1920×1080`, `1440×900`, `1120×800`, `1024×768`, `820×1180`, `390×844` ve `667×375` ekranlarda kontrol edildi. 91 yüklemede yatay sayfa taşması, yarım ekran beyaz boşluk, kırık görsel veya konsol/form hatası görülmedi.
- Menü, vitrin, çözüm detay geçişleri, katalog derin araması, toplu ve tekli seçim, iptal, düzenlenebilir WhatsApp mesajı, gizlilik ve kurucu açıklamaları doğrulandı.
- Kamusal metinlerde ve derlenmiş paketlerde fiyat, tedarikçi veya paket sızıntısı bulunmadı.
