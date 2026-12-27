import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownIcon as ArrowDown } from '@phosphor-icons/react/ArrowDown';
import { ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight';
import { PauseIcon } from '@phosphor-icons/react/Pause';
import { PlayIcon } from '@phosphor-icons/react/Play';
import { SOLUTION_PILLARS } from '../data/pillars';
import { assetUrl } from '../data/brand';
import { MARQUEE_PARTNERS } from '../data/ecosystem';
import { Founders } from '../components/Founders';
import { Invitation } from '../components/Footer';
import { DualLogo } from '../components/DualLogo';

function HeroMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="hero-marquee" role="group" aria-label="İştiraklerimiz, portföyümüz ve sponsorlarımız">
      <div className="wrap hero-marquee-bar">
        <div className="marquee-viewport">
          <div className="marquee-rail" data-paused={paused}>
            {[0, 1].map(copy => (
              <div key={copy} className="marquee-track" aria-hidden={copy !== 0 || undefined}>
                {MARQUEE_PARTNERS.map(partner => {
                  const page =
                    partner.kind === 'Sponsor'
                      ? 'sponsorlar'
                      : partner.kind === 'Portföy'
                        ? 'portfoy'
                        : 'istirakler';
                  return (
                    <Link
                      key={partner.id}
                      className="marquee-item"
                      to={`/${page}#${partner.id}`}
                      tabIndex={copy === 0 ? 0 : -1}
                      onFocus={({ currentTarget }) => {
                        if (currentTarget.matches(':focus-visible')) {
                          currentTarget.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'instant' });
                        }
                      }}
                    >
                      <DualLogo marquee logo={partner} width={partner.width} alt={partner.name} />
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        <button
          className="marquee-toggle"
          type="button"
          aria-label={paused ? 'Logo akışını sürdür' : 'Logo akışını durdur'}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <PlayIcon aria-hidden /> : <PauseIcon aria-hidden />}
        </button>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero ink" aria-label="APEX vitrini">
      <div className="hero-images">
        <img
          src={assetUrl('/images/arch-obsidian.jpg')}
          alt="Akşam ışığının aydınlattığı siyah cephe ve keskin çatı hattı"
          fetchPriority="high"
        />
      </div>
      <div className="wrap hero-content">
        <div className="hero-type">
          <h1>Dijitalde fark <br />yaratanlar<span className="period">.</span></h1>
          <p>Markanızı tasarlıyor, yazılımınızı geliştiriyor, satış ve üretim süreçlerinizi birbirine bağlıyoruz.</p>
          <div className="actions">
            <a className="btn paper" href="#cozumler">Çözümleri İncele <ArrowDown aria-hidden weight="bold" /></a>
            <Link className="text-link" to="/bilgi-al">Bilgi Al <ArrowUpRight aria-hidden weight="bold" /></Link>
          </div>
        </div>
      </div>
      <HeroMarquee />
    </section>
  );
}

const previews = SOLUTION_PILLARS.map(item =>
  item.slug === 'sosyal-medya-reklam' ? item.gallery[0].src : item.image
);

function Solutions() {
  const [active, setActive] = useState(0);
  const selected = SOLUTION_PILLARS[active];
  return (
    <section className="solutions space wrap" id="cozumler">
      <div className="section-top">
        <h2 className="headline">Çözümler<span className="period">.</span></h2>
        <Link className="text-link" to="/katalog">Tüm kataloğu gör <ArrowUpRight aria-hidden /></Link>
      </div>
      <div className="showcase">
        <div className="showcase-list">
          {SOLUTION_PILLARS.map((item, index) => (
            <Link
              key={item.slug}
              className={index === active ? 'selected' : ''}
              to={'/cozumler/' + item.slug}
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <img src={previews[index]} alt="" loading="lazy" />
              <span className="folio" aria-hidden="true">0{index + 1}</span>
              <h3>{item.shortTitle}</h3><ArrowUpRight aria-hidden />
              <p>{item.cardNote}</p>
            </Link>
          ))}
        </div>
        <Link className="showcase-preview" to={'/cozumler/' + selected.slug} tabIndex={-1} aria-hidden="true">
          {SOLUTION_PILLARS.map((item, index) => (
            <img
              key={item.slug}
              alt=""
              src={previews[index]}
              loading="lazy"
              className={index === active ? 'visible' : ''}
            />
          ))}
          <span key={selected.slug}>{selected.cardNote}</span>
        </Link>
      </div>
    </section>
  );
}

const journey = [
  {
    image: 'web-mobile-hands',
    alt: 'Telefonda ürünleri inceleyen bir müşteri',
    title: 'Ürün keşfi',
    slug: 'web-ve-eticaret',
    body: 'Müşteri, mobil mağazanızda ürününüzü ayrıntılarıyla inceler.',
  },
  {
    image: 'svc-ai',
    alt: 'Telefonda mesajlaşma ekranı',
    title: 'İlk temas',
    slug: 'yapay-zeka-otomasyon',
    body: 'WhatsApp asistanı soruları yanıtlar, talebi satış ekibinize iletir.',
  },
  {
    image: 'svc-software',
    alt: 'Tablet ve telefonda işletme yönetimi panelleri',
    title: 'Sipariş takibi',
    slug: 'ozel-yazilim-mobil',
    body: 'Ekibiniz siparişi, stok durumunu ve teslimatı tek panelden izler.',
  },
];

function Journey() {
  return (
    <section className="journey ink space">
      <div className="wrap">
        <h2 className="headline">Bir siparişin<br />yolculuğu<span className="period">.</span></h2>
        <div className="story">
          {journey.map(scene => (
            <Link key={scene.slug} to={'/cozumler/' + scene.slug}>
              <div className="crop"><img alt={scene.alt} src={assetUrl('/images/' + scene.image + '.jpg')} loading="lazy" /></div>
              <h3>{scene.title} <ArrowUpRight aria-hidden /></h3>
              <p>{scene.body}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <Hero />
      <Solutions />
      <Journey />
      <Founders />
      <Invitation />
    </>
  );
}
