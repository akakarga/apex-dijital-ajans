import type { LogoPair } from '../data/ecosystem';

type DualLogoProps = { logo: LogoPair } & (
  | { marquee: true; width: number; alt: string }
  | { marquee?: false; width?: never; alt?: never }
);

export function DualLogo({ logo, marquee, width = 960, alt = '' }: DualLogoProps) {
  const size = { width, height: marquee ? 160 : 540 };
  const loading = marquee ? 'eager' : 'lazy';
  return (
    <span className={marquee ? 'dual-logo marquee-dual' : 'dual-logo'}>
      <img className="img-mono" src={logo.logoMono} alt={alt} {...size} loading={loading} />
      <img className="img-color" src={logo.logoColor} alt="" {...size} loading={loading} />
    </span>
  );
}
