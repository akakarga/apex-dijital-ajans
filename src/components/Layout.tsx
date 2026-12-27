import { Suspense, useEffect, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { resolveRouteMeta } from '../data/seo';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function Layout() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, '') || '/';
  const previousPath = useRef(path);
  const home = path === '/';

  useIsomorphicLayoutEffect(() => {
    const meta = resolveRouteMeta(path);
    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('property', 'og:type', meta.ogType);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', meta.canonical);
    upsertMeta('property', 'og:image', meta.ogImage);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', meta.ogImage);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = meta.canonical;

    let ld = document.querySelector<HTMLScriptElement>('script[data-apex-ld="true"]');
    if (!ld) {
      ld = document.createElement('script');
      ld.type = 'application/ld+json';
      ld.setAttribute('data-apex-ld', 'true');
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify(meta.jsonLd);

    const target = document.getElementById(window.location.hash.slice(1));
    if (target && previousPath.current !== path) {
      target.scrollIntoView({ block: 'center', behavior: 'instant' });
      target.focus({ preventScroll: true });
    } else if (!window.location.hash) {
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
