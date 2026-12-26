import { Link, useParams } from 'react-router-dom';
import { ArrowLeftIcon as ArrowLeft } from '@phosphor-icons/react/ArrowLeft';
import { ArrowRightIcon as ArrowRight } from '@phosphor-icons/react/ArrowRight';
import { ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight';
import { CheckIcon as Check } from '@phosphor-icons/react/Check';
import { PlusIcon as Plus } from '@phosphor-icons/react/Plus';
import { BLOG_POSTS, getBlogPostBySlug } from '../data/blog';
import { NotFoundPage } from './NotFoundPage';
import { Invitation } from '../components/Footer';

function formatDate(iso: string) {
  const [year, month, day] = iso.split('-');
  const months = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  return `${Number(day)} ${months[Number(month) - 1]} ${year}`;
}

export function BlogPostPage() {
  const { slug } = useParams();
  const post = getBlogPostBySlug(slug);
  if (!post) return <NotFoundPage />;

  const index = BLOG_POSTS.findIndex(item => item.slug === post.slug);
  const prev = BLOG_POSTS[(index - 1 + BLOG_POSTS.length) % BLOG_POSTS.length];
  const next = BLOG_POSTS[(index + 1) % BLOG_POSTS.length];

  return (
    <>
      <article className="blog-post">
        <header className="blog-post-opener ink">
          <div className="wrap blog-post-head">
            <Link to="/blog" className="blog-back">
              <ArrowLeft aria-hidden /> Tüm rehberler
            </Link>
            <div className="blog-meta folio">
              <span>{post.category}</span>
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              <span>{post.readingMinutes} dk okuma</span>
            </div>
            <h1>{post.title}</h1>
            <p className="blog-post-lead">{post.excerpt}</p>
            <div className="blog-post-author">
              <strong>{post.authorName}</strong>
              <span>{post.authorRole}</span>
            </div>
          </div>
          <div className="wrap blog-post-hero">
            <img src={post.image} alt={post.imageAlt} fetchPriority="high" />
          </div>
        </header>

        <div className="wrap space blog-article-shell">
          <aside className="blog-toc" aria-label="İçindekiler ve ilgili çözüm">
            <span className="folio">BÖLÜMLER</span>
            <ol>
              {post.sections.map((sec, i) => (
                <li key={sec.heading}>
                  <a href={`#bolum-${i + 1}`}>
                    <span className="folio">0{i + 1}</span>
                    <span>{sec.heading}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href="#sss">
                  <span className="folio">0{post.sections.length + 1}</span>
                  <span>Sık sorulan sorular</span>
                </a>
              </li>
            </ol>
            <div className="blog-side-cta">
              <p>Bu konuda işletmenize özel teknik planlama ister misiniz?</p>
              <Link to={'/cozumler/' + post.relatedPillarSlug} className="text-link">
                {post.relatedPillarLabel} <ArrowUpRight aria-hidden />
              </Link>
            </div>
          </aside>

          <div className="blog-article-body">
            <section className="aeo-summary" aria-label="Özet yanıt">
              <span className="detail-label">Kısa Özet</span>
              <p>{post.directAnswer}</p>
            </section>

            {post.sections.map((section, i) => (
              <section key={section.heading} id={`bolum-${i + 1}`} className="blog-section">
                <h2>{section.heading}</h2>
                {section.paragraphs.map(p => <p key={p}>{p}</p>)}
                {section.bullets && (
                  <ul className="blog-bullets">
                    {section.bullets.map(item => (
                      <li key={item}>
                        <Check weight="bold" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.table && (
                  <div className="blog-table-wrap">
                    <table className="blog-table" aria-label={section.heading}>
                      <thead>
                        <tr>
                          {section.table.headers.map(h => <th key={h} scope="col">{h}</th>)}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map(row => (
                          <tr key={row[0]}>
                            {row.map((cell, ci) =>
                              ci === 0 ? <th key={ci} scope="row">{cell}</th> : (
                                <td key={ci}>
                                  <span className="cell-label" aria-hidden="true">{section.table?.headers[ci]}</span>
                                  {cell}
                                </td>
                              )
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            <section id="sss" className="blog-faq">
              <h2>Sık sorulan sorular<span className="period">.</span></h2>
              <div className="questions">
                {post.faqs.map((faq, i) => (
                  <details key={faq.question} open={i === 0}>
                    <summary>{faq.question}<Plus aria-hidden /></summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <div className="blog-tags" aria-label="Etiketler">
              {post.keywords.map(tag => <span key={tag} className="blog-tag">{tag}</span>)}
            </div>
          </div>
        </div>
      </article>

      <nav className="wrap siblings" aria-label="Diğer rehberler">
        <Link to={'/blog/' + prev.slug}><ArrowLeft aria-hidden /> Önceki rehber</Link>
        <Link to="/blog">Tüm blog</Link>
        <Link to={'/blog/' + next.slug}>Sonraki rehber <ArrowRight aria-hidden /></Link>
      </nav>

      <Invitation />
    </>
  );
}
