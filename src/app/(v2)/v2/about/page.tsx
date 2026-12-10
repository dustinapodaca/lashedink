import '@/versions/v2/site.css';
import '@/versions/v2/styles/about.css';
import type { Metadata } from 'next';
import BodyClass from '@/components/BodyClass';
import Runtime from '@/versions/v2/Runtime';
import { deferred, responsive, SLOT } from '@/lib/responsive';

// v2 About: ported from the static prototype (public/v2/about.html in the first patch).
export const metadata: Metadata = {
  title: "About Tatiana Herran | Lashed.Ink",
  description: "Tatiana Herran is a licensed esthetician and permanent makeup and lash artist with a private studio in Englewood, Colorado.",
  alternates: { canonical: '/about' },
};

export default function V2AboutPage() {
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
          <img className="b" src="/assets/v2/wordmark-black.svg" alt="" />
          <img className="w" src="/assets/v2/wordmark-cream.svg" alt="" />
        </a>
        {" "}
        <a className="btn btn-ink nav-book" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book now</a>
      </header>
      <nav className="menu" id="menu" aria-label="Site">
        <ul>
          <li>
            <a href="/" data-pic="0">Home</a>
          </li>
          <li>
            <a href="/services" data-pic="1">Services</a>
          </li>
          <li>
            <a href="/about" data-pic="2" aria-current="page">About</a>
          </li>
          <li>
            <a href="/info" data-pic="3">Info</a>
          </li>
          <li>
            <a href="/contact" data-pic="4">Contact</a>
          </li>
        </ul>
        <div className="menu-pic arch" aria-hidden="true">
          <img className="on" {...deferred('/images/v2/arch-brows.jpg', SLOT.menuPic)} alt="" />
          <img {...deferred('/images/v2/s-powder.jpg', SLOT.menuPic)} alt="" />
          <img {...deferred('/images/v2/tati-smile.jpg', SLOT.menuPic)} alt="" />
          <img {...deferred('/images/v2/arch-lashes.jpg', SLOT.menuPic)} alt="" />
          <img {...deferred('/images/v2/arch-lips.jpg', SLOT.menuPic)} alt="" />
        </div>
        <div className="menu-foot">
          <span>3333 S Bannock St, Suite 425, Englewood, CO</span>
          <span>(303) 210-7403</span>
          <a href="https://www.instagram.com/lashed.ink/">@lashed.ink</a>
        </div>
      </nav>
      <main id="main" className="wrap" style={{ paddingBottom: "clamp(96px,14vh,160px)" }}>
        <div className="ab">
          <div>
            <h1 className="h1">
              <span className="line">
                <span>Tatiana</span>
              </span>
              <span className="line">
                <span>Herran</span>
              </span>
            </h1>
            <p className="role">Licensed esthetician, permanent makeup and lash artist</p>
          </div>
          <div className="arch portrait" id="portrait">
            <img {...responsive('/images/v2/tati-smile.jpg', SLOT.portraitV2)} alt="Tatiana Herran in her studio" id="tatiImg" />
          </div>
        </div>
        <div className="story">
          <p className="say">Results from natural and subtle to bold and dramatic.</p>
          <div className="txt">
            <p>
              I’m a licensed esthetician specializing in permanent makeup and eyelash extensions in Denver, and I take pride in striving for perfection and making sure every client leaves happy.
            </p>
            <p>
              My passion for the beauty community, and for helping people feel better about themselves through cosmetic enhancements, drives me to be a better artist every day.
            </p>
            <p>
              Book an appointment for a customized experience that enhances your natural beauty and highlights your unique features.
            </p>
            <div className="acts">
              <a className="btn btn-light" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book with Tati</a>
              <a className="btn btn-line" href="/services">See services</a>
            </div>
          </div>
        </div>
        <div className="studio">
          <figure className="a">
            <div className="ph">
              <img {...responsive('/images/v2/tati-gloves.jpg', SLOT.studioV2)} alt="Tati getting ready for a lash appointment in the studio" loading="lazy" />
            </div>
            <figcaption>The studio in Englewood</figcaption>
          </figure>
          <figure className="b">
            <div className="ph">
              <img {...responsive('/images/v2/studio-lash.jpg', SLOT.studioV2)} alt="Close-up of a lash extension set being brushed through" loading="lazy" />
            </div>
            <figcaption>A fresh set of lash extensions</figcaption>
          </figure>
        </div>
        <div className="facts">
          <div>
            <b>The studio</b>
            3333 S Bannock St, Suite 425, Englewood. Private and by appointment only.
          </div>
          <div>
            <b>Consultations</b>
            Every permanent makeup service starts with a free consultation, in person or by phone.
          </div>
          <div>
            <b>Questions</b>
            <a href="/info">Read the FAQ</a>
            {" or "}
            <a href="/contact">send a message</a>
            .
          </div>
        </div>
      </main>
      <footer className="close" id="book">
        <div className="wrap">
          <h2 className="h2">Book an appointment</h2>
          <p className="lead">
            Lash appointments book directly. Permanent makeup starts with a free consultation, so send a message or book one online.
          </p>
          <div className="acts">
            <a className="btn btn-light" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book on Square</a>
            <a className="btn btn-ghost" href="/contact">Send a message</a>
          </div>
          <div className="info">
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
              <a href="https://www.instagram.com/lashed.ink/">Instagram</a>
            </div>
          </div>
        </div>
        <div className="bigword" id="bigword">
          <img src="/assets/v2/wordmark-cream.svg" alt="" width={492} height={114} />
        </div>
        <div className="legal">
          <span>© 2026 Lashed.Ink</span>
          <nav aria-label="Legal" className="legal-l">
            <a href="/info#policies">Policies</a>
            <a href="/info#faq">FAQ</a>
          </nav>
        </div>
      </footer>
      <Runtime page="about" gsap={true} site={true} />
    </>
  );
}
