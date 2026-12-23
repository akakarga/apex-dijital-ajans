import { Suspense, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { SOLUTION_PILLARS } from '../data/pillars';

const pages: Record<string, [string, string]> = {
  '/': ['Apex Dijital Ajans · Dijitalde fark yaratanlar.', 'Hatay’dan tüm Türkiye’ye marka tasarımı, web, özel yazılım, reklam, otomasyon ve işletme sistemleri.'],
  '/katalog': ['Hizmet Kataloğu', 'Ajans hizmetlerini ve işletme sistemlerini inceleyin, ihtiyacınıza uygun olanları seçin.'],
  '/hakkimizda': ['Hakkımızda', 'APEX’in beş kurucusuyla tanışın. İskenderun ve Antakya’dan projelerinizi nasıl yürüttüğümüzü keşfedin.'],
  '/bilgi-al': ['Bilgi Al', 'Seçtiğiniz hizmetleri ve sorularınızı WhatsApp üzerinden APEX ekibine iletin.'],
  '/gizlilik': ['KVKK ve Gizlilik', 'Hizmet seçimleriniz ve WhatsApp üzerinden paylaştığınız bilgiler.'],
};

export function Layout() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, '') || '/';
  const previousPath = useRef(path);
  const home = path === '/';

  useLayoutEffect(() => {
    const pillar = SOLUTION_PILLARS.find(item => '/cozumler/' + item.slug === path);
    const [title, description] = pillar ? [pillar.title, pillar.tagline]
      : pages[path === '/iletisim' ? '/bilgi-al' : path] ?? ['Sayfa bulunamadı', 'APEX ana sayfasına veya kataloğa dönün.'];
    document.title = home ? title : title + ' · Apex Dijital Ajans';
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (previousPath.current !== path) document.getElementById('main-content')?.focus({ preventScroll: true });
    }
    previousPath.current = path;
  }, [home, path]);

  return (
    <>
      <a href="#main-content" className="skip">Ana içeriğe geç</a>
      <Navbar home={home} key={path} />
      <main id="main-content" tabIndex={-1}>
        <Suspense fallback={<div className="loading" role="status">Yükleniyor…</div>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
