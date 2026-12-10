import '@/versions/v2/site.css';
import '@/versions/v2/styles/info.css';
import type { Metadata } from 'next';
import BodyClass from '@/components/BodyClass';
import Runtime from '@/versions/v2/Runtime';
import { deferred, responsive, SLOT } from '@/lib/responsive';

// v2 Info: ported from the static prototype (public/v2/info.html in the first patch).
export const metadata: Metadata = {
  title: "Info, FAQ and policies | Lashed.Ink",
  description: "How to prepare for lash extensions and permanent makeup, answers to common questions, and studio policies for Lashed.Ink in Englewood, CO.",
  alternates: { canonical: '/info' },
};

export default function V2InfoPage() {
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
            <a href="/about" data-pic="2">About</a>
          </li>
          <li>
            <a href="/info" data-pic="3" aria-current="page">Info</a>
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
      <main id="main">
        <div className="page-head wrap">
          <h1 className="h1">
            <span className="line">
              <span>Info</span>
            </span>
          </h1>
          <p className="lead">
            How to get ready, what to expect after, and the studio policies. Anything not here, just ask.
          </p>
        </div>
        <div className="wrap info-grid">
          <nav className="toc" aria-label="On this page">
            <a href="#prep">Before your appointment</a>
            <a href="#faq">Questions</a>
            <a href="#policies">Policies</a>
            <a href="/contact">Ask Tati</a>
            <figure className="ask">
              <img {...responsive('/images/v2/tati-smile.jpg', SLOT.ask)} alt="Tatiana Herran" loading="lazy" />
              <figcaption>
                {"Something not covered here? "}
                <a href="/contact">Send Tati a message</a>
                .
              </figcaption>
            </figure>
          </nav>
          <div>
            <section className="block" id="prep">
              <h2>Before your appointment</h2>
              <div className="prep">
                <div>
                  <h3>Lash extensions</h3>
                  <ul>
                    <li>No waterproof eye makeup for 48 hours and no caffeine for 3 hours before.</li>
                    <li>Come with clean lashes.</li>
                    <li>Fills must be within 4 weeks. After that, even by a day, it’s booked as a full set.</li>
                  </ul>
                </div>
                <div>
                  <h3>Permanent makeup</h3>
                  <ul>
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
            </section>
            <section className="block" id="faq">
              <h2>Questions</h2>
              <details className="qa" open>
                <summary>
                  <span>How long does permanent makeup last?</span>
                  <i aria-hidden="true"></i>
                </summary>
                <div className="a">
                  <p>
                    Usually 1 to 3 years. Pigment fades naturally over time, so a yearly touch-up keeps it looking its best. How long it lasts depends on your skin type and lifestyle.
                  </p>
                </div>
              </details>
              <details className="qa">
                <summary>
                  <span>How often will I need a touch-up?</span>
                  <i aria-hidden="true"></i>
                </summary>
                <div className="a">
                  <p>
                    It depends on skin type, pigment, sun exposure, smoking, skin care, iron levels and peels. At each touch-up, Tati checks how your skin held the pigment and adjusts.
                  </p>
                </div>
              </details>
              <details className="qa">
                <summary>
                  <span>Does it hurt?</span>
                  <i aria-hidden="true"></i>
                </summary>
                <div className="a">
                  <p>
                    Most clients say it feels no worse than tweezing or threading. A numbing cream is used before and during. Following the pre-care steps closely makes a real difference.
                  </p>
                </div>
              </details>
              <details className="qa">
                <summary>
                  <span>How long does the appointment take?</span>
                  <i aria-hidden="true"></i>
                </summary>
                <div className="a">
                  <p>First sessions take 2 to 3 hours. Touch-ups take about 1 to 2 hours.</p>
                </div>
              </details>
              <details className="qa">
                <summary>
                  <span>What will my brows look like right after?</span>
                  <i aria-hidden="true"></i>
                </summary>
                <div className="a">
                  <p>
                    Darker, bolder and warmer than the healed result, sometimes a little red or swollen for up to 48 hours. Light flaking starts around day 3, so don’t pick. Brows are fully healed in 4 to 6 weeks.
                  </p>
                </div>
              </details>
              <details className="qa">
                <summary>
                  <span>How many sessions will I need?</span>
                  <i aria-hidden="true"></i>
                </summary>
                <div className="a">
                  <p>
                    At least two: the first session and a perfecting touch-up 6 weeks later, where color and density are adjusted.
                  </p>
                </div>
              </details>
              <details className="qa">
                <summary>
                  <span>How will my lips look right after lip blush?</span>
                  <i aria-hidden="true"></i>
                </summary>
                <div className="a">
                  <p>
                    Slightly fuller and darker, like lipstick. Swelling settles and color fades up to 50% within about 4 days, then softens into a natural flush.
                  </p>
                </div>
              </details>
            </section>
            <section className="block" id="policies">
              <h2>Policies</h2>
              <ul className="pol">
                <li>
                  <strong>Grace period.</strong>
                  {" 15 minutes. After that the appointment is cancelled and 50% of the service is charged."}
                </li>
                <li>
                  <strong>Cancelling.</strong>
                  {" Cancel or reschedule at least 24 hours ahead. Later cancellations are charged 50% of the service."}
                </li>
                <li>
                  <strong>No-shows</strong>
                  {" are charged 100%."}
                </li>
                <li>
                  <strong>Permanent makeup</strong>
                  {" needs a free consultation first. Previous permanent makeup needs clear photos for approval."}
                </li>
                <li>
                  <strong>Lash fills</strong>
                  {" must be within 4 weeks. After 4 weeks it’s a full set."}
                </li>
                <li>
                  <strong>No refunds.</strong>
                  {" Tati invests her time in every appointment and will always work with you on a resolution if you’re not satisfied."}
                </li>
              </ul>
            </section>
          </div>
        </div>
      </main>
      <footer className="close" id="book">
        <div className="wrap">
          <h2 className="h2">Still have a question?</h2>
          <p className="lead">Send a message and Tati will get back to you, or book when you’re ready.</p>
          <div className="acts">
            <a className="btn btn-light" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book on Square</a>
            <a className="btn btn-ghost" href="/contact">Ask Tati</a>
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
      <Runtime page="info" gsap={true} site={true} />
    </>
  );
}
