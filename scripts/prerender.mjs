import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, '.ssr-dist');
const templatePath = path.join(distDir, 'index.html');

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeTitle(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function injectHead(template, meta, appHtml) {
  let out = template;
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeTitle(meta.title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`
  );
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
    `<link rel="canonical" href="${escapeAttr(meta.canonical)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:type" content="${escapeAttr(meta.ogType)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:url" content="${escapeAttr(meta.canonical)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:image" content="${escapeAttr(meta.ogImage)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:image" content="${escapeAttr(meta.ogImage)}" />`
  );
  const safeJsonLd = JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c');
  out = out.replace(
    /<script\s+type="application\/ld\+json"\s+data-apex-ld="true">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" data-apex-ld="true">${safeJsonLd}</script>`
  );
  out = out.replace(
    '<div id="root"></div>',
    `<div id="root" data-prerender-path="${escapeAttr(meta.path)}">${appHtml}</div>`
  );
  return out;
}

async function main() {
  const entryFile = path.join(ssrDir, 'entry-server.js');
  const { render, PRERENDER_ROUTES, SITE_URL } = await import(pathToFileURL(entryFile).href);
  const template = fs.readFileSync(templatePath, 'utf8');

  for (const route of PRERENDER_ROUTES) {
    const { html, meta } = render(route);
    const rendered = injectHead(template, meta, html);
    const targetFile =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.replace(/^\/+/, ''), 'index.html');
    fs.mkdirSync(path.dirname(targetFile), { recursive: true });
    fs.writeFileSync(targetFile, rendered, 'utf8');
  }

  // Redirect routes for static hosting HTTP 200 parity
  for (const alias of ['paketler', 'hizmetler', 'sistemler']) {
    const aliasDir = path.join(distDir, alias);
    fs.mkdirSync(aliasDir, { recursive: true });
    fs.writeFileSync(path.join(aliasDir, 'index.html'), template, 'utf8');
  }

  // Branded SPA 404 fallback + disable Jekyll
  const notFound = render('/404');
  fs.writeFileSync(path.join(distDir, '404.html'), injectHead(template, notFound.meta, notFound.html), 'utf8');
  fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf8');

  // Generate clean absolute-URL sitemap.xml
  const sitemapRoutes = PRERENDER_ROUTES.filter(r => r !== '/iletisim');
  const sitemapBody = sitemapRoutes
    .map(route => {
      const loc = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`;
      const priority =
        route === '/'
          ? '1.0'
          : route.startsWith('/blog/') || route.startsWith('/cozumler/')
            ? '0.9'
            : route === '/gizlilik'
              ? '0.3'
              : '0.8';
      return `  <url><loc>${loc}</loc><priority>${priority}</priority></url>`;
    })
    .join('\n');
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapBody}\n</urlset>\n`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`PRERENDER_OK: ${PRERENDER_ROUTES.length} routes + 404.html + sitemap.xml`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
