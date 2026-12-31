import { FOUNDERS, SITE_URL, WHATSAPP_E164 } from './brand';
import { SOLUTION_PILLARS } from './pillars';
import { BLOG_POSTS, getBlogPostBySlug } from './blog';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  canonical: string;
  ogType: 'website' | 'article';
  ogImage: string;
  jsonLd: Record<string, unknown>;
}

const DEFAULT_OG_IMAGE = `${SITE_URL}/og-cover.jpg`;

function orgNode() {
  return {
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#organization`,
    name: 'Apex Dijital Ajans',
    alternateName: 'APEX',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/brand/apex-mark-gold.svg`,
    image: DEFAULT_OG_IMAGE,
    slogan: 'Dijitalde fark yaratanlar.',
    description:
      'Hatay (İskenderun, Antakya) merkezli, İstanbul ve tüm Türkiye geneline hizmet veren 360° tam hizmet dijital ajans ve işletme teknolojileri ekibi.',
    telephone: `+${WHATSAPP_E164}`,
    areaServed: { '@type': 'Country', name: 'TR' },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'İskenderun',
      addressRegion: 'Hatay',
      addressCountry: 'TR',
    },
    knowsAbout: [
      '360° Dijital Ajans Hizmetleri',
      'Kurumsal Web Sitesi ve E-Ticaret',
      'Yapay Zekâ ve İş Süreci Otomasyonu',
      'Özel Yazılım ve Mobil Uygulama',
      'Sosyal Medya, Video Prodüksiyon ve Performans Reklam',
      'Marka Kimliği, 3D Modelleme ve Fiziki Sadakat Kartı',
      '3D Baskı, Elektrik-Elektronik ve Sanayi B2B Çözümleri',
      'İşletme Sistemleri, Kiosk Yazılımı, Dijital Sadakat Kartı ve POS Donanımı',
    ],
    founder: FOUNDERS.map(f => ({
      '@type': 'Person',
      name: f.name,
      jobTitle: `${f.discipline} · Kurucu Ortak`,
    })),
  };
}

function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: 'Apex Dijital Ajans',
    inLanguage: 'tr-TR',
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

const STATIC_PAGES: Record<string, [string, string]> = {
  '/': [
    'Apex Dijital Ajans · Dijitalde fark yaratanlar.',
    'Hatay’dan İstanbul ve tüm Türkiye’ye 360° tam hizmet dijital ajans: marka tasarımı, web, özel yazılım, yapay zekâ, reklam, 3D baskı, elektrik-elektronik ve işletme sistemleri.',
  ],
  '/katalog': [
    'Hizmet Kataloğu · Apex Dijital Ajans',
    '71 ajans hizmeti ve 20 işletme yazılım/donanım kalemini inceleyin, seçtiklerinizi tek mesajda ekibimize iletin.',
  ],
  '/portfoy': [
    'Portföyümüz · Apex Dijital Ajans',
    'ZAK Yazılım, Sanaltur360, DMY360Ajans ve Robotik Kütüphanem ortak saha çalışmaları ile Apex Dijital Ajans’ın EVA Bayan Kuaförü üretimi.',
  ],
  '/projeler': [
    'Projelerimiz · Apex Dijital Ajans',
    'APEX ekibinin web, mobil, otomasyon, yapay zekâ, veri bilimi, donanım ve oyun projelerini A’dan Z’ye ve kategoriye göre inceleyin.',
  ],
  '/istirakler': [
    'İştiraklerimiz · Apex Dijital Ajans',
    'ZAK Yazılım, Sanaltur360, DMY360Ajans, Robotik Kütüphanem ve Aspire Türkiye Alumni Hub: APEX’in çözüm ve girişimcilik iştirakleri.',
  ],
  '/sponsorlar': [
    'Sponsorlarımız · Apex Dijital Ajans',
    'İskenderun Teknik Üniversitesi, Hatay MKÜ, Aspire Leaders, Bizden Söyle ve Base Coffee Roastery: APEX projelerine destek veren kurum ve markalar.',
  ],
  '/blog': [
    'Blog ve Rehberler · Apex Dijital Ajans',
    'Web, e-ticaret, yapay zekâ otomasyonu, POS/kiosk entegrasyonu, sanayi B2B, SEO, GEO ve AEO üzerine teknik rehberler.',
  ],
  '/hakkimizda': [
    'Hakkımızda · Apex Dijital Ajans',
    'İskenderun ve Antakya merkezli 360° tam hizmet dijital ajans APEX’in beş kurucusu, çalışma ilkeleri ve 5 adımlı teslimat süreci.',
  ],
  '/bilgi-al': [
    'Bilgi Al · Apex Dijital Ajans',
    'Seçtiğiniz hizmetleri ve proje notunuzu doğrudan WhatsApp (0506 092 84 82) üzerinden APEX ekibine iletin.',
  ],
  '/gizlilik': [
    'KVKK ve Gizlilik · Apex Dijital Ajans',
    'Çerezsiz kullanım ilkeleri, hizmet seçimleriniz ve WhatsApp iletişiminde veri gizliliği.',
  ],
};

export function resolveRouteMeta(rawPath: string): RouteMeta {
  const path = rawPath.replace(/\/+$/, '') || '/';
  const canonicalPath = path === '/iletisim' ? '/bilgi-al' : path;
  const canonical = canonicalPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${canonicalPath}`;

  if (path.startsWith('/blog/')) {
    const slug = path.slice('/blog/'.length);
    const post = getBlogPostBySlug(slug);
    if (post) {
      const ogImage = post.image.startsWith('http')
        ? post.image
        : `${SITE_URL}/${post.image.replace(/^\/+/, '').replace(/^apex-dijital-ajans\//, '')}`;
      return {
        path,
        title: `${post.title} · Apex Dijital Ajans`,
        description: post.excerpt,
        canonical,
        ogType: 'article',
        ogImage,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            orgNode(),
            websiteNode(),
            {
              '@type': 'BlogPosting',
              '@id': `${canonical}#article`,
              mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
              headline: post.title,
              description: post.excerpt,
              abstract: post.directAnswer,
              image: ogImage,
              datePublished: `${post.publishedAt}T09:00:00+03:00`,
              dateModified: `${post.publishedAt}T09:00:00+03:00`,
              inLanguage: 'tr-TR',
              keywords: post.keywords.join(', '),
              author: {
                '@type': 'Person',
                name: post.authorName,
                jobTitle: post.authorRole,
              },
              publisher: { '@id': `${SITE_URL}/#organization` },
            },
            {
              '@type': 'FAQPage',
              '@id': `${canonical}#faq`,
              mainEntity: post.faqs.map(faq => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: { '@type': 'Answer', text: faq.answer },
              })),
            },
          ],
        },
      };
    }
  }

  const pillar = SOLUTION_PILLARS.find(item => '/cozumler/' + item.slug === path);
  if (pillar) {
    return {
      path,
      title: `${pillar.title} · Apex Dijital Ajans`,
      description: pillar.tagline,
      canonical,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode(),
          websiteNode(),
          {
            '@type': 'Service',
            name: pillar.title,
            description: pillar.tagline,
            provider: { '@id': `${SITE_URL}/#organization` },
            areaServed: 'TR',
            url: canonical,
          },
          {
            '@type': 'FAQPage',
            mainEntity: pillar.problemsSolved.map(entry => ({
              '@type': 'Question',
              name: entry.problem,
              acceptedAnswer: { '@type': 'Answer', text: entry.solution },
            })),
          },
        ],
      },
    };
  }

  if (path === '/blog') {
    const [title, description] = STATIC_PAGES['/blog'];
    return {
      path,
      title,
      description,
      canonical,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode(),
          websiteNode(),
          {
            '@type': 'Blog',
            '@id': `${canonical}#blog`,
            name: 'Apex Dijital Ajans Blog',
            description,
            inLanguage: 'tr-TR',
            publisher: { '@id': `${SITE_URL}/#organization` },
            blogPost: BLOG_POSTS.map(post => ({
              '@type': 'BlogPosting',
              headline: post.title,
              url: `${SITE_URL}/blog/${post.slug}`,
              datePublished: `${post.publishedAt}T09:00:00+03:00`,
              author: { '@type': 'Person', name: post.authorName },
            })),
          },
        ],
      },
    };
  }

  const entry = STATIC_PAGES[canonicalPath];
  if (entry) {
    const [title, description] = entry;
    return {
      path,
      title,
      description,
      canonical,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode(),
          websiteNode(),
          {
            '@type': 'WebPage',
            '@id': canonical,
            url: canonical,
            name: title,
            description,
            inLanguage: 'tr-TR',
            isPartOf: { '@id': `${SITE_URL}/#website` },
          },
        ],
      },
    };
  }

  return {
    path,
    title: 'Sayfa bulunamadı · Apex Dijital Ajans',
    description: 'APEX ana sayfasına veya hizmet kataloğuna dönün.',
    canonical,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [orgNode(), websiteNode()],
    },
  };
}

export const PRERENDER_ROUTES: string[] = [
  '/',
  '/katalog',
  '/portfoy',
  '/projeler',
  '/istirakler',
  '/sponsorlar',
  '/blog',
  '/hakkimizda',
  '/bilgi-al',
  '/iletisim',
  '/gizlilik',
  ...SOLUTION_PILLARS.map(p => `/cozumler/${p.slug}`),
  ...BLOG_POSTS.map(post => `/blog/${post.slug}`),
];
