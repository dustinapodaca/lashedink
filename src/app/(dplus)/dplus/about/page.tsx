import '@/versions/dplus/site.css';
import '@/versions/dplus/styles/about.css';
import type { Metadata } from 'next';
import BodyClass from '@/components/BodyClass';
import Runtime from '@/versions/dplus/Runtime';
import { deferred, responsive, SLOT } from '@/lib/responsive';

// d About: ported from the static prototype (public/d/about.html in the first patch).
export const metadata: Metadata = {
  title: "About Tatiana Herran | Lashed.Ink",
  description: "Tatiana Herran is a licensed esthetician and permanent makeup and lash artist with a private studio in Englewood, Colorado.",
  alternates: { canonical: '/about' },
};

export default function DAboutPage() {
  return (
    <>
      {/* dark page, as v2's About (owner, 2026-12-10) */}
      <BodyClass name="dark" />
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav" id="nav">
        <button className="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="menu">
          <i></i>
          <span>Menu</span>
        </button>
        {" "}
        <a className="nav-logo" href="/" aria-label="Lashed.Ink home">
          <img className="b" src="/assets/d/wordmark-black.svg" alt="" width={492} height={114} />
          <img className="c" src="/assets/d/wordmark-cream.svg" alt="" width={492} height={114} />
        </a>
        {" "}
        <a className="btn btn-ink nav-book" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS" target="_blank" rel="noopener">Book now</a>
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
          <img className="on" {...deferred('/images/d/neon-sign.jpg', SLOT.menuPic)} alt="" />
          <img {...deferred('/images/d/s-volume.jpg', SLOT.menuPic)} alt="" />
          <img {...deferred('/images/d/tati-smile.jpg', SLOT.menuPic)} alt="" />
          <img {...deferred('/images/d/s-classic.jpg', SLOT.menuPic)} alt="" />
          <img {...deferred('/images/d/tati-work.jpg', SLOT.menuPic)} alt="" />
        </div>
        <div className="menu-foot">
          <span>3333 S Bannock St, Suite 425, Englewood, CO</span>
          <a href="tel:+13032107403">(303) 210-7403</a>
          <a href="https://www.instagram.com/lashed.ink/">@lashed.ink</a>
        </div>
      </nav>
      <main id="main" data-bg="dark" style={{ paddingBottom: "clamp(96px,14vh,160px)" }}>
        <div className="w">
          <section className="ab" aria-labelledby="h1">
            <div>
              <h1 className="h1" id="h1">
                Tatiana
                <br />
                Herran
              </h1>
              <div className="rule draw" style={{ marginTop: "40px" }} aria-hidden="true"></div>
              <p className="role">Licensed esthetician, permanent makeup and lash artist</p>
            </div>
            <figure className="portrait" id="portrait">
              <div className="arch">
                <img id="tatiImg" {...responsive('/images/d/tati-smile.jpg', SLOT.portraitV2)} alt="Tatiana Herran in her studio" />
              </div>
            </figure>
          </section>
          <section className="story" aria-label="Tati\u2019s story">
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
                <a className="btn btn-light" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS" target="_blank" rel="noopener">Book with Tati</a>
                <a className="btn btn-line" href="/services">See services</a>
              </div>
            </div>
          </section>
          <section className="studio" aria-label="The studio">
            <figure className="a rise">
              <div className="ph">
                <img {...responsive('/images/d/tati-gloves.jpg', SLOT.studioV2)} alt="Tati getting ready for a lash appointment in the studio" loading="lazy" />
              </div>
              <figcaption>The studio in Englewood</figcaption>
            </figure>
            <figure className="b rise">
              <div className="ph">
                {/* Tati's photo of the studio sign (2026-12-10) */}
                <img {...responsive('/images/d/neon-sign.jpg', SLOT.studioV2)} alt="Pink neon sign in the studio reading This is where the magic happens" loading="lazy" />
              </div>
              <figcaption>The neon sign in the studio</figcaption>
            </figure>
          </section>
          {/* process shots from Instagram (2026-12-07) */}
          <section className="work" aria-labelledby="work-h">
            <h2 className="h3" id="work-h">At work</h2>
            <div className="work-row" tabIndex={0} role="region" aria-label="Photos of Tati at work">
              <figure>
                <div className="ph">
                  <img {...responsive('/images/instagram/lashes/lash-05.jpg', SLOT.work)} alt="Lashes being placed with tweezers over under-eye pads" loading="lazy" />
                </div>
                <figcaption>Lashes placed with tweezers</figcaption>
              </figure>
              <figure>
                <div className="ph">
                  <img {...responsive('/images/instagram/lashes/lash-22.jpg', SLOT.work)} alt="Client resting with eyes closed on under-eye pads during a lash set" loading="lazy" />
                </div>
                <figcaption>Eyes rest closed on pads</figcaption>
              </figure>
              <figure>
                <div className="ph">
                  <img {...responsive('/images/instagram/lashes/lash-08.jpg', SLOT.work)} alt="A fresh lash set brushed through with a spoolie" loading="lazy" />
                </div>
                <figcaption>Brushing through a fresh set</figcaption>
              </figure>
              <figure>
                <div className="ph">
                  <img {...responsive('/images/instagram/brows/brow-15.jpg', SLOT.work)} alt="Brow mapped with string, then the finished brow" loading="lazy" />
                </div>
                <figcaption>Brow mapping, then the finished brow</figcaption>
              </figure>
              <figure>
                <div className="ph">
                  <img {...responsive('/images/instagram/studio/studio-02.jpg', SLOT.work)} alt="A drawn brow beside a permanent makeup machine" loading="lazy" />
                </div>
                <figcaption>A brow sketch and the machine</figcaption>
              </figure>
              <figure>
                <div className="ph">
                  <img {...responsive('/images/instagram/lashes/lash-68.jpg', SLOT.work)} alt="Lid lifted to show volume fans, on an under-eye pad" loading="lazy" />
                </div>
                <figcaption>Checking the fans</figcaption>
              </figure>
              <figure>
                <div className="ph">
                  <img {...responsive('/images/instagram/lashes/lash-69.jpg', SLOT.work)} alt="A lash set from above on under-eye pads" loading="lazy" />
                </div>
                <figcaption>On under-eye pads</figcaption>
              </figure>
              <figure>
                <div className="ph">
                  <img {...responsive('/images/instagram/lashes/lash-70.jpg', SLOT.work)} alt="A lash set on pads, then finished" loading="lazy" />
                </div>
                <figcaption>On pads, then finished</figcaption>
              </figure>
              <figure>
                <div className="ph">
                  <img {...responsive('/images/instagram/lashes/lash-71.jpg', SLOT.work)} alt="Two views of a lash set on under-eye pads" loading="lazy" />
                </div>
                <figcaption>Mid-set on pads</figcaption>
              </figure>
              <figure>
                <div className="ph">
                  <img {...responsive('/images/instagram/lashes/lash-72.jpg', SLOT.work)} alt="Finished lashes from above, then on pads" loading="lazy" />
                </div>
                <figcaption>Finished, then on pads</figcaption>
              </figure>
              <figure>
                <div className="ph">
                  <img {...responsive('/images/instagram/lashes/lash-73.jpg', SLOT.work)} alt="A lash set on pads, then finished" loading="lazy" />
                </div>
                <figcaption>On pads, then finished</figcaption>
              </figure>
              <figure>
                <div className="ph">
                  <img {...responsive('/images/instagram/lashes/lash-74.jpg', SLOT.work)} alt="Two views of a lash set on under-eye pads" loading="lazy" />
                </div>
                <figcaption>Mid-set on pads</figcaption>
              </figure>
              <figure>
                <div className="ph">
                  <img {...responsive('/images/instagram/lashes/lash-75.jpg', SLOT.work)} alt="A lash set on pads, then finished" loading="lazy" />
                </div>
                <figcaption>On pads, then finished</figcaption>
              </figure>
              <figure>
                <div className="ph">
                  <img {...responsive('/images/instagram/lashes/lash-76.jpg', SLOT.work)} alt="Two views of a lash set on under-eye pads" loading="lazy" />
                </div>
                <figcaption>Mid-set on pads</figcaption>
              </figure>
              <figure>
                <div className="ph">
                  <img {...responsive('/images/instagram/lashes/lash-77.jpg', SLOT.work)} alt="Brushing the brow with a spoolie after a lash set" loading="lazy" />
                </div>
                <figcaption>Brushing through</figcaption>
              </figure>
              <figure>
                <div className="ph">
                  <img {...responsive('/images/instagram/lashes/lash-78.jpg', SLOT.work)} alt="A lash set on pads, then finished" loading="lazy" />
                </div>
                <figcaption>On pads, then finished</figcaption>
              </figure>
              <figure>
                <div className="ph">
                  <img {...responsive('/images/instagram/brows/brow-72.jpg', SLOT.work)} alt="Brushing finished brows with a spoolie" loading="lazy" />
                </div>
                <figcaption>Brushing the brows</figcaption>
              </figure>
              <figure>
                <div className="ph">
                  <img {...responsive('/images/instagram/brows/brow-73.jpg', SLOT.work)} alt="Brushing a finished brow with a spoolie" loading="lazy" />
                </div>
                <figcaption>Brushing a brow</figcaption>
              </figure>
              <figure>
                <div className="ph">
                  <img {...responsive('/images/instagram/brows/brow-74.jpg', SLOT.work)} alt="One brow finished, mapped and before" loading="lazy" />
                </div>
                <figcaption>Finished, mapped, before</figcaption>
              </figure>
              <figure>
                <div className="ph">
                  <img {...responsive('/images/instagram/brows/brow-75.jpg', SLOT.work)} alt="Brushing a brow with a pink spoolie" loading="lazy" />
                </div>
                <figcaption>A last brush through</figcaption>
              </figure>
            </div>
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
              <a href="/info#faq">FAQ</a>
            </nav>
          </div>
        </div>
      </footer>
      <Runtime page="about" gsap={true} site={true} />
    </>
  );
}
