import '@/versions/dplus/site.css';
import '@/versions/dplus/styles/info.css';
import JsonLd from '@/components/JsonLd';
import Runtime from '@/versions/dplus/Runtime';
import { responsive, SLOT } from '@/lib/responsive';
import type { RoutePath } from '@/seo/meta';
import SiteMenu from '@/components/SiteMenu';
import InstagramIcon from '@/components/InstagramIcon';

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
        <a className="btn btn-line nav-book" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS" target="_blank" rel="noopener">Book now</a>
      </header>
      <SiteMenu />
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
                <a href="/contact">Send me a message.</a>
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
              <p className="lead">Send a message and I’ll get back to you, or book when you’re ready.</p>
              <div className="acts">
                <a className="btn btn-light" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS" target="_blank" rel="noopener">Book on Square</a>
                <a className="btn btn-line" href="/contact">Ask me</a>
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
              <a className="foot-ig" href="https://www.instagram.com/lashed.ink/"><InstagramIcon size={15} /><span>Instagram, @lashed.ink</span></a>
            </div>
          </div>
        </div>
        <div className="bigword">
          <img src="/assets/d/wordmark-cream.svg" alt="Lashed.Ink" width={492} height={114} loading="lazy" />
        </div>
        <div className="w">
          <div className="legal">
            <span>© 2027 Lashed.Ink. All rights reserved.</span>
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
