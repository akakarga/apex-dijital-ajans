import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight';
import { CaretDownIcon as CaretDown } from '@phosphor-icons/react/CaretDown';
import { ListIcon as List } from '@phosphor-icons/react/List';
import { XIcon as X } from '@phosphor-icons/react/X';
import { useSelection } from '../context/SelectionContext';
import { SOLUTION_PILLARS } from '../data/pillars';
import { ApexLockup } from './ApexLogo';

export function Navbar({ home }: { home: boolean }) {
  const [menu, setMenu] = useState<'wide' | 'mobile' | null>(null);
  const [preview, setPreview] = useState(SOLUTION_PILLARS[0]);
  const header = useRef<HTMLElement>(null);
  const wide = useRef<HTMLButtonElement>(null);
  const mobile = useRef<HTMLButtonElement>(null);
  const { totalCount } = useSelection();
  const { pathname } = useLocation();
  const inSolutions = pathname.startsWith('/cozumler/') && pathname !== '/cozumler/isletme-sistemleri';

  useEffect(() => {
    if (!menu) return;
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setMenu(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        (menu === 'wide' ? wide : mobile).current?.focus();
        setMenu(null);
      }
    }
    const screen = window.matchMedia('(max-width: 920px)');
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

  const links = SOLUTION_PILLARS.map(item => (
    <NavLink key={item.slug} to={'/cozumler/' + item.slug}
      onFocus={() => setPreview(item)} onPointerEnter={() => setPreview(item)}>
      {item.shortTitle}<ArrowUpRight aria-hidden />
    </NavLink>
  ));

  return (
    <header className={'masthead' + (home ? ' overlay' : '') + (menu ? ' expanded' : '')}
      ref={header} onClick={event => { if ((event.target as Element).closest('a')) setMenu(null); }}>
      <div className="wrap nav-bar">
        <Link to="/" aria-label="Apex Dijital Ajans ana sayfa"><ApexLockup /></Link>
        <nav className="wide-nav" aria-label="Ana menü">
          <button ref={wide} type="button" className={inSolutions ? 'active' : undefined}
            aria-expanded={menu === 'wide'}
            onClick={() => setMenu(menu === 'wide' ? null : 'wide')}>
            Çözümler <CaretDown aria-hidden />
          </button>
          {menu === 'wide' && (
            <div className="flyout">
              <div className="wrap menu-grid">
                <div className="menu-links">{links}</div>
                <figure>
                  <img key={preview.image} src={preview.image} alt="" />
                  <figcaption>{preview.cardNote}</figcaption>
                </figure>
              </div>
            </div>
          )}
          <NavLink to="/cozumler/isletme-sistemleri">İşletme Sistemleri</NavLink>
          <NavLink to="/katalog">Katalog</NavLink>
          <NavLink to="/hakkimizda">Hakkımızda</NavLink>
        </nav>
        <div className="nav-actions">
          <Link className="btn primary" to="/bilgi-al">
            Bilgi Al {totalCount ? <span className="count">{totalCount}</span> : <ArrowUpRight aria-hidden weight="bold" />}
          </Link>
          <button type="button" className="mobile-trigger" ref={mobile} aria-expanded={menu === 'mobile'}
            aria-label={menu ? 'Menüyü kapat' : 'Menüyü aç'} onClick={() => setMenu(menu === 'mobile' ? null : 'mobile')}>
            {menu ? <X /> : <List />}
          </button>
        </div>
        {menu === 'mobile' && (
          <nav aria-label="Mobil menü" className="flyout mobile-nav">
            <div className="wrap">
              <NavLink to="/katalog">Katalog</NavLink>
              <NavLink to="/hakkimizda">Hakkımızda</NavLink>
              <h2>Çözümler</h2>
              <div className="menu-links">{links}</div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
