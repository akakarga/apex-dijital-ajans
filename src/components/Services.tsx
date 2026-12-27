import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight';
import { CheckIcon as Check } from '@phosphor-icons/react/Check';
import { EyeIcon as Eye } from '@phosphor-icons/react/Eye';
import { PlusIcon as Plus } from '@phosphor-icons/react/Plus';
import { XIcon as X } from '@phosphor-icons/react/X';
import { useSelection } from '../context/SelectionContext';
import { AGENCY_SERVICES, SERVICE_CATEGORIES, type AgencyService } from '../data/catalog';
import { ALL_BUSINESS_SYSTEMS, type BusinessSystemItem } from '../data/systems';
import type { SolutionPillar } from '../data/pillars';
import { ApexMark } from './ApexLogo';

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

function HardwarePreviewModal({
  item,
  selected,
  onToggle,
  onClose,
}: {
  item: BusinessSystemItem;
  selected: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current!;
    const prevOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  function close() {
    dialog.current?.close();
    onClose();
  }

  return (
    <dialog
      ref={dialog}
      className="product-modal-backdrop"
      aria-labelledby="product-modal-title"
      onCancel={close}
      onClick={event => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="product-modal">
        <div className="product-modal-top">
          <span className="folio">SATIŞ NOKTASI DONANIMI</span>
          <button
            type="button"
            className="product-modal-close"
            onClick={close}
            aria-label="Önizlemeyi kapat"
          >
            <X aria-hidden />
          </button>
        </div>

        <div className="product-modal-media">
          {item.image ? (
            <img src={item.image} alt={item.imageAlt ?? item.name} />
          ) : (
            <div className="product-placeholder">
              <ApexMark className="product-placeholder-mark" color="#D4A853" />
              <span className="folio">ÜRÜN GÖRSELİ</span>
              <p>Bu ürünün fotoğrafı henüz eklenmedi.</p>
            </div>
          )}
        </div>

        <div className="product-modal-body">
          <h3 id="product-modal-title">{item.name}</h3>
          <p className="detail-copy">{item.process}</p>
          {item.specs && item.specs.length > 0 && (
            <div className="product-specs-block">
              <p className="detail-label">Ürün özellikleri</p>
              <dl className="product-specs">
                {item.specs.map(spec => (
                  <div key={spec.label}>
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          <ul className="detail-points">
            {item.deliverables.map(point => (
              <li key={point}>
                <Check weight="bold" aria-hidden />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="product-modal-actions">
            <button type="button" className={selected ? 'btn chosen-batch' : 'btn primary'} onClick={onToggle}>
              {selected ? (
                <>Seçimden çıkar <X aria-hidden weight="bold" /></>
              ) : (
                <>Seçime ekle <Plus aria-hidden /></>
              )}
            </button>
            <Link to="/bilgi-al" className="text-link" onClick={close}>
              Bilgi Al <ArrowUpRight aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export function ServiceList({ items }: { items: Entry[] }) {
  const { selectedServiceIds, selectedSystemIds, toggleService, toggleSystem } = useSelection();
  const [previewItem, setPreviewItem] = useState<BusinessSystemItem | null>(null);

  return (
    <>
      <ul className="services">
        {items.map(item => {
          const system = 'kind' in item;
          const isHardware = system && item.kind === 'hardware';
          const selected = (system ? selectedSystemIds : selectedServiceIds).includes(item.id);
          return (
            <li key={item.id} className={selected ? 'is-selected' : ''}>
              <div className={'service-row' + (isHardware ? ' has-preview' : '')}>
                {isHardware && item.image && (
                  <button
                    type="button"
                    className="service-thumb"
                    onClick={() => setPreviewItem(item)}
                    aria-hidden="true"
                    tabIndex={-1}
                  >
                    <img src={item.image} alt="" loading="lazy" />
                  </button>
                )}
                <button
                  type="button"
                  className="service-main"
                  aria-pressed={selected}
                  aria-expanded={selected}
                  onClick={() => (system ? toggleSystem : toggleService)(item.id)}
                >
                  <span>
                    <strong>{item.name}</strong>
                    <span>{item.summary}</span>
                  </span>
                </button>
                <div className="service-controls">
                  {isHardware && (
                    <button
                      type="button"
                      className="preview-btn"
                      onClick={() => setPreviewItem(item)}
                      aria-label={item.name + ' ürününü gör'}
                    >
                      <Eye aria-hidden />
                      <span>Ürünü Gör</span>
                    </button>
                  )}
                  <button
                    type="button"
                    className={'pick' + (selected ? ' active' : '')}
                    aria-pressed={selected}
                    onClick={() => (system ? toggleSystem : toggleService)(item.id)}
                  >
                    {selected ? <Check weight="bold" aria-hidden /> : <Plus aria-hidden />}
                    {selected ? 'Seçildi' : 'Seç'}
                  </button>
                </div>
              </div>
              {selected && (
                <div className="service-detail">
                  {isHardware && item.specs && item.specs.length > 0 && (
                    <div className="product-specs-block is-inline">
                      <p className="detail-label">Ürün özellikleri</p>
                      <dl className="product-specs">
                        {item.specs.map(spec => (
                          <div key={spec.label}>
                            <dt>{spec.label}</dt>
                            <dd>{spec.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}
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

      {previewItem && (
        <HardwarePreviewModal
          item={previewItem}
          selected={selectedSystemIds.includes(previewItem.id)}
          onToggle={() => toggleSystem(previewItem.id)}
          onClose={() => setPreviewItem(null)}
        />
      )}
    </>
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
