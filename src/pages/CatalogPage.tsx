import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight';
import { CaretDownIcon as CaretDown } from '@phosphor-icons/react/CaretDown';
import { MagnifyingGlassIcon as MagnifyingGlass } from '@phosphor-icons/react/MagnifyingGlass';
import { SquaresFourIcon as SquaresFour } from '@phosphor-icons/react/SquaresFour';
import { XIcon as X } from '@phosphor-icons/react/X';
import { SOLUTION_PILLARS } from '../data/pillars';
import { ServiceList, serviceGroups, SelectionDock } from '../components/Services';

function normalize(value: string) {
  return value.toLocaleLowerCase('tr').replaceAll('ı', 'i').normalize('NFD')
    .replace(/\p{M}/gu, '').replace(/[^a-z0-9]/g, '');
}

const sections = SOLUTION_PILLARS.map(pillar => ({
  ...pillar,
  groups: serviceGroups(pillar).map(group => ({
    ...group,
    items: group.items.map(item => ({
      ...item,
      terms: [item.name, item.summary, item.process, ...item.deliverables, group.name, pillar.shortTitle]
        .map(normalize),
    })),
  })),
}));

export function CatalogPage() {
  const [scope, setScope] = useState('');
  const [category, setCategory] = useState('');
  const [query, setQuery] = useState('');
  const search = normalize(query);
  const active = sections.find(section => section.slug === scope);
  const results = sections.filter(section => !scope || scope === section.slug)
    .flatMap(section => section.groups.filter(group => !category || group.name === category).map(group => ({
      name: group.name,
      to: '/cozumler/' + section.slug + (section.groups.length > 1 ? '?grup=' + group.key : ''),
      items: group.items.filter(item => !search || item.terms.some(term => term.includes(search))),
    }))).filter(group => group.items.length);
  const resultCount = results.reduce((count, group) => count + group.items.length, 0);

  function showFirstResult() {
    const catalog = document.getElementById('listings');
    if (catalog && catalog.getBoundingClientRect().top < 0) catalog.scrollIntoView({ behavior: 'instant' });
  }

  function filter(slug: string) {
    setScope(slug);
    setCategory('');
    showFirstResult();
  }

  function searchFor(value: string) {
    setQuery(value);
    showFirstResult();
  }

  return (
    <>
      <section className="catalog-title ink">
        <div className="wrap">
          <h1 className="headline">Hizmet kataloğu<span className="period">.</span></h1>
          <p>İhtiyacınız olanları seçin. Bilgi Al ekranında hepsini tek mesajda ekibimize iletebilirsiniz.</p>
        </div>
      </section>
      <section id="listings" className="wrap catalog">
        <aside className="filters" aria-label="Katalog filtreleri">
          <div className="search">
            <MagnifyingGlass aria-hidden />
            <input id="catalog-search" name="catalog-search" type="search" value={query} onChange={event => searchFor(event.target.value)}
              aria-label="Hizmet kataloğunda ara" placeholder="Hizmet veya sistem ara" />
            {query && <button type="button" onClick={() => searchFor('')} aria-label="Aramayı temizle"><X /></button>}
          </div>
          <div className="compact-filter">
            {active ? <img src={active.image} alt="" /> : <SquaresFour aria-hidden />}
            <select id="catalog-scope" name="catalog-scope" aria-label="Çözüm alanına göre filtrele" value={scope} onChange={event => filter(event.target.value)}>
              <option value="">Tüm çözüm alanları</option>
              {sections.map(section => <option key={section.slug} value={section.slug}>{section.shortTitle}</option>)}
            </select>
            <CaretDown aria-hidden />
          </div>
          <div className="filter-list">
            <button type="button" onClick={() => filter('')} aria-pressed={!active}><SquaresFour aria-hidden />Tümü</button>
            {sections.map(section => (
              <button type="button" key={section.slug} onClick={() => filter(section.slug)} aria-pressed={scope === section.slug}>
                <img src={section.image} alt="" />{section.shortTitle}
              </button>
            ))}
          </div>
        </aside>
        <div className="results">
          {active && active.groups.length > 1 && (
            <div className="switches" role="group" aria-label="Alt kategoriler">
              <button type="button" onClick={() => setCategory('')} aria-pressed={!category}>Tümü</button>
              {active.groups.map(group => <button type="button" key={group.name}
                onClick={() => setCategory(group.name)} aria-pressed={group.name === category}>{group.name}</button>)}
            </div>
          )}
          <span role="status" className={query || !resultCount ? 'results-label' : 'sr'}>
            {resultCount ? resultCount + ' sonuç' : 'Bu aramayla eşleşen hizmet bulunamadı.'}
          </span>
          {!resultCount && (
            <button type="button" className="text-link" onClick={() => { setQuery(''); filter(''); }}>
              Tüm kataloğu göster <ArrowUpRight aria-hidden />
            </button>
          )}
          {results.map(group => (
            <section key={group.name} className="group">
              <h2><Link to={group.to}>{group.name} <ArrowUpRight aria-hidden /></Link></h2>
              <ServiceList items={group.items} />
            </section>
          ))}
        </div>
      </section>
      <SelectionDock />
    </>
  );
}
