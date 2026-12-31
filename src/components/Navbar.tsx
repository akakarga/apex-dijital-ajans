import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight';
import { CaretDownIcon as CaretDown } from '@phosphor-icons/react/CaretDown';
import { ListIcon as List } from '@phosphor-icons/react/List';
import { XIcon as X } from '@phosphor-icons/react/X';
import { useSelection } from '../context/SelectionContext';
import { SOLUTION_PILLARS } from '../data/pillars';
import { assetUrl } from '../data/brand';
import { ApexLockup } from './ApexLogo';

type MenuKind = keyof typeof PREVIEW_LINKS | 'mobile' | null;
type MenuLink = { to: string; label: string; note: string; image: string };

const WORK_LINKS = [
  {
    to: '/portfoy',
    label: 'Portföyümüz',
    note: 'ZAK Yazılım, Sanaltur360, DMY360Ajans, Robotik Kütüphanem ve APEX saha çalışmaları.',
    image: assetUrl('/images/brand-physical-signage.jpg'),
  },
  {
    to: '/projeler',
    label: 'Projelerimiz',
    note: 'Ekibimizin yazılım, yapay zekâ, veri bilimi, donanım ve oyun projeleri.',
    image: assetUrl('/images/software-architecture.jpg'),
  },
];

const CORPORATE_LINKS = [
  {
    to: '/hakkimizda',
    label: 'Hakkımızda',
    note: 'Beş disiplin, tek ekip: kurucu çekirdeğimiz, çalışma ilkelerimiz ve 5 adımlı sürecimiz.',
    image: assetUrl('/images/founders-studio-desk.jpg'),
  },
  {
    to: '/istirakler',
    label: 'İştiraklerimiz',
    note: 'İşletme sistemleri, 360° sanal tur, medya/sadakat, 3D baskı ve girişimcilik iştiraklerimiz.',
    image: assetUrl('/images/pr-event-stage.jpg'),
  },
  {
    to: '/sponsorlar',
    label: 'Sponsorlarımız',
    note: 'Akademik, girişimcilik, topluluk ve yerel teknoloji ekosistemimize destek veren kurum ve markalar.',
    image: assetUrl('/images/blog-editorial-desk.jpg'),
  },
];

const PREVIEW_LINKS = {
  solutions: SOLUTION_PILLARS.map(item => ({
    to: '/cozumler/' + item.slug,
    label: item.shortTitle,
    note: item.cardNote,
    image: item.image,
  })),
  work: WORK_LINKS,
  corporate: CORPORATE_LINKS,
};

function PreviewMenu({ items, pathname }: { items: MenuLink[]; pathname: string }) {
  const [preview, setPreview] = useState(() => items.find(item => item.to === pathname) ?? items[0]);

  return (
    <div className="flyout">
      <div className="wrap menu-grid">
        <div className="menu-links">
          {items.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              data-preview={item === preview}
              onFocus={() => setPreview(item)}
              onPointerEnter={() => setPreview(item)}
            >
              {item.label}<ArrowUpRight aria-hidden />
            </NavLink>
          ))}
        </div>
        <figure>
          <img key={preview.image} src={preview.image} alt="" />
          <figcaption>
            {items.map(item => (
              <span key={item.to} aria-hidden={item !== preview}>{item.note}</span>
            ))}
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

export function Navbar({ home }: { home: boolean }) {
  const [menu, setMenu] = useState<MenuKind>(null);
  const header = useRef<HTMLElement>(null);
  const solutionsBtn = useRef<HTMLButtonElement>(null);
  const workBtn = useRef<HTMLButtonElement>(null);
  const corpBtn = useRef<HTMLButtonElement>(null);
  const mobileBtn = useRef<HTMLButtonElement>(null);
  const { totalCount } = useSelection();
  const pathname = useLocation().pathname.replace(/\/+$/, '') || '/';

  const inSolutions = pathname.startsWith('/cozumler/') && pathname !== '/cozumler/isletme-sistemleri';
  const inWork = pathname === '/portfoy' || pathname === '/projeler';
  const inCorporate = pathname === '/hakkimizda' || pathname === '/istirakler' || pathname === '/sponsorlar';

  useEffect(() => {
    if (!menu) return;
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setMenu(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        const refMap = {
          solutions: solutionsBtn,
          work: workBtn,
          corporate: corpBtn,
          mobile: mobileBtn,
        };
        if (menu) refMap[menu].current?.focus();
        setMenu(null);
      }
    }
    const screen = window.matchMedia('(max-width: 1080px)');
    const reset = () => setMenu(null);
    screen.addEventListener('change', reset);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    return () => {
      screen.removeEventListener('change', reset);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [menu]);

  return (
    <header
      className={'masthead' + (home ? ' overlay' : '') + (menu ? ' expanded' : '')}
      ref={header}
      onClick={event => {
        if ((event.target as Element).closest('a')) setMenu(null);
      }}
    >
      <div className="wrap nav-bar">
        <Link to="/" aria-label="Apex Dijital Ajans ana sayfa"><ApexLockup /></Link>
        <nav className="wide-nav" aria-label="Ana menü">
          <button
            ref={solutionsBtn}
            type="button"
            className={inSolutions || menu === 'solutions' ? 'active' : undefined}
            aria-expanded={menu === 'solutions'}
            onClick={() => setMenu(menu === 'solutions' ? null : 'solutions')}
          >
            Çözümler <CaretDown aria-hidden />
          </button>
          <NavLink to="/cozumler/isletme-sistemleri">İşletme Sistemleri</NavLink>
          <NavLink to="/katalog">Katalog</NavLink>
          <button
            ref={workBtn}
            type="button"
            className={inWork || menu === 'work' ? 'active' : undefined}
            aria-expanded={menu === 'work'}
            onClick={() => setMenu(menu === 'work' ? null : 'work')}
          >
            Çalışmalar <CaretDown aria-hidden />
          </button>
          <NavLink to="/blog">Blog</NavLink>
          <button
            ref={corpBtn}
            type="button"
            className={inCorporate || menu === 'corporate' ? 'active' : undefined}
            aria-expanded={menu === 'corporate'}
            onClick={() => setMenu(menu === 'corporate' ? null : 'corporate')}
          >
            Kurumsal <CaretDown aria-hidden />
          </button>
        </nav>

        {menu && menu !== 'mobile' && (
          <PreviewMenu key={menu} items={PREVIEW_LINKS[menu]} pathname={pathname} />
        )}

        <div className="nav-actions">
          <Link className="btn primary" to="/bilgi-al">
            Bilgi Al {totalCount ? <span className="count">{totalCount}</span> : <ArrowUpRight aria-hidden weight="bold" />}
          </Link>
          <button
            type="button"
            className="mobile-trigger"
            ref={mobileBtn}
            aria-expanded={menu === 'mobile'}
            aria-label={menu ? 'Menüyü kapat' : 'Menüyü aç'}
            onClick={() => setMenu(menu === 'mobile' ? null : 'mobile')}
          >
            {menu ? <X /> : <List />}
          </button>
        </div>

        {menu === 'mobile' && (
          <nav aria-label="Mobil menü" className="flyout mobile-nav">
            <div className="wrap">
              <NavLink to="/katalog">Katalog</NavLink>
              <NavLink to="/blog">Blog</NavLink>
              <h2>Çalışmalar</h2>
              <div className="menu-links">
                <NavLink to="/portfoy">Portföyümüz<ArrowUpRight aria-hidden /></NavLink>
                <NavLink to="/projeler">Projelerimiz<ArrowUpRight aria-hidden /></NavLink>
              </div>
              <h2>Kurumsal</h2>
              <div className="menu-links">
                <NavLink to="/hakkimizda">Hakkımızda<ArrowUpRight aria-hidden /></NavLink>
                <NavLink to="/istirakler">İştiraklerimiz<ArrowUpRight aria-hidden /></NavLink>
                <NavLink to="/sponsorlar">Sponsorlarımız<ArrowUpRight aria-hidden /></NavLink>
              </div>
              <h2>Çözümler</h2>
              <div className="menu-links">
                {PREVIEW_LINKS.solutions.map(item => (
                  <NavLink key={item.to} to={item.to}>{item.label}<ArrowUpRight aria-hidden /></NavLink>
                ))}
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
