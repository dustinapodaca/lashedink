import '@/versions/dplus/site.css';
import '@/versions/dplus/styles/about.css';
import '@/versions/dplus/styles/inner-options.css';
import type { Metadata } from 'next';
import { pageMeta } from '@/seo/meta';
import JsonLd from '@/components/JsonLd';
import BodyClass from '@/components/BodyClass';
import Runtime from '@/versions/dplus/Runtime';
import { deferred, SLOT } from '@/lib/responsive';
import AboutExperience from '@/versions/dplus/AboutExperience';
import BrandDot from '@/components/BrandDot';

export const metadata: Metadata = pageMeta('/about');

export default function DAboutPage() {
  return (
    <>
      <BodyClass name="dark" />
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
            <a href="/about" aria-current="page">About<BrandDot className="menu-dot" /></a>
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
      <main id="main" data-bg="dark" style={{ paddingBottom: 'clamp(96px,14vh,160px)' }}>
        <AboutExperience />
      </main>
      <footer className="close on-cocoa" data-bg="dark">
        <div className="w">
          <div className="close-grid">
            <div className="foot-book">
              <h2 className="h2">Book an appointment</h2>
              <p className="lead">Lash appointments book directly. Permanent makeup starts with a free consultation, so send a message or book one online.</p>
              <div className="acts">
                <a className="btn btn-light" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS" target="_blank" rel="noopener">Book on Square</a>
                <a className="btn btn-line" href="/contact">Send a message</a>
              </div>
            </div>
            <nav className="foot-nav" aria-label="Pages">
              <a href="/">Home</a>
              <a href="/services">Services</a>
              <a href="/about" aria-current="page">About</a>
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
      <dialog className="lb" id="lb" aria-label="Photo">
        <div className="lb-in">
          <div className="lb-top">
            <span id="lbCap"></span>
            <button className="ib" id="lbX" aria-label="Close">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="lb-img">
            <img id="lbImg" alt="Enlarged photo" />
          </div>
          <div className="lb-nav">
            <button className="ib" id="lbP" aria-label="Previous photo">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button className="ib" id="lbN" aria-label="Next photo">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </dialog>
      <JsonLd path="/about" />
      <Runtime page="about" gsap={true} site={true} />
    </>
  );
}
