import BrandDot from '@/components/BrandDot';
import InstagramIcon from '@/components/InstagramIcon';
import { deferred, SLOT } from '@/lib/responsive';

export type SiteRoute = '/' | '/services' | '/about' | '/info' | '/contact';

// the studio in Google Maps, from the address the menu shows (2026-12-17)
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Lashed.Ink%2C+3333+S+Bannock+St+Suite+425%2C+Englewood%2C+CO+80110';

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
        <img className="menu-pic-info" {...deferred('/images/d/s-classic.jpg', SLOT.menuPic)} alt="Classic lash extensions, one eye close up" />
        <img {...deferred('/images/d/tati-work.jpg', SLOT.menuPic)} alt="Tatiana Herran placing lash extensions on a client" />
      </div>
      {/* Desktop (above 1100px): address left, phone centred, Instagram right, each with its icon; the address opens the
          studio in Google Maps (owner, 2026-12-17). Phones and tablets keep their own layout; the icons show on every size. */}
      <div className="menu-foot">
        <a className="menu-addr" href={MAPS_URL} target="_blank" rel="noopener">
          <svg className="menu-foot-ic" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 10c0 4.99-5.53 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.53 20.19 4 14.99 4 10a8 8 0 0 1 16 0" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>3333 S Bannock St, Suite 425, Englewood, CO</span>
        </a>
        <div className="menu-foot-links">
          <a className="menu-foot-tel" href="tel:+13032107403">
            <svg className="menu-foot-ic" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>(303) 210-7403</span>
          </a>
          <a className="menu-foot-ig" href="https://www.instagram.com/lashed.ink/">
            <InstagramIcon size={15} />
            <span>@lashed.ink</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
