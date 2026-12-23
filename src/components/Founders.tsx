import { Link } from 'react-router-dom';
import { ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight';
import { PlusIcon as Plus } from '@phosphor-icons/react/Plus';
import { FOUNDERS, assetUrl } from '../data/brand';

export function Founders({ detailed = false }: { detailed?: boolean }) {
  return (
    <section className="wrap space founders">
      <div className="team-image">
        <img src={assetUrl(detailed ? '/images/studio-engineering.jpg' : '/images/studio-loft.jpg')}
          alt={detailed ? 'Geometrik çizimler ve pirinç kumpas' : 'Gün ışığı alan ortak çalışma masası'} loading="lazy" />
      </div>
      <div>
        <h2 className="headline">{detailed ? 'Kurucu ekip' : <>Beş disiplin,<br />tek ekip</>}<span className="period">.</span></h2>
        {!detailed && <p>İskenderun ve Antakya’dan İstanbul’a ve tüm Türkiye’ye tasarım, yazılım ve mühendislik hizmeti veriyoruz.</p>}
        <div className="roster">
          {FOUNDERS.map(founder => {
            const identity = (
              <>
                <h3>{founder.name}</h3>
                <span>{founder.discipline} <small>({founder.university}, {founder.city})</small></span>
              </>
            );
            return detailed ? (
              <details key={founder.name}>
                <summary>{identity}<Plus aria-hidden /></summary>
                <p>{founder.focus}</p>
              </details>
            ) : <div key={founder.name}>{identity}</div>;
          })}
        </div>
        {!detailed && <Link className="text-link" to="/hakkimizda">Bizi tanıyın <ArrowUpRight aria-hidden /></Link>}
      </div>
    </section>
  );
}
