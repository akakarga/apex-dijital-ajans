import { Link } from 'react-router-dom';
import { ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight';
import { CheckIcon as Check } from '@phosphor-icons/react/Check';
import { PlusIcon as Plus } from '@phosphor-icons/react/Plus';
import { useSelection } from '../context/SelectionContext';
import { AGENCY_SERVICES, SERVICE_CATEGORIES, type AgencyService } from '../data/catalog';
import { ALL_BUSINESS_SYSTEMS, type BusinessSystemItem } from '../data/systems';
import type { SolutionPillar } from '../data/pillars';

type Entry = AgencyService | BusinessSystemItem;

export function serviceGroups(pillar: SolutionPillar) {
  if (pillar.isBusinessSystems) {
    return [
      { key: 'yazilim', name: 'İşletme yazılımları', items: ALL_BUSINESS_SYSTEMS.filter(entry => entry.kind === 'software') },
      { key: 'donanim', name: 'Satış noktası donanımı', items: ALL_BUSINESS_SYSTEMS.filter(entry => entry.kind === 'hardware') },
    ];
  }
  return SERVICE_CATEGORIES.filter(category => pillar.categoryIds.includes(category.id)).map(category => ({
    key: String(category.id),
    name: category.shortLabel,
    items: AGENCY_SERVICES.filter(entry => entry.categoryId === category.id),
  }));
}

export function ServiceList({ items }: { items: Entry[] }) {
  const { selectedServiceIds, selectedSystemIds, toggleService, toggleSystem } = useSelection();
  return (
    <ul className="services">
      {items.map(item => {
        const system = 'kind' in item;
        const selected = (system ? selectedSystemIds : selectedServiceIds).includes(item.id);
        return (
          <li key={item.id} className={selected ? 'is-selected' : ''}>
            <button type="button" aria-pressed={selected} aria-expanded={selected}
              onClick={() => (system ? toggleSystem : toggleService)(item.id)}>
              <span><strong>{item.name}</strong><span>{item.summary}</span></span>
              <span className="pick">
                {selected ? <Check weight="bold" aria-hidden /> : <Plus aria-hidden />}
                {selected ? 'Seçildi' : 'Seç'}
              </span>
            </button>
            {selected && (
              <div className="service-detail">
                <p className="detail-label">Bu işlemde neler yapıyoruz?</p>
                <p className="detail-copy">{item.process}</p>
                <ul className="detail-points">
                  {item.deliverables.map(point => (
                    <li key={point}>
                      <Check weight="bold" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function SelectionDock() {
  const { totalCount } = useSelection();
  if (!totalCount) return null;
  return (
    <aside className="selection-dock ink" aria-label="Seçimler">
      <span role="status">{totalCount} seçim</span>
      <Link to="/bilgi-al" className="btn primary">Bilgi Al <ArrowUpRight aria-hidden /></Link>
    </aside>
  );
}
