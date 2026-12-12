import '@/versions/dplus/site.css';
import '@/versions/dplus/styles/contact.css';
import type { Metadata } from 'next';
import BodyClass from '@/components/BodyClass';
import Runtime from '@/versions/dplus/Runtime';
import { deferred, responsive, SLOT } from '@/lib/responsive';

// d Contact: ported from the static prototype (public/d/contact.html in the first patch).
export const metadata: Metadata = {
  title: "Contact Tati | Lashed.Ink, Englewood CO",
  description: "Questions or a free permanent makeup consultation: call, text, email or send Tati a message. Lashed.Ink, Englewood, Colorado, by appointment only.",
  alternates: { canonical: '/contact' },
};

export default function DContactPage() {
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
            <a href="/info">Info</a>
          </li>
          <li>
            <a href="/contact" aria-current="page">Contact</a>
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
      <main id="main" data-foot-card data-bg="sand">
        <div className="w ph-head ph-center">
          <h1 className="h1">Contact me</h1>
          <p className="lead">
            Questions about a service, or ready for a permanent makeup consultation? Send a message and I’ll get back to you soon.
          </p>
          <div className="rule draw" aria-hidden="true"></div>
        </div>
        <div className="panel">
          <aside className="side" aria-label="Other ways to reach Tati">
            <div className="arch">
              <img {...responsive('/images/d/tati-smile.jpg', SLOT.side)} alt="Tatiana Herran" />
            </div>
            <div>
              <h2>Tatiana Herran</h2>
              <p>Licensed esthetician. Private studio, by appointment only.</p>
            </div>
            <ul className="ways">
              <li>
                <a href="tel:+13032107403">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span className="t">
                    <small>Call or text</small>
                    <span className="v">(303) 210-7403</span>
                  </span>
                </a>
              </li>
              {" "}
              <li>
                <a href="mailto:tatiana_herran@live.com">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span className="t">
                    <small>Email</small>
                    <span className="v">tatiana_herran@live.com</span>
                  </span>
                </a>
              </li>
              {" "}
              <li>
                <span className="row">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 10c0 4.99-5.53 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.53 20.19 4 14.99 4 10a8 8 0 0 1 16 0" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span className="t">
                    <small>Studio</small>
                    <span className="v">3333 S Bannock St, Suite 425, Englewood, CO 80110</span>
                  </span>
                </span>
                <div className="studio-pic ph">
                  <img {...responsive('/images/instagram/studio/studio-01.jpg', SLOT.studioDoor)} alt="The Lashed.Ink studio entrance" loading="lazy" />
                </div>
              </li>
              {" "}
              <li>
                <a href="https://www.instagram.com/lashed.ink/">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <path d="M17.5 6.5h.01" />
                  </svg>
                  <span className="t">
                    <small>Instagram</small>
                    <span className="v">@lashed.ink</span>
                  </span>
                </a>
              </li>
            </ul>
            <p className="note">Permanent makeup always starts with a free consultation.</p>
          </aside>
          <div className="main">
            <form id="form" noValidate>
              <div className="form">
                <div className="full">
                  <h2 className="h3">Send a message</h2>
                  <p className="muted" style={{ marginTop: "8px", fontSize: "16px" }}>It goes straight to Tati’s inbox.</p>
                </div>
                <div className="f">
                  <label htmlFor="n">Name</label>
                  <input id="n" name="name" autoComplete="name" required aria-describedby="n-e" />
                  <span className="err" id="n-e" hidden>Please add your name.</span>
                </div>
                <div className="f">
                  <label htmlFor="e">Email</label>
                  <input id="e" name="email" type="email" autoComplete="email" required aria-describedby="e-e" />
                  <span className="err" id="e-e" hidden>Please add an email Tati can reply to.</span>
                </div>
                <div className="f full">
                  <label htmlFor="p">Phone (optional)</label>
                  <input id="p" name="phone" type="tel" autoComplete="tel" />
                </div>
                <fieldset className="f full">
                  <legend>What’s it about?</legend>
                  <div className="chips">
                    <label>
                      <input type="radio" name="service" value="Not sure yet" defaultChecked />
                      <span>Not sure yet</span>
                    </label>
                    <label>
                      <input type="radio" name="service" value="Lash extensions" />
                      <span>Lash extensions</span>
                    </label>
                    <label>
                      <input type="radio" name="service" value="Microblading" />
                      <span>Microblading</span>
                    </label>
                    <label>
                      <input type="radio" name="service" value="Powder brows" />
                      <span>Powder brows</span>
                    </label>
                    <label>
                      <input type="radio" name="service" value="Combo brows" />
                      <span>Combo brows</span>
                    </label>
                    <label>
                      <input type="radio" name="service" value="Lip blush" />
                      <span>Lip blush</span>
                    </label>
                    <label>
                      <input type="radio" name="service" value="Lip neutralization" />
                      <span>Lip neutralization</span>
                    </label>
                    <label>
                      <input type="radio" name="service" value="Correction consultation" />
                      <span>Correction consultation</span>
                    </label>
                    <label>
                      <input type="radio" name="service" value="Brow tint and lamination" />
                      <span>Brow tint and lamination</span>
                    </label>
                  </div>
                </fieldset>
                <div className="pmu" id="pmuMore" hidden>
                  <p className="pmu-note">For permanent makeup, Tati looks at your skin and any previous work first.</p>
                  <fieldset className="f">
                    <legend>Skin type</legend>
                    <div className="chips">
                      <label>
                        <input type="radio" name="skin" value="Normal or dry" />
                        <span>Normal or dry</span>
                      </label>
                      <label>
                        <input type="radio" name="skin" value="Combination or oily" />
                        <span>Combination or oily</span>
                      </label>
                      <label>
                        <input type="radio" name="skin" value="Not sure" defaultChecked />
                        <span>Not sure</span>
                      </label>
                    </div>
                  </fieldset>
                  <div className="f">
                    <span className="sr" id="ph-l">Photos (optional)</span>
                    <label className="drop" htmlFor="ph">
                      <input id="ph" name="photos" type="file" accept="image/*" multiple aria-labelledby="ph-l ph-t" />
                      <span className="t" id="ph-t">Add makeup-free photos (optional)</span>
                      <span className="h" id="phList">Daylight, facing a window: one straight on, one of each side.</span>
                    </label>
                  </div>
                </div>
                <div className="f full">
                  <label htmlFor="m">Message</label>
                  <textarea id="m" name="message" required aria-describedby="m-h m-e" />
                  <span className="hint" id="m-h">Have previous permanent makeup? Mention it, and Tati will ask for photos.</span>
                  <span className="err" id="m-e" hidden>Please write a short message.</span>
                </div>
                <div className="send">
                  <small>Tati replies by email or text.</small>
                  <button className="btn btn-ink" type="submit">Send message</button>
                </div>
                <p className="send-err" id="sendErr" role="alert" hidden>
                  That didn&apos;t send. Please try again, or text Tati at (303) 210-7403.
                </p>
              </div>
            </form>
            <div className="sent" id="sent" hidden tabIndex={-1}>
              <h2 className="h3">Thank you, your message is on its way.</h2>
              <p>
                {"Tati will reply by email or text. To book right away, use "}
                <a href="https://squareup.com/appointments/book/ZD47SF4KTBRZS" target="_blank" rel="noopener">online booking</a>
                .
              </p>
            </div>
          </div>
        </div>
      </main>
      <footer className="close on-cocoa" data-bg="foot">
        <div className="w">
          <div className="close-grid">
            <div className="foot-book">
              <h2 className="h2">Ready to book?</h2>
              <p className="lead">Lash appointments book directly on Square. Permanent makeup starts with a free consultation.</p>
              <div className="acts">
                <a className="btn btn-light" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS" target="_blank" rel="noopener">Book on Square</a>
                <a className="btn btn-line" href="/services">See services</a>
              </div>
            </div>
            <nav className="foot-nav" aria-label="Pages">
              <a href="/">Home</a>
              <a href="/services">Services</a>
              <a href="/about">About</a>
              <a href="/info">Info</a>
              <a href="/contact" aria-current="page">Contact</a>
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
      <Runtime page="contact" gsap={true} site={true} />
    </>
  );
}
