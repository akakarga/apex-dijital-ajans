# Apex Dijital Ajans — Web

**Dijitalde fark yaratanlar.**

Hatay (İskenderun & Antakya) merkezli, İstanbul ve tüm Türkiye’ye hizmet veren çok disiplinli dijital ajans ve işletme teknolojileri ekibinin resmi web uygulaması.

## Özellikler

- **7 Ana Çözüm Alanı:** Web & E-Ticaret, Yapay Zekâ & Otomasyon, Özel Yazılım & Mobil, Sosyal Medya & Reklam, Marka & 3D Tasarım, Sanayi & B2B ve İşletme Sistemleri (`/cozumler/:slug`)
- **Aranabilir Hizmet Kataloğu (`/katalog`):** 68 ajans hizmeti ve 18 işletme yazılım/donanım kalemi; her seçimde açılan kapsam açıklaması ve teslimat çıktıları
- **Doğrudan WhatsApp Brifing Akışı (`/bilgi-al`):** Seçilen hizmet ve sistemleri otomatik derleyip düzenlenebilir WhatsApp mesajına dönüştürür
- **Kurumsal Sayfalar:** Beş kurucu / beş disiplin (`/hakkimizda`), KVKK ve Gizlilik (`/gizlilik`)
- **Tam Yerel Performans:** Kendinden barındırılan Türkçe destekli `Host Grotesk`, `Schibsted Grotesk` ve `JetBrains Mono` yazı tipleri, sıfır harici takip/çerez

## Teknoloji Yığını

- React 19 + TypeScript 5
- Vite 6
- React Router 7
- Phosphor Icons (doğrudan ağaç sarsım uyumlu tekil içe aktarımlar)

## Kurulum ve Çalıştırma

```bash
npm install
npm run dev
```

### Üretim Derlemesi ve Önizleme

```bash
npm run typecheck
npm run build
npm run preview
```

## Yayınlama (Vercel)

Depo kökünde SPA yönlendirmeleri için [`vercel.json`](./vercel.json) hazırdır (`/(.*) -> /index.html`). Vercel’e doğrudan bağlanıp ek ayar gerektirmeden yayınlanabilir.
