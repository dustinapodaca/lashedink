import BrandDot from '@/components/BrandDot';
import InstagramIcon from '@/components/InstagramIcon';
import { deferred, SLOT } from '@/lib/responsive';

export type SiteRoute = '/' | '/services' | '/about' | '/info' | '/contact';

const MENU_LINKS: { href: SiteRoute; label: string }[] = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/info', label: 'Info' },
  { href: '/contact', label: 'Contact' },
];

export default function SiteMenu({ current }: { current?: SiteRoute }) {
  return (
    <nav className="menu" id="menu" aria-label="Site" data-mnav="atelier">
      {/* phones and tablets: the wordmark, a vertical line and the eye mark, side by side above the links; the nav logo
          grows down into the wordmark, the line draws and the eye slides out to the right (owner, 2026-12-14).
          Hidden above 1100px. */}
      <div className="menu-mark" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="menu-mark-word" src="/assets/d/menu-word.svg" alt="Lashed.Ink" width={315} height={70} fetchPriority="low" />
        <span className="menu-mark-line" />
        <span className="menu-mark-eye">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/d/menu-eye.svg" alt="A closed eye with lashes and a brow, the Lashed.Ink mark" width={132} height={89} fetchPriority="low" />
        </span>
      </div>
      <ul>
        {MENU_LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href} aria-current={current === link.href ? 'page' : undefined}>
              {link.label}
              <BrandDot className="menu-dot" />
            </a>
          </li>
        ))}
      </ul>
      <div className="menu-pic arch" aria-hidden="true">
        {/* Home: the champagne-blush Lashed.Ink card, t6d (owner, 2026-12-17; was the lash-cover photo) */}
        <img className="on" {...deferred('/images/menu/home-champagne-blush.png', SLOT.menuPic)} alt="Lashed.Ink card with a closed eye, Cosmetic Artistry" />
        <img className="menu-pic-services" {...deferred('/images/d/s-volume.jpg', SLOT.menuPic)} alt="Volume lashes, one green eye close up" />
        <img {...deferred('/images/d/tati-smile.jpg', SLOT.menuPic)} alt="Tatiana Herran in her studio" />
        <img {...deferred('/images/d/s-classic.jpg', SLOT.menuPic)} alt="Classic lash extensions, one eye close up" />
        <img {...deferred('/images/d/tati-work.jpg', SLOT.menuPic)} alt="Tatiana Herran placing lash extensions on a client" />
      </div>
      <div className="menu-foot">
        <span className="menu-addr">3333 S Bannock St, Suite 425, Englewood, CO</span>
        <div className="menu-foot-links">
          <a className="menu-foot-tel" href="tel:+13032107403">(303) 210-7403</a>
          <a className="menu-foot-ig" href="https://www.instagram.com/lashed.ink/">
            <InstagramIcon size={15} />
            <span>@lashed.ink</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
