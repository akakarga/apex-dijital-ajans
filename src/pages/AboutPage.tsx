import { Founders } from '../components/Founders';
import { Invitation } from '../components/Footer';
import { OPERATING_PRINCIPLES, PROCESS_STEPS, assetUrl } from '../data/brand';

export function AboutPage() {
  return (
    <>
      <section className="about-opener ink">
        <div className="wrap">
          <h1 className="headline">Apex Dijital Ajans<span className="period">.</span></h1>
          <p>İskenderun ve Antakya merkezli, İstanbul ve tüm Türkiye’ye hizmet veren 360° tam hizmet dijital ajansız. Tasarım, yazılım, reklam ve mühendislik işlerini beş kurucu tek çatı altında yürütüyoruz.</p>
        </div>
        <img fetchPriority="high" src={assetUrl('/images/studio-loft.jpg')} alt="Yüksek pencereli stüdyoda gün ışığı alan uzun çalışma masası" />
      </section>
      <Founders detailed />
      <section className="principles ink">
        <img src={assetUrl('/images/arch-obsidian.jpg')} alt="Gün batımında bir yapının keskin köşe detayı" loading="lazy" />
        <div className="space">
          <h2>Çalışma ilkelerimiz<span className="period">.</span></h2>
          {OPERATING_PRINCIPLES.map(item => (
            <div key={item.title}><h3>{item.title}</h3><p>{item.description}</p></div>
          ))}
        </div>
      </section>
      <section className="process wrap space">
        <h2 className="headline">Nasıl<br />ilerliyoruz?</h2>
        <ol>{PROCESS_STEPS.map(step => (
          <li key={step.number}>
            <span className="folio">{step.number}</span>
            <div><h3>{step.title}</h3><p>{step.summary}</p></div>
          </li>
        ))}</ol>
      </section>
      <Invitation />
    </>
  );
}
