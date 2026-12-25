import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { PRERENDER_ROUTES, resolveRouteMeta } from './data/seo';
import { SITE_URL } from './data/brand';

export function render(url: string) {
  const base = import.meta.env.BASE_URL;
  const fullLocation = base === '/' ? url : `${base.replace(/\/+$/, '')}${url === '/' ? '/' : url}`;
  const html = renderToString(
    <StaticRouter basename={base} location={fullLocation}>
      <AppRoutes />
    </StaticRouter>
  );
  const meta = resolveRouteMeta(url);
  return { html, meta };
}

export { PRERENDER_ROUTES, SITE_URL };
