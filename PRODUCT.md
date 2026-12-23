# Apex Dijital Ajans | Web ürün özeti

**Register** `brand`  
**Güncelleme** 23 Aralık 2026, Europe/Istanbul

## Amaç

Hatay’da İskenderun ve Antakya merkezli çalışan Apex Dijital Ajans’ın İstanbul ve Türkiye genelindeki işletmelere sunduğu hizmetleri anlatmak. Ziyaretçi telefonundan ya da bilgisayarından ilgili çözümü bulabilmeli, hizmetleri seçebilmeli ve WhatsApp mesajını gözden geçirip görüşmeyi başlatabilmeli.

## Kapsam

- Marka kuralları ve güncel tasarım kararları [DESIGN.md](DESIGN.md) içinde özetlenir. Kamusal web sitesinde bütçe, hazır paket ve etkileşimli demo ekranları yer almaz.
- `/` slogan, görsel vitrin, yedi çözüm alanı, sipariş akışı, beş kurucu ve iletişim davetini bir araya getirir. Görseller çalışma alanlarını betimler. Müşteri referansı veya fiziksel ofis kanıtı olarak sunulmaz.
- `/cozumler/:slug` için yedi sayfanın kaynağı `src/data/pillars.ts`. İşletme sistemlerinde dört sektörle ilişkili yazılım ve donanım seçimi vardır.
- `/katalog` yedi ana çözümün altında dokuz kategoride 68 ajans hizmeti sunar. İşletme yazılımları ve satış noktası donanımları ayrı gruplarda dokuzar kalemdir. İki grubu toplayarak benzersiz hizmet sayısı iddiasında bulunulmaz.
- `/hizmetler` ve `/paketler` kataloğa, `/sistemler` ilgili çözüm sayfasına yönlenir. Eski bağlantılar korunur. Kurucu bilgileri `/hakkimizda` sayfasında, gizlilik bilgileri `/gizlilik` sayfasındadır. Eşleşmeyen yollar ve çözüm adları 404 görünümünü açar.
- `/bilgi-al` ve `/iletisim` aynı ekranı kullanır. Seçimler React belleğinde tutulur. Yenilemede sıfırlanır. İsteğe bağlı bilgiler ve serbest metin, Bilgi Al ekranından çıkınca kaydedilmez. WhatsApp bağlantısı düzenlenen mesajı 0506 092 84 82 hattına taşır. Kullanıcı son gönderimi WhatsApp’ta onaylar.
- Kamusal metinlerde ve yayımlanan uygulama verisinde fiyat, vergi notu, teslim takvimi, hizmet kodu, tedarikçi kimliği veya hazır paket ekranı bulunmaz. Ürün sahipliği, lisans, garanti, fatura ve destek kapsamı yazılı teklifte ayrıca netleştirilir.
- Yeni referanslar için yayın izni ve doğrulanabilir bilgi gerekir. Kurucu adları ve disiplinleri `src/data/brand.ts` dosyasından alınır.
