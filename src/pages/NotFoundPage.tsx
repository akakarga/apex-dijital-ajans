import { Link } from 'react-router-dom';
import { ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight';
import { assetUrl } from '../data/brand';

export function NotFoundPage() {
  return (
    <section className="not-found ink">
      <div className="wrap">
        <span aria-hidden="true">404<span className="period">.</span></span>
        <h1>Sayfa bulunamadı.</h1>
        <div className="actions">
          <Link to="/" className="btn paper">Ana sayfaya dön <ArrowUpRight aria-hidden /></Link>
          <Link to="/katalog" className="text-link">Katalog <ArrowUpRight aria-hidden /></Link>
        </div>
      </div>
      <img src={assetUrl('/images/arch-obsidian.jpg')} alt="" />
    </section>
  );
}
