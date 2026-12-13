import '@/versions/dplus/site.css';
import '@/versions/dplus/styles/info.css';
import JsonLd from '@/components/JsonLd';
import Runtime from '@/versions/dplus/Runtime';
import { deferred, responsive, SLOT } from '@/lib/responsive';
import type { RoutePath } from '@/seo/meta';
import BrandDot from '@/components/BrandDot';

// The frame for plain document pages (Privacy, Accessibility; 2026-12-11): the Info page's nav, menu, heading,
// side contents list and footer, with the page's sections as children. Each section is a <section className="block"
// id=...> so the contents list follows the reader as on Info.
export default function DocPage({ path, title, lead, toc, updated, children }: {
  path: RoutePath;
  title: string;
  lead: string;
  toc: [string, string][];
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav" id="nav">
        <button className="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="menu">
          <i></i>
          <span>Menu</span>
        </button>
        {" "}
        <a className="nav-logo" href="/" aria-label="Lashed.Ink home">
          <img className="b" src="/assets/d/wordmark-black.svg" alt="Lashed.Ink" width={492} height={114} />
          <img className="c" src="/assets/d/wordmark-cream.svg" alt="Lashed.Ink" width={492} height={114} />
        </a>
        {" "}
        <a className="btn btn-ink nav-book" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS" target="_blank" rel="noopener">Book now</a>
      </header>
      <nav className="menu" id="menu" aria-label="Site">
        <ul>
          <li>
            <a href="/">Home<BrandDot className="menu-dot" /></a>
          </li>
          <li>
            <a href="/services">Services<BrandDot className="menu-dot" /></a>
          </li>
          <li>
            <a href="/about">About<BrandDot className="menu-dot" /></a>
          </li>
          <li>
            <a href="/info">Info<BrandDot className="menu-dot" /></a>
          </li>
          <li>
            <a href="/contact">Contact<BrandDot className="menu-dot" /></a>
          </li>
        </ul>
        <div className="menu-pic arch" aria-hidden="true">
          <img className="on" {...deferred('/images/d/lash-cover.jpg', SLOT.menuPic)} alt="Classic lash extensions, close-up of brown eye" />
          <img {...deferred('/images/d/s-volume.jpg', SLOT.menuPic)} alt="Volume lashes, one green eye close up" />
          <img {...deferred('/images/d/tati-smile.jpg', SLOT.menuPic)} alt="Tatiana Herran in her studio" />
          <img {...deferred('/images/d/s-classic.jpg', SLOT.menuPic)} alt="Classic lash extensions, one eye close up" />
          <img {...deferred('/images/d/tati-work.jpg', SLOT.menuPic)} alt="Tatiana Herran placing lash extensions on a client" />
        </div>
        <div className="menu-foot">
          <span>3333 S Bannock St, Suite 425, Englewood, CO</span>
          <a href="tel:+13032107403">(303) 210-7403</a>
          <a href="https://www.instagram.com/lashed.ink/">@lashed.ink</a>
        </div>
      </nav>
      <main id="main" data-foot-card data-bg="paper">
        <div className="w ph-head">
          <h1 className="h1">{title}</h1>
          <p className="lead">{lead}</p>
          <div className="rule draw" aria-hidden="true"></div>
        </div>
        <div className="w info doc">
          <nav className="toc" aria-label="On this page">
            {toc.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
            <figure className="ask">
              <div className="arch">
                <img {...responsive('/images/d/tati-smile.jpg', SLOT.ask)} alt="Tatiana Herran" loading="lazy" />
              </div>
              <figcaption>
                {'A question about this page? '}
                <a href="/contact">Send Tati a message.</a>
              </figcaption>
            </figure>
          </nav>
          <div>
            {children}
            <p className="doc-date">Last updated {updated}.</p>
          </div>
        </div>
      </main>
      <footer className="close on-cocoa" data-bg="foot">
        <div className="w">
          <div className="close-grid">
            <div className="foot-book">
              <h2 className="h2">Still have a question?</h2>
              <p className="lead">Send a message and Tati will get back to you, or book when you’re ready.</p>
              <div className="acts">
                <a className="btn btn-light" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS" target="_blank" rel="noopener">Book on Square</a>
                <a className="btn btn-line" href="/contact">Ask Tati</a>
              </div>
            </div>
            <nav className="foot-nav" aria-label="Pages">
              <a href="/">Home</a>
              <a href="/services">Services</a>
              <a href="/about">About</a>
              <a href="/info">Info</a>
              <a href="/contact">Contact</a>
            </nav>
          </div>
          <div className="close-info">
            <div>
              <b>Studio</b>
              3333 S Bannock St, Suite 425
              <br />
              Englewood, CO 80110
            </div>
            <div>
              <b>Hours</b>
              By appointment only
            </div>
            <div>
              <b>Contact</b>
              <a href="tel:+13032107403">(303) 210-7403</a>
              <br />
              <a href="mailto:tatiana_herran@live.com">tatiana_herran@live.com</a>
            </div>
            <div>
              <b>Follow</b>
              <a href="https://www.instagram.com/lashed.ink/">Instagram, @lashed.ink</a>
            </div>
          </div>
        </div>
        <div className="bigword">
          <img src="/assets/d/wordmark-cream.svg" alt="Lashed.Ink" width={492} height={114} loading="lazy" />
        </div>
        <div className="w">
          <div className="legal">
            <span>© 2026 Lashed.Ink</span>
            <nav aria-label="Legal">
              <a href="/info#policies">Policies</a>
              <a href="/privacy">Privacy</a>
              <a href="/accessibility">Accessibility</a>
            </nav>
          </div>
        </div>
      </footer>
      <JsonLd path={path} />
      <Runtime page="info" gsap={true} site={true} />
    </>
  );
}
