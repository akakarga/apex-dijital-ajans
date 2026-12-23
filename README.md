<p align="center">
  <img src="public/brand/apex-mark-gold.svg" alt="Apex Dijital Ajans" width="64" />
</p>

<h1 align="center">Apex Dijital Ajans</h1>

<p align="center">
  <strong>Dijitalde fark yaratanlar.</strong><br />
  Hatay (İskenderun &amp; Antakya) merkezli, İstanbul ve tüm Türkiye’ye hizmet veren çok disiplinli dijital ajans ve işletme teknolojileri ekibinin resmi web uygulaması.
</p>

<p align="center">
  <a href="https://akakarga.github.io/apex-dijital-ajans/"><strong>Canlı Siteyi Aç →</strong></a>
  &nbsp;·&nbsp;
  <a href="https://akakarga.github.io/apex-dijital-ajans/katalog">Hizmet Kataloğu</a>
  &nbsp;·&nbsp;
  <a href="https://akakarga.github.io/apex-dijital-ajans/cozumler/isletme-sistemleri">İşletme Sistemleri</a>
  &nbsp;·&nbsp;
  <a href="https://akakarga.github.io/apex-dijital-ajans/bilgi-al">Bilgi Al</a>
</p>

<p align="center">
  <a href="https://github.com/akakarga/apex-dijital-ajans/actions/workflows/deploy-pages.yml">
    <img src="https://github.com/akakarga/apex-dijital-ajans/actions/workflows/deploy-pages.yml/badge.svg" alt="GitHub Pages Deploy" />
  </a>
  <img src="https://img.shields.io/badge/React-19-090B0E?logo=react&logoColor=D4A853" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-090B0E?logo=typescript&logoColor=D4A853" alt="TypeScript 5.8" />
  <img src="https://img.shields.io/badge/Vite-6-090B0E?logo=vite&logoColor=D4A853" alt="Vite 6" />
</p>

---

## Önizleme

<p align="center">
  <a href="https://akakarga.github.io/apex-dijital-ajans/">
    <img src="docs/preview-home.jpg" alt="Apex Dijital Ajans ana sayfa görünümü" width="100%" />
  </a>
</p>

<details>
  <summary><strong>Hizmet Kataloğu ve İşlem Açıklaması Görünümü</strong></summary>
  <br />
  <img src="docs/preview-catalog.jpg" alt="Apex Dijital Ajans hizmet kataloğu ve seçili hizmet açıklaması" width="100%" />
</details>

---

## Sayfa Mimarisi

| Yol | Açıklama |
| --- | --- |
| `/` | Tam ekran açılış, etkileşimli 7 çözüm vitrini, sipariş yolculuğu, 5 kurucu / 5 disiplin ve iletişim çağrısı |
| `/cozumler/:slug` | 7 ana çözüm alanı için ayrı detay sayfaları (`web-ve-eticaret`, `yapay-zeka-otomasyon`, `ozel-yazilim-mobil`, `sosyal-medya-reklam`, `marka-ve-3d-tasarim`, `sanayi-ve-b2b`, `isletme-sistemleri`) |
| `/katalog` | 9 kategoride 68 ajans hizmeti ve 18 işletme yazılım/donanım kalemi; anlık arama, filtreleme ve her seçimde açılan süreç/teslimat açıklaması |
| `/hakkimizda` | 5 kurucu çekirdek, çalışma ilkeleri ve 5 adımlı teslimat süreci |
| `/bilgi-al` | Seçilen hizmet ve sistemleri otomatik derleyen, düzenlenebilir doğrudan WhatsApp brifing ekranı |
| `/gizlilik` | Çerezsiz kullanım ve KVKK bilgilendirmesi |

## Tasarım ve Mühendislik İlkeleri

- **Marka Paleti:** Obsidyen (`#090B0E`), Karbon (`#12161D`), Sıcak Fildişi (`#F6F5F0`), Kum (`#EDEAE2`), Şampanya Altın (`#D4A853`) ve Kobalt (`#2563EB`)
- **Yerel Tipografi:** Kendinden barındırılan Türkçe alt kümeli `Host Grotesk`, `Schibsted Grotesk` ve `JetBrains Mono` (`public/fonts/`)
- **Hafif ve Hızlı:** Harici takip/analitik kodu, ağır animasyon kütüphanesi veya üçüncü parti font çağrısı yok; yalnızca tarayıcı yerel geçişleri ve kod bölünmüş (code-split) rotalar
- **Çift Yayın Desteği:** Varsayılan `/` kök yoluyla Vercel ve yerel geliştirmede, `VITE_BASE_PATH=/apex-dijital-ajans/` ile GitHub Pages alt yolunda SPA `404.html` yönlendirmesiyle sorunsuz çalışır

## Yerel Geliştirme

```bash
npm install
npm run dev
```

### Tip Kontrolü, Üretim Derlemesi ve Önizleme

```bash
npm run typecheck
npm run build
npm run preview
```

## Yayınlama

- **GitHub Pages (Otomatik):** `main` dalına yapılan her push [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) iş akışını tetikler; tip kontrolü, alt yol derlemesi ve SPA `404.html` çıktısıyla [`https://akakarga.github.io/apex-dijital-ajans/`](https://akakarga.github.io/apex-dijital-ajans/) adresine otomatik yayınlanır.
- **Vercel:** Depo kökündeki [`vercel.json`](vercel.json) SPA yönlendirmesi için hazırdır; ek ayar gerektirmeden doğrudan bağlanabilir.

## Ek Belgeler

- [Ürün Özeti (`PRODUCT.md`)](PRODUCT.md)
- [Tasarım ve Uygulama Notları (`DESIGN.md`)](DESIGN.md)
