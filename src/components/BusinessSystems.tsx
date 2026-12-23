import { useState } from 'react';
import { PlusIcon as Plus } from '@phosphor-icons/react/Plus';
import { CheckIcon as Check } from '@phosphor-icons/react/Check';
import { XIcon as X } from '@phosphor-icons/react/X';
import { SYSTEM_DELIVERY_PILLARS } from '../data/brand';
import { ALL_BUSINESS_SYSTEMS, SECTOR_BLUEPRINTS } from '../data/systems';
import { useSelection } from '../context/SelectionContext';

export function BusinessSystems() {
  const [sector, setSector] = useState(SECTOR_BLUEPRINTS[0]);
  const { toggleSystemsBatch, isBatchSelected } = useSelection();
  const ids = [...sector.softwareIds, ...sector.hardwareIds];
  const complete = isBatchSelected(sector.id, ids);

  return (
    <section className="systems space wrap">
      <h2 className="headline">Sektöre göre kurulum<span className="period">.</span></h2>
      <div className="switches" role="group" aria-label="Sektörler">
        {SECTOR_BLUEPRINTS.map(item => (
          <button type="button" key={item.id} onClick={() => setSector(item)} aria-pressed={item.id === sector.id}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="sector" key={sector.id}>
        <div>
          <h3>{sector.headline}</h3>
          <p>{sector.description}</p>
          <ul>{sector.highlights.map(line => <li key={line}><Check aria-hidden />{line}</li>)}</ul>
        </div>
        <div>
          {['software', 'hardware'].map(kind => (
            <div key={kind}>
              <h4>{kind === 'software' ? 'Yazılım' : 'Donanım'}</h4>
              {ALL_BUSINESS_SYSTEMS.filter(item => item.kind === kind && ids.includes(item.id))
                .map(item => <p key={item.id}>{item.name}</p>)}
            </div>
          ))}
          <button
            className={complete ? 'btn chosen-batch' : 'btn primary'}
            type="button"
            aria-pressed={complete}
            onClick={() => toggleSystemsBatch(sector.id, ids)}
          >
            {complete ? (
              <>Kurulum seçildi · İptal et <X aria-hidden weight="bold" /></>
            ) : (
              <>Kurulumu seç <Plus aria-hidden /></>
            )}
          </button>
        </div>
      </div>
      <div className="delivery">
        {SYSTEM_DELIVERY_PILLARS.map(item => <div key={item.title}><h3>{item.title}</h3><p>{item.description}</p></div>)}
      </div>
    </section>
  );
}
