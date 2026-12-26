import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Link, NavLink, useParams, useSearchParams } from 'react-router-dom';
import { CaretDownIcon as CaretDown } from '@phosphor-icons/react/CaretDown';
import { ArrowDownIcon as ArrowDown } from '@phosphor-icons/react/ArrowDown';
import { ArrowLeftIcon as ArrowLeft } from '@phosphor-icons/react/ArrowLeft';
import { ArrowRightIcon as ArrowRight } from '@phosphor-icons/react/ArrowRight';
import { ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight';
import { PlusIcon as Plus } from '@phosphor-icons/react/Plus';
import { SOLUTION_PILLARS, type SolutionPillar } from '../data/pillars';
import { NotFoundPage } from './NotFoundPage';
import { SelectionDock, ServiceList, serviceGroups } from '../components/Services';
import { BusinessSystems } from '../components/BusinessSystems';

// The pre-rendered HTML has no query string. Match its first group during
// hydration, then use the router's current selection, including on SPA visits.
const subscribe = () => () => {};
const browserSnapshot = () => true;
const staticSnapshot = () => false;

function Scope({ pillar }: { pillar: SolutionPillar }) {
  const groups = serviceGroups(pillar);
  const [params, setParams] = useSearchParams();
  const hydrated = useSyncExternalStore(subscribe, browserSnapshot, staticSnapshot);
  const activeKey = hydrated ? params.get('grup') : null;
  const group = groups.find(item => item.key === activeKey) ?? groups[0];

  function selectGroup(key: string) {
    const next = new URLSearchParams(params);
    next.set('grup', key);
    setParams(next, { replace: true });
  }
  return (
    <section className="scope space" id="hizmet-secimi">
      <div className="wrap">
        <div className="scope-intro">
          <h2>{pillar.isBusinessSystems ? 'Yazılım ve donanım' : 'Hizmet seçimi'}<span className="period">.</span></h2>
          <p>İlgilendiğiniz kalemleri seçin. Seçimleriniz WhatsApp mesajınıza eklenecek.</p>
          <Link to="/bilgi-al" className="text-link">Bilgi Al <ArrowUpRight aria-hidden /></Link>
        </div>
        <div>
          {groups.length > 1 && (
            <div className="switches" role="group" aria-label="Hizmet grubu">
              {groups.map(item => (
                <button key={item.key} type="button" aria-pressed={group === item} onClick={() => selectGroup(item.key)}>{item.name}</button>
              ))}
            </div>
          )}
          <ServiceList items={group.items} />
        </div>
      </div>
    </section>
  );
}

function SolutionNav({ pillar }: { pillar: SolutionPillar }) {
  const [expanded, setExpanded] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!expanded) return;
    function outside(event: Event) {
      if (!navRef.current?.contains(event.target as Node)) setExpanded(false);
    }
    const screen = window.matchMedia('(max-width: 1080px)');
    const onResize = () => { if (!screen.matches) setExpanded(false); };
    screen.addEventListener('change', onResize);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      screen.removeEventListener('change', onResize);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [expanded]);

  return (
    <nav ref={navRef} className="wrap tabs" aria-label="Çözüm alanları" onKeyDown={event => {
      if (event.key === 'Escape' && expanded) {
        setExpanded(false);
        trigger.current?.focus();
      }
    }}>
      <button type="button" ref={trigger} aria-expanded={expanded} aria-controls="solution-links"
        onClick={() => setExpanded(!expanded)}>
        {pillar.shortTitle}<CaretDown aria-hidden />
      </button>
      <div id="solution-links">
        {SOLUTION_PILLARS.map(item => (
          <NavLink key={item.slug} to={'/cozumler/' + item.slug} onClick={() => setExpanded(false)}>
            {item.shortTitle}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export function SolutionDetailPage() {
  const { slug } = useParams();
  const index = SOLUTION_PILLARS.findIndex(p => p.slug === slug);
  const pillar = SOLUTION_PILLARS[index];
  const count = SOLUTION_PILLARS.length;
  const prev = SOLUTION_PILLARS[(index - 1 + count) % count];
  const next = SOLUTION_PILLARS[(index + 1) % count];

  if (!pillar) return <NotFoundPage />;
  return (
    <div key={pillar.slug}>
      <section className="detail-opener ink">
        <SolutionNav pillar={pillar} />
        <div className="wrap detail-grid">
          <div>
            <h1>{pillar.title}<span className="period">.</span></h1>
            <p>{pillar.tagline}</p>
            <div className="actions">
              <a className="btn paper" href="#kapsam">Kapsamı incele <ArrowDown aria-hidden /></a>
              <Link className="text-link" to="/bilgi-al">Bilgi Al <ArrowUpRight aria-hidden /></Link>
            </div>
          </div>
          <img src={pillar.image} alt={pillar.imageAlt} fetchPriority="high" />
        </div>
      </section>
      <section className="wrap space overview" id="kapsam">
        <div className="section-top">
          <h2 className="headline">Neyi çözüyoruz?</h2>
          <a className="text-link" href="#hizmet-secimi">Hizmetleri seç <ArrowDown aria-hidden /></a>
        </div>
        <div className="gallery">
          {pillar.gallery.map(frame => (
            <figure key={frame.src}>
              <div className="crop">
                <img
                  src={frame.src}
                  alt={frame.alt}
                  loading="lazy"
                  style={frame.position ? { objectPosition: frame.position } : undefined}
                />
              </div>
              <figcaption>{frame.caption}</figcaption>
            </figure>
          ))}
        </div>
        <div className="questions">
          {pillar.problemsSolved.map((entry, i) => (
            <details key={entry.problem} open={i === 0}>
              <summary>{entry.problem}<Plus aria-hidden /></summary>
              <p>{entry.solution}</p>
            </details>
          ))}
        </div>
      </section>
      {pillar.isBusinessSystems && <BusinessSystems />}
      <Scope pillar={pillar} />
      <nav className="wrap siblings" aria-label="Diğer çözümler">
        <Link to={'/cozumler/' + prev.slug}><ArrowLeft aria-hidden /> {prev.shortTitle}</Link>
        <Link to="/katalog">Katalog</Link>
        <Link to={'/cozumler/' + next.slug}>{next.shortTitle} <ArrowRight aria-hidden /></Link>
      </nav>
      <SelectionDock />
    </div>
  );
}
