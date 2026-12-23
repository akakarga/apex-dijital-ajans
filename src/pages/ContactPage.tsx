import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownIcon as ArrowDown } from '@phosphor-icons/react/ArrowDown';
import { ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight';
import { CheckIcon as Check } from '@phosphor-icons/react/Check';
import { PlusIcon as Plus } from '@phosphor-icons/react/Plus';
import { WhatsappLogoIcon as WhatsappLogo } from '@phosphor-icons/react/WhatsappLogo';
import { XIcon as X } from '@phosphor-icons/react/X';
import { useSelection } from '../context/SelectionContext';
import { SOLUTION_PILLARS } from '../data/pillars';
import { AGENCY_SERVICES } from '../data/catalog';
import { ALL_BUSINESS_SYSTEMS } from '../data/systems';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/brand';

export function ContactPage() {
  const { selectedServiceIds, selectedSystemIds, removeService, removeSystem, clearAll, totalCount } = useSelection();
  const [topics, setTopics] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [edit, setEdit] = useState<{ base: string; text: string } | null>(null);

  const services = AGENCY_SERVICES.filter(item => selectedServiceIds.includes(item.id));
  const systems = ALL_BUSINESS_SYSTEMS.filter(item => selectedSystemIds.includes(item.id));
  const list = (heading: string, names: string[]) => names.length ? [heading, ...names.map(item => '• ' + item)].join('\n') : '';
  const intro = [name.trim(), company.trim(), city.trim()].filter(Boolean).join(' · ');
  const generated = [
    'Merhaba APEX, işletmem için bilgi almak istiyorum.',
    intro,
    list('İlgilendiğim alanlar', topics),
    list('Hizmetler', services.map(item => item.name)),
    list('İşletme sistemleri', systems.map(item => item.name)),
    notes.trim(),
  ].filter(Boolean).join('\n\n');
  const message = edit?.text ?? generated;
  const changed = edit && edit.base !== generated;

  return (
    <section className="contact">
      <div className="wrap contact-grid">
        <div>
          <h1 className="headline">Bilgi Al<span className="period">.</span></h1>
          <p>Projeniz için hangi konularda yardımcı olalım?</p>
          <a className="jump" href="#mesaj">WhatsApp mesajına geç <ArrowDown aria-hidden /></a>
          {totalCount > 0 && (
            <div className="chosen">
              <div className="field-heading">
                <h2>Seçimleriniz</h2>
                <button type="button" onClick={clearAll}>Listeyi temizle</button>
              </div>
              {[...services, ...systems].map(item => (
                <button key={item.id} type="button" aria-label={item.name + ' kaldır'}
                  onClick={() => ('kind' in item ? removeSystem : removeService)(item.id)}>
                  {item.name}<X aria-hidden />
                </button>
              ))}
            </div>
          )}
          <div className="topics" role="group" aria-label="İlgilendiğiniz konular">
            {SOLUTION_PILLARS.map(({ shortTitle }) => {
              const selected = topics.includes(shortTitle);
              return (
                <button type="button" key={shortTitle} aria-pressed={selected}
                  onClick={() => setTopics(selected ? topics.filter(title => title !== shortTitle) : [...topics, shortTitle])}>
                  {selected ? <Check aria-hidden /> : <Plus aria-hidden />}{shortTitle}
                </button>
              );
            })}
          </div>
          <Link to="/katalog" className="text-link">Katalogdan hizmet seç <ArrowUpRight aria-hidden /></Link>
          <details className="optional">
            <summary>İletişim bilgileri ve not <small>İsteğe bağlı</small><Plus aria-hidden /></summary>
            <div>
              <label htmlFor="contact-name">Ad soyad<input id="contact-name" name="name" autoComplete="name" value={name} onChange={e => setName(e.target.value)} /></label>
              <label htmlFor="contact-company">İşletme<input id="contact-company" name="company" autoComplete="organization" value={company} onChange={e => setCompany(e.target.value)} /></label>
              <label htmlFor="contact-city">Şehir<input id="contact-city" name="city" autoComplete="address-level2" value={city} onChange={e => setCity(e.target.value)} /></label>
              <label htmlFor="contact-notes">Notunuz<textarea id="contact-notes" name="notes" rows={3} value={notes} onChange={e => setNotes(e.target.value)} /></label>
            </div>
          </details>
        </div>
        <div id="mesaj" className="message-panel ink">
          <div className="field-heading">
            <h2><label htmlFor="message">WhatsApp mesajınız</label></h2>
            <WhatsappLogo aria-hidden />
          </div>
          <p>Metni göndermeden önce düzenleyebilirsiniz.</p>
          <textarea id="message" name="message" rows={Math.min(12, Math.max(6, message.split('\n').length + 1))}
            value={message} onChange={event => setEdit(event.target.value === generated ? null :
              { text: event.target.value, base: edit?.base ?? generated })} />
          {edit && (
            <div className="manual">
              {changed && <p role="status">Seçimleriniz veya bilgileriniz değişti. Düzenlediğiniz metni koruduk. Yeni bilgiler henüz mesaja eklenmedi.</p>}
              <button type="button" onClick={() => setEdit(null)}>Otomatik metne dön</button>
            </div>
          )}
          {message.trim() ? (
            <a className="btn primary" href={buildWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer">
              WhatsApp’tan Gönder <ArrowUpRight aria-hidden weight="bold" />
            </a>
          ) : <p role="status">Devam etmek için mesajınızı yazın veya otomatik metne dönün.</p>}
          <p className="wa-note">{WHATSAPP_DISPLAY} numaralı sohbet açılır. Gönderimi WhatsApp’ta onaylarsınız.</p>
          <Link className="privacy-link" to="/gizlilik">KVKK ve Gizlilik</Link>
        </div>
      </div>
    </section>
  );
}
