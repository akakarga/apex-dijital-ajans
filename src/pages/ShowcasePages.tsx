import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight';
import { CheckIcon as Check } from '@phosphor-icons/react/Check';
import {
  AFFILIATE_ITEMS,
  AGENCY_PROJECTS,
  PORTFOLIO_CASES,
  SPONSOR_ITEMS,
  type PartnerItem,
} from '../data/ecosystem';
import { DualLogo } from '../components/DualLogo';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl, assetUrl } from '../data/brand';
import { Invitation } from '../components/Footer';

const PORTFOLIO_CATS = ['Tümü', ...Array.from(new Set(PORTFOLIO_CASES.map(item => item.category)))];

export function PortfolioPage() {
  const [cat, setCat] = useState('Tümü');
  const visible = PORTFOLIO_CASES.filter(item => cat === 'Tümü' || item.category === cat);

  return (
    <>
      <section className="catalog-title ink">
        <div className="wrap">
          <h1 className="headline">Portföyümüz<span className="period">.</span></h1>
          <p>ZAK Yazılım, Sanaltur360, DMY360Ajans ve Robotik Kütüphanem iş birlikleri ile APEX üretimlerindeki sahada aktif çalışmalar.</p>
        </div>
      </section>

      <section className="wrap space eco-section">
        <div className="switches" role="group" aria-label="Portföy kategorileri">
          {PORTFOLIO_CATS.map(label => (
            <button key={label} type="button" aria-pressed={cat === label} onClick={() => setCat(label)}>
              {label}
            </button>
          ))}
        </div>
        <p role="status" className="sr">{visible.length} çalışma gösteriliyor.</p>

        <div className="eco-grid two-col">
          {visible.map(item => (
            <article key={item.id} id={item.id} className="eco-card portfolio-card" tabIndex={0}>
              <div className="eco-card-media">
                <img src={assetUrl(item.image)} alt={item.imageAlt} loading="lazy" />
              </div>
              <div className="eco-card-body">
                <div className="eco-meta folio">
                  <span className="eco-source">{item.source}</span>
                  <span>{item.sector}</span>
                </div>
                <h2>{item.title}</h2>
                <p>{item.summary}</p>
                <ul className="detail-points eco-points">
                  {item.deliverables.map(d => (
                    <li key={d}><Check weight="bold" aria-hidden /><span>{d}</span></li>
                  ))}
                </ul>
                <div className="eco-card-actions">
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-link">
                    <span>{item.hrefLabel}</span>
                    <ArrowUpRight aria-hidden />
                  </a>
                  {item.internalTo && item.internalLabel && (
                    <Link to={item.internalTo} className="text-link eco-secondary-link">
                      <span>{item.internalLabel}</span>
                      <ArrowUpRight aria-hidden />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Invitation />
    </>
  );
}

const PROJECT_CATS = ['Tümü', ...new Set(AGENCY_PROJECTS.map(project => project.category))];

export function ProjectsPage() {
  const [category, setCategory] = useState('Tümü');
  const visible = AGENCY_PROJECTS.filter(project => category === 'Tümü' || project.category === category);

  return (
    <>
      <section className="catalog-title ink">
        <div className="wrap">
          <h1 className="headline">Projelerimiz<span className="period">.</span></h1>
          <p>Ekibimizin web, mobil, yapay zekâ, veri bilimi ve donanım alanlarında geliştirdiği projeler.</p>
        </div>
      </section>

      <section className="wrap space eco-section">
        <div className="switches" role="group" aria-label="Proje kategorileri">
          {PROJECT_CATS.map(label => (
            <button key={label} type="button" aria-pressed={category === label} onClick={() => setCategory(label)}>
              {label}
            </button>
          ))}
        </div>
        <p role="status" className="sr">{visible.length} proje gösteriliyor.</p>
        <div className="eco-grid projects-grid">
          {visible.map(project => (
            <article key={project.id} className="eco-card project-card" tabIndex={project.publicRepoUrl ? undefined : 0}>
              <div className="eco-card-media">
                <DualLogo logo={project} />
              </div>
              <div className="eco-card-body">
                <span className="eco-meta folio">{project.category}</span>
                <h2>{project.title}</h2>
                <p>{project.summary}</p>
                {project.publicRepoUrl && (
                  <a href={project.publicRepoUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                    <span><span className="sr">{project.title} projesini </span>GitHub’da incele</span>
                    <ArrowUpRight aria-hidden />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <Invitation />
    </>
  );
}

function PartnerGrid({ items }: { items: PartnerItem[] }) {
  return (
    <div className="eco-grid partners-grid">
      {items.map(item => (
        <article key={item.id} id={item.id} className="eco-logo-card partner-profile" tabIndex={0}>
          <div className="eco-logo-box">
            <DualLogo logo={item} />
          </div>
          <div className="eco-partner-body">
            <span className="folio eco-kicker">{item.field}</span>
            <h2>{item.name}</h2>
            <p className="eco-about">{item.about}</p>
            <ul className="detail-points eco-points">
              {item.highlights.map(point => (
                <li key={point}><Check weight="bold" aria-hidden /><span>{point}</span></li>
              ))}
            </ul>
            <div className="eco-card-actions">
              <a href={item.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                <span><span className="sr">{item.name} </span>{item.websiteLabel ?? 'Web sitesini ziyaret et'}</span>
                <ArrowUpRight aria-hidden />
              </a>
              {item.portfolioHref && item.portfolioLabel && (
                <Link to={item.portfolioHref} className="text-link eco-secondary-link">
                  <span>{item.portfolioLabel}</span>
                  <ArrowUpRight aria-hidden />
                </Link>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function AffiliatesPage() {
  return (
    <>
      <section className="catalog-title ink">
        <div className="wrap">
          <h1 className="headline">İştiraklerimiz<span className="period">.</span></h1>
          <p>İşletme sistemleri, 360° sanal tur, medya/sadakat çözümleri, 3D baskı ve girişimcilik alanlarında birlikte ürettiğimiz iştirak ve çözüm ortaklarımız.</p>
        </div>
      </section>

      <section className="wrap space eco-section">
        <PartnerGrid items={AFFILIATE_ITEMS} />

        <div className="eco-note">
          <p>İştirak veya ortak girişim görüşmeleri için ekibimizle doğrudan iletişime geçebilirsiniz.</p>
          <Link to="/bilgi-al" className="text-link">Bilgi Al <ArrowUpRight aria-hidden /></Link>
        </div>
      </section>

      <Invitation />
    </>
  );
}

export function SponsorsPage() {
  const sponsorWa = buildWhatsAppUrl('Merhaba APEX, sponsorluk ve iş birliği kapsamı hakkında görüşmek istiyorum.');
  return (
    <>
      <section className="catalog-title ink">
        <div className="wrap">
          <h1 className="headline">Sponsorlarımız<span className="period">.</span></h1>
          <p>Akademik, girişimcilik, topluluk ve yerel teknoloji ekosistemimize destek veren üniversiteler, kurumlar, platformlar ve markalar.</p>
        </div>
      </section>

      <section className="wrap space eco-section">
        <PartnerGrid items={SPONSOR_ITEMS} />

        <div className="eco-note">
          <p>Etkinlik veya proje sponsorluğu için {WHATSAPP_DISPLAY} hattımızdan doğrudan ulaşabilirsiniz.</p>
          <a href={sponsorWa} target="_blank" rel="noopener noreferrer" className="text-link">
            Sponsorluk için yazın <ArrowUpRight aria-hidden />
          </a>
        </div>
      </section>

      <Invitation />
    </>
  );
}
