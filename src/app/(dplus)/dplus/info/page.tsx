import '@/versions/dplus/site.css';
import '@/versions/dplus/styles/info.css';
import type { Metadata } from 'next';
import BodyClass from '@/components/BodyClass';
import Runtime from '@/versions/dplus/Runtime';
import { deferred, responsive, SLOT } from '@/lib/responsive';

// d Info: ported from the static prototype (public/d/info.html in the first patch).
export const metadata: Metadata = {
  title: "Info, FAQ and policies | Lashed.Ink",
  description: "How to prepare for lash extensions and permanent makeup, answers to common questions, and studio policies for Lashed.Ink in Englewood, CO.",
  alternates: { canonical: '/info' },
};

export default function DInfoPage() {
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
            <a href="/about">About</a>
          </li>
          <li>
            <a href="/info" aria-current="page">Info</a>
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
      <main id="main" data-foot-card data-bg="paper">
        <div className="w ph-head">
          <h1 className="h1">Info</h1>
          <p className="lead">
            How to get ready, what to expect after, and the studio policies. Anything not here, just ask.
          </p>
          <div className="rule draw" aria-hidden="true"></div>
        </div>
        <div className="w info">
          <nav className="toc" aria-label="On this page">
            <a href="#prep">Before your appointment</a>
            <a href="#after">After your appointment</a>
            <a href="#faq">Questions</a>
            <a href="#policies">Policies</a>
            <a href="/contact">Ask Tati</a>
            <figure className="ask">
              <div className="arch">
                <img {...responsive('/images/d/tati-smile.jpg', SLOT.ask)} alt="Tatiana Herran" loading="lazy" />
              </div>
              <figcaption>
                {"Something not covered here? "}
                <a href="/contact">Send Tati a message.</a>
              </figcaption>
            </figure>
          </nav>
          <div>
            <section className="block" id="prep">
              <h2 className="h2">Before your appointment</h2>
              <div className="prep">
                <div>
                  <h3>Lash extensions</h3>
                  <ul className="check">
                    <li>No waterproof eye makeup for 48 hours and no caffeine for 3 hours before.</li>
                    <li>Come with clean lashes.</li>
                    <li>Fills must be within 4 weeks. After that, even by a day, it’s booked as a full set.</li>
                  </ul>
                </div>
                <div>
                  <h3>Permanent makeup</h3>
                  <ul className="check">
                    <li>
                      Every permanent makeup appointment is approved by Tati first, starting with a free consultation in person or by phone.
                    </li>
                    <li>
                      Have previous permanent makeup? Send clear photos with no makeup or filters before booking.
                    </li>
                    <li>Avoid blood thinners for 48 hours and caffeine for 24 hours before.</li>
                  </ul>
                </div>
              </div>
              {/* the studio entrance from Instagram (2026-12-07) */}
              <div className="find">
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/studio/studio-01.jpg', SLOT.small)} alt="The Lashed.Ink studio entrance with the name on the wall" loading="lazy" />
                  </div>
                </figure>
                <div>
                  <h3>Finding the studio</h3>
                  <p>3333 S Bannock St, Suite 425, Englewood. Private and by appointment only.</p>
                  <a className="tl" href="https://www.google.com/maps/dir/?api=1&destination=3333+S+Bannock+St+Suite+425+Englewood+CO">Get directions</a>
                </div>
              </div>
            </section>
            {/* healing, with Tati's labeled before-to-healed brow posts from Instagram (2026-12-07); the words are the FAQ's facts */}
            <section className="block" id="after">
              <h2 className="h2">After your appointment</h2>
              <p className="after-lead">
                Brows look darker and bolder at first, then soften as they heal. They’re fully healed in 4 to 6 weeks, and a touch-up 6 weeks after the first session perfects the color and density.
              </p>
              <div className="heal">
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-19.jpg', SLOT.small)} alt="Brows before, after the first session, 6 weeks healed and after the touch-up" loading="lazy" />
                  </div>
                  <figcaption>Before, first session, 6 weeks healed, touch-up</figcaption>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-20.jpg', SLOT.small)} alt="Brows before, after the first session, 5 weeks healed and after a second session" loading="lazy" />
                  </div>
                  <figcaption>Before, first session, 5 weeks healed, second session</figcaption>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-03.jpg', SLOT.small)} alt="Brows from before to healed, in three steps" loading="lazy" />
                  </div>
                  <figcaption>From before to healed</figcaption>
                </figure>
              </div>
            </section>
            <section className="block" id="faq">
              <h2 className="h2">Questions</h2>
              <details className="qa">
                <summary>
                  <span>How long does permanent makeup last?</span>
                  <span className="pm" aria-hidden="true"></span>
                </summary>
                <p>
                  Usually 1 to 3 years. Pigment fades naturally over time, so a yearly touch-up keeps it looking its best. How long it lasts depends on your skin type and lifestyle.
                </p>
              </details>
              <details className="qa">
                <summary>
                  <span>How often will I need a touch-up?</span>
                  <span className="pm" aria-hidden="true"></span>
                </summary>
                <p>
                  It depends on skin type, pigment, sun exposure, smoking, skin care, iron levels and peels. At each touch-up, Tati checks how your skin held the pigment and adjusts.
                </p>
              </details>
              <details className="qa">
                <summary>
                  <span>Does it hurt?</span>
                  <span className="pm" aria-hidden="true"></span>
                </summary>
                <p>
                  Most clients say it feels no worse than tweezing or threading. A numbing cream is used before and during. Following the pre-care steps closely makes a real difference.
                </p>
              </details>
              <details className="qa">
                <summary>
                  <span>How long does the appointment take?</span>
                  <span className="pm" aria-hidden="true"></span>
                </summary>
                <p>First sessions take 2 to 3 hours. Touch-ups take about 1 to 2 hours.</p>
              </details>
              <details className="qa">
                <summary>
                  <span>What will my brows look like right after?</span>
                  <span className="pm" aria-hidden="true"></span>
                </summary>
                <p>
                  Darker, bolder and warmer than the healed result, sometimes a little red or swollen for up to 48 hours. Light flaking starts around day 3, so don’t pick. Brows are fully healed in 4 to 6 weeks.
                </p>
              </details>
              <details className="qa">
                <summary>
                  <span>How many sessions will I need?</span>
                  <span className="pm" aria-hidden="true"></span>
                </summary>
                <p>
                  At least two: the first session and a perfecting touch-up 6 weeks later, where color and density are adjusted.
                </p>
              </details>
              <details className="qa">
                <summary>
                  <span>How will my lips look right after lip blush?</span>
                  <span className="pm" aria-hidden="true"></span>
                </summary>
                <p>
                  Slightly fuller and darker, like lipstick. Swelling settles and color fades up to 50% within about 4 days, then softens into a natural flush.
                </p>
              </details>
            </section>
            <section className="block" id="policies">
              <h2 className="h2">Policies</h2>
              <ul className="pol">
                <li>
                  <b>Grace period</b>
                  <span>15 minutes. After that the appointment is cancelled and 50% of the service is charged.</span>
                </li>
                <li>
                  <b>Cancelling</b>
                  <span>
                    Cancel or reschedule at least 24 hours ahead. Later cancellations are charged 50% of the service.
                  </span>
                </li>
                <li>
                  <b>No-shows</b>
                  <span>Charged 100%.</span>
                </li>
                <li>
                  <b>Permanent makeup</b>
                  <span>
                    Needs a free consultation first. Previous permanent makeup needs clear photos for approval.
                  </span>
                </li>
                <li>
                  <b>Lash fills</b>
                  <span>Must be within 4 weeks. After 4 weeks it’s a full set.</span>
                </li>
                <li>
                  <b>No refunds</b>
                  <span>
                    Tati invests her time in every appointment and will always work with you on a resolution if you’re not satisfied.
                  </span>
                </li>
              </ul>
            </section>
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
              <a href="/info" aria-current="page">Info</a>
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
      <Runtime page="info" gsap={true} site={true} />
    </>
  );
}
