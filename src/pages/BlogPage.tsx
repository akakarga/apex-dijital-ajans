import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight';
import { MagnifyingGlassIcon as MagnifyingGlass } from '@phosphor-icons/react/MagnifyingGlass';
import { XIcon as X } from '@phosphor-icons/react/X';
import { BLOG_POSTS } from '../data/blog';
import { Invitation } from '../components/Footer';

const CATEGORIES = ['Tümü', ...Array.from(new Set(BLOG_POSTS.map(post => post.category)))];

function normalize(value: string) {
  return value.toLocaleLowerCase('tr').replaceAll('ı', 'i').normalize('NFD')
    .replace(/\p{M}/gu, '').replace(/[\s\p{Pd}]+/gu, ' ').trim();
}

const articles = BLOG_POSTS.map(post => ({
  post,
  terms: [
    post.title, post.excerpt, post.directAnswer, post.category, post.authorName, ...post.keywords,
    ...post.sections.flatMap(section => [
      section.heading, ...section.paragraphs, ...(section.bullets ?? []),
      ...(section.table?.headers ?? []), ...(section.table?.rows.flat() ?? []),
    ]),
    ...post.faqs.flatMap(faq => [faq.question, faq.answer]),
  ].map(normalize),
}));

function formatDate(iso: string) {
  const [year, month, day] = iso.split('-');
  const months = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  return `${Number(day)} ${months[Number(month) - 1]} ${year}`;
}

export function BlogPage() {
  const [category, setCategory] = useState('Tümü');
  const [query, setQuery] = useState('');
  const term = normalize(query);
  const filtered = articles
    .filter(({ post, terms }) => (category === 'Tümü' || post.category === category)
      && (!term || terms.some(field => field.includes(term))))
    .map(({ post }) => post);

  return (
    <>
      <section className="catalog-title ink">
        <div className="wrap">
          <h1 className="headline">Blog &amp; Rehberler<span className="period">.</span></h1>
          <p>Web, yapay zekâ, işletme sistemleri, sanayi mühendisliği, SEO ve GEO üzerine sahadan teknik notlar.</p>
        </div>
      </section>

      <section className="wrap space blog-index">
        <div className="blog-toolbar">
          <div className="switches" role="group" aria-label="Blog kategorileri">
            {CATEGORIES.map(item => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="search blog-search">
            <MagnifyingGlass aria-hidden />
            <input
              id="blog-search"
              name="blog-search"
              type="search"
              value={query}
              onChange={event => setQuery(event.target.value)}
              aria-label="Blog rehberlerinde ara"
              placeholder="Rehber veya konu ara"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Aramayı temizle">
                <X />
              </button>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <p>Bu aramayla eşleşen rehber bulunamadı.</p>
            <button type="button" className="text-link" onClick={() => { setCategory('Tümü'); setQuery(''); }}>
              Tüm rehberleri göster <ArrowUpRight aria-hidden />
            </button>
          </div>
        ) : (
          <div className="blog-grid">
            {filtered.map((post, idx) => (
              <article key={post.slug} className={'blog-card' + (idx === 0 && category === 'Tümü' && !term ? ' featured' : '')}>
                <Link to={'/blog/' + post.slug}>
                  <div className="crop">
                    <img src={post.image} alt={post.imageAlt} loading={idx === 0 ? 'eager' : 'lazy'} />
                  </div>
                  <div className="blog-card-body">
                    <div className="blog-meta folio">
                      <span>{post.category}</span>
                      <span>{formatDate(post.publishedAt)} · {post.readingMinutes} dk</span>
                    </div>
                    <h2>{post.title} <ArrowUpRight aria-hidden /></h2>
                    <p>{post.excerpt}</p>
                    <span className="blog-author">{post.authorName} · {post.authorRole}</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      <Invitation />
    </>
  );
}
