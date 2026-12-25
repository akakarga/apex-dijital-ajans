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

type MenuKind = 'solutions' | 'work' | 'corporate' | 'mobile' | null;

const WORK_LINKS = [
  {
    to: '/portfoy',
    label: 'Portföyümüz',
    note: 'Yayın izni alınmış marka, web, yazılım ve saha vaka çalışmaları.',
    image: assetUrl('/images/brand-physical-signage.jpg'),
  },
  {
    to: '/projeler',
    label: 'Projelerimiz',
    note: 'APEX bünyesinde geliştirilen yazılım, 3D prototip, donanım ve ürün projeleri.',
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
    note: 'APEX çatısı altındaki bağlı girişimler ve ortak proje alanları.',
    image: assetUrl('/images/pr-event-stage.jpg'),
  },
  {
    to: '/sponsorlar',
    label: 'Sponsorlarımız',
    note: 'Etkinlik, topluluk ve teknoloji projelerimize destek veren iş ortakları.',
    image: assetUrl('/images/blog-editorial-desk.jpg'),
  },
];

export function Navbar({ home }: { home: boolean }) {
  const [menu, setMenu] = useState<MenuKind>(null);
  const [solutionPreview, setSolutionPreview] = useState(SOLUTION_PILLARS[0]);
  const [workPreview, setWorkPreview] = useState(WORK_LINKS[0]);
  const [corpPreview, setCorpPreview] = useState(CORPORATE_LINKS[0]);
  const header = useRef<HTMLElement>(null);
  const solutionsBtn = useRef<HTMLButtonElement>(null);
  const workBtn = useRef<HTMLButtonElement>(null);
  const corpBtn = useRef<HTMLButtonElement>(null);
  const mobileBtn = useRef<HTMLButtonElement>(null);
  const { totalCount } = useSelection();
  const { pathname } = useLocation();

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

  const solutionLinks = SOLUTION_PILLARS.map(item => (
    <NavLink
      key={item.slug}
      to={'/cozumler/' + item.slug}
      onFocus={() => setSolutionPreview(item)}
      onPointerEnter={() => setSolutionPreview(item)}
    >
      {item.shortTitle}<ArrowUpRight aria-hidden />
    </NavLink>
  ));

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

        {menu === 'solutions' && (
          <div className="flyout">
            <div className="wrap menu-grid">
              <div className="menu-links">{solutionLinks}</div>
              <figure>
                <img key={solutionPreview.image} src={solutionPreview.image} alt="" />
                <figcaption>{solutionPreview.cardNote}</figcaption>
              </figure>
            </div>
          </div>
        )}

        {menu === 'work' && (
          <div className="flyout">
            <div className="wrap menu-grid">
              <div className="menu-links">
                {WORK_LINKS.map(item => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onFocus={() => setWorkPreview(item)}
                    onPointerEnter={() => setWorkPreview(item)}
                  >
                    {item.label}<ArrowUpRight aria-hidden />
                  </NavLink>
                ))}
              </div>
              <figure>
                <img key={workPreview.image} src={workPreview.image} alt="" />
                <figcaption>{workPreview.note}</figcaption>
              </figure>
            </div>
          </div>
        )}

        {menu === 'corporate' && (
          <div className="flyout">
            <div className="wrap menu-grid">
              <div className="menu-links">
                {CORPORATE_LINKS.map(item => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onFocus={() => setCorpPreview(item)}
                    onPointerEnter={() => setCorpPreview(item)}
                  >
                    {item.label}<ArrowUpRight aria-hidden />
                  </NavLink>
                ))}
              </div>
              <figure>
                <img key={corpPreview.image} src={corpPreview.image} alt="" />
                <figcaption>{corpPreview.note}</figcaption>
              </figure>
            </div>
          </div>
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
              <div className="menu-links">{solutionLinks}</div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
