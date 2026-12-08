import '@/versions/dplus/site.css';
import '@/versions/dplus/styles/about.css';
import type { Metadata } from 'next';
import BodyClass from '@/components/BodyClass';
import Runtime from '@/versions/dplus/Runtime';

// d About: ported from the static prototype (public/d/about.html in the first patch).
export const metadata: Metadata = {
  title: "About Tatiana Herran | Lashed.Ink",
  description: "Tatiana Herran is a licensed esthetician and permanent makeup and lash artist with a private studio in Englewood, Colorado.",
  alternates: { canonical: '/about' },
};

export default function DAboutPage() {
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
          <img src="/assets/d/wordmark-black.svg" alt="" width={492} height={114} />
        </a>
        {" "}
        <a className="btn btn-ink nav-book" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book now</a>
        {" "}
        <span className="progress" aria-hidden="true"></span>
      </header>
      <nav className="menu" id="menu" aria-label="Site">
        <ul>
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/services">Services</a>
          </li>
          <li>
            <a href="/about" aria-current="page">About</a>
          </li>
          <li>
            <a href="/info">Info</a>
          </li>
          <li>
            <a href="/contact">Contact</a>
          </li>
        </ul>
        <div className="menu-pic arch" aria-hidden="true">
          <img className="on" src="/assets/d/hero-face.jpg" alt="" />
          <img src="/assets/d/arch-brows.jpg" alt="" />
          <img src="/assets/d/tati-smile.jpg" alt="" />
          <img src="/assets/d/s-classic.jpg" alt="" />
          <img src="/assets/d/tati-work.jpg" alt="" />
        </div>
        <div className="menu-foot">
          <span>3333 S Bannock St, Suite 425, Englewood, CO</span>
          <a href="tel:+13032107403">(303) 210-7403</a>
          <a href="https://www.instagram.com/lashed.ink/">@lashed.ink</a>
        </div>
      </nav>
      <div className="thread" aria-hidden="true">
        <span className="fill"></span>
        <span className="dot"></span>
        <span className="lbl"></span>
      </div>
      <main id="main" style={{ paddingBottom: "clamp(96px,14vh,160px)" }}>
        <div className="w">
          <section className="ab" data-thread="Tati" aria-labelledby="h1">
            <div>
              <h1 className="h1" id="h1">
                Tatiana
                <br />
                Herran
              </h1>
              <div className="rule draw" style={{ marginTop: "40px" }} aria-hidden="true"></div>
              <p className="role">Licensed esthetician, permanent makeup and lash artist</p>
            </div>
            <figure className="portrait">
              <div className="arch">
                <img src="/assets/d/tati-smile.jpg" alt="Tatiana Herran in her studio" width={1200} height={1500} />
              </div>
            </figure>
          </section>
          <section className="story" data-thread="Story" aria-label="Tati\u2019s story">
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
                <a className="btn btn-ink" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book with Tati</a>
                <a className="tl" href="/services">See services</a>
              </div>
            </div>
          </section>
          <section className="studio" data-thread="Studio" aria-label="The studio">
            <figure className="a rise">
              <div className="ph">
                <img src="/assets/d/tati-gloves.jpg" alt="Tati getting ready for a lash appointment in the studio" loading="lazy" width={1200} height={960} />
              </div>
              <figcaption>The studio in Englewood</figcaption>
            </figure>
            <figure className="b rise">
              <div className="ph">
                <img src="/assets/d/studio-lash.jpg" alt="Close-up of a lash extension set being brushed through" loading="lazy" width={1260} height={1008} />
              </div>
              <figcaption>A fresh set of lash extensions</figcaption>
            </figure>
          </section>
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
        </div>
      </main>
      <footer className="close on-cocoa" data-thread="Book">
        <div className="w">
          <div className="close-grid">
            <div>
              <h2 className="h2">Book an appointment</h2>
              <p className="lead">
                Lash appointments book directly. Permanent makeup starts with a free consultation, so send a message or book one online.
              </p>
              <div className="acts">
                <a className="btn btn-cream" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book on Square</a>
                <a className="btn btn-line" href="/contact">Send a message</a>
              </div>
            </div>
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
              <a href="/info#faq">FAQ</a>
              <a href="#">Privacy</a>
            </nav>
          </div>
        </div>
      </footer>
      <Runtime page={null} gsap={false} site={true} />
    </>
  );
}
