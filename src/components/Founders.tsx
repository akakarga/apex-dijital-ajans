import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight';
import { GithubLogoIcon as GithubLogo } from '@phosphor-icons/react/GithubLogo';
import { InstagramLogoIcon as InstagramLogo } from '@phosphor-icons/react/InstagramLogo';
import { LinkedinLogoIcon as LinkedinLogo } from '@phosphor-icons/react/LinkedinLogo';
import { PhoneIcon as Phone } from '@phosphor-icons/react/Phone';
import { PlusIcon as Plus } from '@phosphor-icons/react/Plus';
import { FOUNDERS, assetUrl, type Founder } from '../data/brand';

function FounderLinks({ founder }: { founder: Founder }) {
  const channels = [
    { key: 'linkedin', label: 'LinkedIn', href: founder.socials.linkedin, icon: LinkedinLogo },
    { key: 'github', label: 'GitHub', href: founder.socials.github, icon: GithubLogo },
    { key: 'instagram', label: 'Instagram', href: founder.socials.instagram, icon: InstagramLogo },
    {
      key: 'phone',
      label: founder.socials.phone ?? 'Telefon',
      href: founder.socials.phone ? `tel:${founder.socials.phone.replace(/\s+/g, '')}` : undefined,
      icon: Phone,
    },
  ];

  return (
    <div className="founder-links">
      {channels.map(channel => {
        const Icon = channel.icon;
        if (channel.href) {
          const isExternal = channel.href.startsWith('http');
          return (
            <a
              key={channel.key}
              className="founder-chip active"
              href={channel.href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
            >
              <Icon aria-hidden />
              <span>{channel.label}</span>
              <ArrowUpRight aria-hidden className="chip-arrow" />
            </a>
          );
        }
        return (
          <span key={channel.key} className="founder-chip pending" aria-disabled="true" title="Yakında eklenecek">
            <Icon aria-hidden />
            <span>{channel.label}</span>
            <small>Yakında</small>
          </span>
        );
      })}
    </div>
  );
}

export function Founders({ detailed = false }: { detailed?: boolean }) {
  const [openId, setOpenId] = useState<string | null>(detailed ? FOUNDERS[0].id : null);

  return (
    <section className="wrap space founders">
      <div className="team-image">
        <img
          src={assetUrl(detailed ? '/images/founders-blueprint.jpg' : '/images/founders-studio-desk.jpg')}
          alt={
            detailed
              ? 'Koyu bazalt masada açık mimari eskiz defteri üzerinde 60 derece üçgen konstrüksiyon çizimi ve pirinç kumpas'
              : 'Doğal gün ışığında kireç taşı ve ceviz tasarım masası, siyah not defteri ve pirinç cetvel'
          }
          loading="lazy"
        />
      </div>
      <div>
        <h2 className="headline">{detailed ? 'Kurucu ekip' : <>Beş disiplin,<br />tek ekip</>}<span className="period">.</span></h2>
        {!detailed && (
          <p>
            İskenderun ve Antakya’dan İstanbul’a ve tüm Türkiye’ye tasarım, yazılım ve mühendislik hizmeti veriyoruz.
          </p>
        )}
        <div className="roster">
          {FOUNDERS.map(founder => {
            const expanded = openId === founder.id;
            return (
              <div key={founder.id} className={'roster-item' + (expanded ? ' is-open' : '')}>
                <button
                  type="button"
                  className="roster-trigger"
                  aria-expanded={expanded}
                  onClick={() => setOpenId(expanded ? null : founder.id)}
                >
                  <h3>{founder.name}</h3>
                  <span>
                    {founder.discipline} <small>({founder.university}, {founder.city})</small>
                  </span>
                  <Plus aria-hidden className="roster-icon" />
                </button>
                {expanded && (
                  <div className="founder-detail">
                    <p className="detail-label">
                      {founder.discipline} · {founder.university}, {founder.city}
                    </p>
                    <p className="detail-copy">{founder.bio}</p>
                    <p className="founder-focus">{founder.focus}</p>
                    <FounderLinks founder={founder} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {!detailed && <Link className="text-link" to="/hakkimizda">Bizi tanıyın <ArrowUpRight aria-hidden /></Link>}
      </div>
    </section>
  );
}
