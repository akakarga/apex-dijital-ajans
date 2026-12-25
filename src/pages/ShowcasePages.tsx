import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight';
import { CheckIcon as Check } from '@phosphor-icons/react/Check';
import {
  AFFILIATE_ITEMS,
  AGENCY_PROJECTS,
  PORTFOLIO_CASES,
  SPONSOR_ITEMS,
} from '../data/ecosystem';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/brand';
import { ApexMark } from '../components/ApexLogo';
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
          <p>Yayın izni tamamlanan marka, web, yazılım, otomasyon ve saha kurulumlarının seçilmiş vaka arşivi.</p>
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

        <div className="eco-grid two-col">
          {visible.map(item => (
            <article key={item.id} className={'eco-card' + (item.placeholder ? ' is-staging' : '')}>
              <div className="eco-card-media">
                {item.image ? (
                  <img src={item.image} alt={item.title} loading="lazy" />
                ) : (
                  <div className="eco-placeholder">
                    <ApexMark className="eco-placeholder-mark" color="#D4A853" />
                    <span className="folio">VAKA GÖRSELİ ALANI HAZIR</span>
                  </div>
                )}
              </div>
              <div className="eco-card-body">
                <div className="eco-meta folio">
                  <span>{item.sector}</span>
                  <span>{item.year}</span>
                </div>
                <h2>{item.title}</h2>
                <p>{item.summary}</p>
                <ul className="detail-points">
                  {item.deliverables.map(d => (
                    <li key={d}><Check weight="bold" aria-hidden /><span>{d}</span></li>
                  ))}
                </ul>
                {item.href && (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-link">
                    Projeyi incele <ArrowUpRight aria-hidden />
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

export function ProjectsPage() {
  return (
    <>
      <section className="catalog-title ink">
        <div className="wrap">
          <h1 className="headline">Projelerimiz<span className="period">.</span></h1>
          <p>APEX bünyesinde geliştirdiğimiz özgün yazılım, yapay zekâ, 3D prototipleme ve mühendislik projeleri.</p>
        </div>
      </section>

      <section className="wrap space eco-section">
        <div className="eco-grid three-col">
          {AGENCY_PROJECTS.map(project => (
            <article key={project.id} className={'eco-card' + (project.placeholder ? ' is-staging' : '')}>
              <div className="eco-card-media">
                {project.image ? (
                  <img src={project.image} alt={project.title} loading="lazy" />
                ) : (
                  <div className="eco-placeholder">
                    <ApexMark className="eco-placeholder-mark" color="#D4A853" />
                    <span className="folio">PROJE GÖRSELİ ALANI HAZIR</span>
                  </div>
                )}
              </div>
              <div className="eco-card-body">
                <div className="eco-meta folio">
                  <span>{project.discipline}</span>
                  <span>{project.stage}</span>
                </div>
                <h2>{project.title}</h2>
                <p>{project.summary}</p>
                <ul className="eco-list">
                  {project.highlights.map(line => (
                    <li key={line}><Check weight="bold" aria-hidden /><span>{line}</span></li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Invitation />
    </>
  );
}

export function AffiliatesPage() {
  return (
    <>
      <section className="catalog-title ink">
        <div className="wrap">
          <h1 className="headline">İştiraklerimiz<span className="period">.</span></h1>
          <p>Apex Dijital Ajans çatısı altındaki bağlı girişimler, marka kolları ve stratejik ortak çalışma alanları.</p>
        </div>
      </section>

      <section className="wrap space eco-section">
        <div className="eco-grid three-col">
          {AFFILIATE_ITEMS.map(item => (
            <article key={item.id} className={'eco-logo-card' + (item.placeholder ? ' is-staging' : '')}>
              <div className="eco-logo-box">
                {item.logo ? (
                  <img src={item.logo} alt={item.name} />
                ) : (
                  <div className="eco-logo-slot">
                    <ApexMark className="eco-slot-mark" color="#D4A853" />
                    <span className="folio">LOGO ALANI HAZIR</span>
                  </div>
                )}
              </div>
              <span className="folio eco-kicker">{item.field}</span>
              <h2>{item.name}</h2>
              <p>{item.summary}</p>
              {item.href && (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-link">
                  Ziyaret et <ArrowUpRight aria-hidden />
                </a>
              )}
            </article>
          ))}
        </div>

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
          <p>Teknoloji projelerimize, saha etkinliklerimize ve üretim kültürümüze destek veren sponsor ve destekçilerimiz.</p>
        </div>
      </section>

      <section className="wrap space eco-section">
        <div className="eco-grid four-col">
          {SPONSOR_ITEMS.map(item => (
            <article key={item.id} className={'eco-logo-card' + (item.placeholder ? ' is-staging' : '')}>
              <div className="eco-logo-box">
                {item.logo ? (
                  <img src={item.logo} alt={item.name} />
                ) : (
                  <div className="eco-logo-slot">
                    <ApexMark className="eco-slot-mark" color="#D4A853" />
                    <span className="folio">SPONSOR LOGOSU HAZIR</span>
                  </div>
                )}
              </div>
              <span className="folio eco-kicker">{item.tier}</span>
              <h2>{item.name}</h2>
              <p>{item.summary}</p>
              {item.href && (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-link">
                  Web sitesi <ArrowUpRight aria-hidden />
                </a>
              )}
            </article>
          ))}
        </div>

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
