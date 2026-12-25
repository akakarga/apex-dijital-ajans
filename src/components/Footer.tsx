import { Link } from 'react-router-dom';
import { ArrowUpIcon as ArrowUp } from '@phosphor-icons/react/ArrowUp';
import { ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight';
import { WhatsappLogoIcon as WhatsappLogo } from '@phosphor-icons/react/WhatsappLogo';
import { SOLUTION_PILLARS } from '../data/pillars';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/brand';
import { ApexLockup, ApexMark } from './ApexLogo';

const whatsapp = buildWhatsAppUrl('Merhaba APEX, hizmetleriniz hakkında bilgi almak istiyorum.');

export function Invitation() {
  return (
    <section className="invitation ink">
      <div className="wrap">
        <div className="drawing" aria-hidden="true">
          <ApexMark className="drawing-mark" color="currentColor" />
          <svg viewBox="0 0 240 160" fill="none" stroke="currentColor" strokeWidth=".32">
            <path d="M0 32H240M0 126H240M0 98H240M66 0V160M174 0V160M120 0V160M49 156L137 2M191 156L103 2M85 126L149 14M155 126L91 14M37 146L202 51M203 146L38 51"/>
            <circle cx="120" cy="95" r="62.5" />
          </svg>
        </div>
        <h2>Projenizi<br />konuşalım<span className="period">.</span></h2>
        <div className="actions">
          <Link className="btn primary" to="/bilgi-al">Bilgi Al <ArrowUpRight aria-hidden /></Link>
          <a className="text-link phone" href={whatsapp} target="_blank" rel="noopener noreferrer">
            <WhatsappLogo aria-hidden /> {WHATSAPP_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer ink">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link to="/" aria-label="Apex Dijital Ajans ana sayfa"><ApexLockup /></Link>
            <p>Dijitalde fark yaratanlar<span className="period">.</span></p>
            <span className="foot-tagline">360° tam hizmet dijital ajans.</span>
            <a className="phone" href={whatsapp} target="_blank" rel="noopener noreferrer">
              <WhatsappLogo aria-hidden /> {WHATSAPP_DISPLAY}
            </a>
          </div>
          <nav aria-label="Alt menü çözümler">
            <h2>Çözümler</h2>
            <div>{SOLUTION_PILLARS.map(item => (
              <Link key={item.slug} to={'/cozumler/' + item.slug}>{item.shortTitle}</Link>
            ))}</div>
          </nav>
          <nav aria-label="Alt menü">
            <h2>Kurumsal</h2>
            <div>
              <Link to="/katalog">Katalog</Link>
              <Link to="/portfoy">Portföyümüz</Link>
              <Link to="/projeler">Projelerimiz</Link>
              <Link to="/blog">Blog</Link>
              <Link to="/hakkimizda">Hakkımızda</Link>
              <Link to="/istirakler">İştiraklerimiz</Link>
              <Link to="/sponsorlar">Sponsorlarımız</Link>
              <Link to="/bilgi-al">Bilgi Al</Link>
              <Link to="/gizlilik">KVKK ve Gizlilik</Link>
            </div>
          </nav>
        </div>
        <div className="colophon">
          <span>© {new Date().getFullYear()} Apex Dijital Ajans</span>
          <span>İskenderun &amp; Antakya, Hatay</span>
          <a href="#root" className="circle" aria-label="Yukarı dön"><ArrowUp aria-hidden /></a>
        </div>
      </div>
    </footer>
  );
}
