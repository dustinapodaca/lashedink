import '@/versions/v2/site.css';
import '@/versions/v2/styles/services.css';
import type { Metadata } from 'next';
import BodyClass from '@/components/BodyClass';
import Runtime from '@/versions/v2/Runtime';
import { deferred, responsive, SLOT } from '@/lib/responsive';

// v2 Services: ported from the static prototype (public/v2/services.html in the first patch).
export const metadata: Metadata = {
  title: "Services | Lashed.Ink, Englewood CO",
  description: "Classic, hybrid and volume lash extensions, microblading, powder and combo brows, lip blush, lip neutralization and corrections in Englewood, Colorado.",
  alternates: { canonical: '/services' },
};

export default function V2ServicesPage() {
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
            <a href="/services" data-pic="1" aria-current="page">Services</a>
          </li>
          <li>
            <a href="/about" data-pic="2">About</a>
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
      <main id="main">
        <div className="page-head wrap">
          <h1 className="h1">
            <span className="line">
              <span>Services</span>
            </span>
          </h1>
          <p className="lead">
            Where skilled hands and an eye for detail combine to create beauty that enhances your individuality and elevates your confidence.
          </p>
          <nav className="jump" aria-label="Service groups">
            <a href="#lashes">Lash extensions</a>
            <a href="#pmu">Permanent makeup</a>
            <a href="#brows">Brow tint and lamination</a>
            <button className="txt open-byb" type="button" style={{ padding: "0" }}>Before you book</button>
          </nav>
        </div>
        <section className="recent" aria-labelledby="recent-h">
          <div className="wrap recent-head">
            <h2 className="h2" id="recent-h">Recent before and afters</h2>
            <a href="https://www.instagram.com/lashed.ink/">More on Instagram</a>
          </div>
          <div className="recent-row">
            <figure>
              <button type="button" data-lb="0" aria-label="Enlarge before and after 1: Lash extensions">
                <img {...responsive('/images/v2/ba-lash1.jpg', SLOT.beforeAfter)} alt="Before and after: Lash extensions" loading="lazy" />
                <span className="zm" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 3h6v6" />
                    <path d="M9 21H3v-6" />
                    <path d="m21 3-7 7" />
                    <path d="m3 21 7-7" />
                  </svg>
                </span>
              </button>
              <figcaption>Lash extensions</figcaption>
            </figure>
            <figure>
              <button type="button" data-lb="1" aria-label="Enlarge before and after 2: Brows and lashes">
                <img {...responsive('/images/v2/ba4.jpg', SLOT.beforeAfter)} alt="Before and after: Brows and lashes" loading="lazy" />
                <span className="zm" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 3h6v6" />
                    <path d="M9 21H3v-6" />
                    <path d="m21 3-7 7" />
                    <path d="m3 21 7-7" />
                  </svg>
                </span>
              </button>
              <figcaption>Brows and lashes</figcaption>
            </figure>
            <figure>
              <button type="button" data-lb="2" aria-label="Enlarge before and after 3: Brows">
                <img {...responsive('/images/v2/ba1.jpg', SLOT.beforeAfter)} alt="Before and after: Brows" loading="lazy" />
                <span className="zm" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 3h6v6" />
                    <path d="M9 21H3v-6" />
                    <path d="m21 3-7 7" />
                    <path d="m3 21 7-7" />
                  </svg>
                </span>
              </button>
              <figcaption>Brows</figcaption>
            </figure>
            <figure>
              <button type="button" data-lb="3" aria-label="Enlarge before and after 4: Brows">
                <img {...responsive('/images/v2/ba2.jpg', SLOT.beforeAfter)} alt="Before and after: Brows" loading="lazy" />
                <span className="zm" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 3h6v6" />
                    <path d="M9 21H3v-6" />
                    <path d="m21 3-7 7" />
                    <path d="m3 21 7-7" />
                  </svg>
                </span>
              </button>
              <figcaption>Brows</figcaption>
            </figure>
            <figure>
              <button type="button" data-lb="4" aria-label="Enlarge before and after 5: Brows">
                <img {...responsive('/images/v2/ba5.jpg', SLOT.beforeAfter)} alt="Before and after: Brows" loading="lazy" />
                <span className="zm" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 3h6v6" />
                    <path d="M9 21H3v-6" />
                    <path d="m21 3-7 7" />
                    <path d="m3 21 7-7" />
                  </svg>
                </span>
              </button>
              <figcaption>Brows</figcaption>
            </figure>
            <figure>
              <button type="button" data-lb="5" aria-label="Enlarge before and after 6: Brows">
                <img {...responsive('/images/v2/ba3.jpg', SLOT.beforeAfter)} alt="Before and after: Brows" loading="lazy" />
                <span className="zm" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 3h6v6" />
                    <path d="M9 21H3v-6" />
                    <path d="m21 3-7 7" />
                    <path d="m3 21 7-7" />
                  </svg>
                </span>
              </button>
              <figcaption>Brows</figcaption>
            </figure>
            <figure>
              <button type="button" data-lb="6" aria-label="Enlarge before and after 7: Brows">
                <img {...responsive('/images/v2/ba6.jpg', SLOT.beforeAfter)} alt="Before and after: Brows" loading="lazy" />
                <span className="zm" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 3h6v6" />
                    <path d="M9 21H3v-6" />
                    <path d="m21 3-7 7" />
                    <path d="m3 21 7-7" />
                  </svg>
                </span>
              </button>
              <figcaption>Brows</figcaption>
            </figure>
          </div>
        </section>
        <section className="grp" id="lashes" aria-labelledby="lashes-h">
          <div className="wrap grp-head">
            <h2 className="h2" id="lashes-h">Lash extensions</h2>
            <p className="lead">
              Synthetic lashes attached to your natural lashes so they look longer and fuller, shaped to your eyes and the health of your natural lashes.
            </p>
          </div>
          <article className="svc wrap">
            <div className="svc-t">
              <h3>Classic lashes</h3>
              <p>One extension on each natural lash. The most natural option, in place of mascara.</p>
              <dl className="facts">
                <div>
                  <dt>Fills</dt>
                  <dd>Within 4 weeks</dd>
                </div>
                <div>
                  <dt>Before</dt>
                  <dd>Clean lashes, no waterproof makeup</dd>
                </div>
              </dl>
              <div className="acts">
                <a className="btn btn-ink" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book classic lashes</a>
                <button className="txt open-byb" type="button">Before you book</button>
              </div>
            </div>
            <div className="car">
              <div className="arch frame">
                <img {...responsive('/images/v2/s-classic.jpg', SLOT.carousel)} alt="Classic lashes, example 1 of 4" className="on" loading="lazy" />
                <img {...responsive('/images/v2/ba-lash2.jpg', SLOT.carousel)} alt="Classic lashes, example 2 of 4" loading="lazy" />
                <img {...responsive('/images/v2/l1.jpg', SLOT.carousel)} alt="Classic lashes, example 3 of 4" loading="lazy" />
                <img {...responsive('/images/v2/l2.jpg', SLOT.carousel)} alt="Classic lashes, example 4 of 4" loading="lazy" />
              </div>
              <div className="car-ctl">
                <button className="prev" aria-label="Previous photo">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <span className="count" aria-live="polite">1 of 4</span>
                <button className="next" aria-label="Next photo">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </article>
          <article className="svc wrap">
            <div className="svc-t">
              <h3>Hybrid lashes</h3>
              <p>Classic lashes mixed with light volume fans for texture and fullness without full drama.</p>
              <dl className="facts">
                <div>
                  <dt>Fills</dt>
                  <dd>Within 4 weeks</dd>
                </div>
                <div>
                  <dt>Before</dt>
                  <dd>Clean lashes, no waterproof makeup</dd>
                </div>
              </dl>
              <div className="acts">
                <a className="btn btn-ink" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book hybrid lashes</a>
                <button className="txt open-byb" type="button">Before you book</button>
              </div>
            </div>
            <div className="car">
              <div className="arch frame">
                <img {...responsive('/images/v2/s-hybrid.jpg', SLOT.carousel)} alt="Hybrid lashes, example 1 of 4" className="on" loading="lazy" />
                <img {...responsive('/images/v2/ba-lash1.jpg', SLOT.carousel)} alt="Hybrid lashes, example 2 of 4" loading="lazy" />
                <img {...responsive('/images/v2/l3.jpg', SLOT.carousel)} alt="Hybrid lashes, example 3 of 4" loading="lazy" />
                <img {...responsive('/images/v2/l4.jpg', SLOT.carousel)} alt="Hybrid lashes, example 4 of 4" loading="lazy" />
              </div>
              <div className="car-ctl">
                <button className="prev" aria-label="Previous photo">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <span className="count" aria-live="polite">1 of 4</span>
                <button className="next" aria-label="Next photo">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </article>
          <article className="svc wrap">
            <div className="svc-t">
              <h3>Volume lashes</h3>
              <p>Several fine extensions fanned on each lash. The fullest, fluffiest set.</p>
              <dl className="facts">
                <div>
                  <dt>Fills</dt>
                  <dd>Within 4 weeks</dd>
                </div>
                <div>
                  <dt>Before</dt>
                  <dd>Clean lashes, no waterproof makeup</dd>
                </div>
              </dl>
              <div className="acts">
                <a className="btn btn-ink" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book volume lashes</a>
                <button className="txt open-byb" type="button">Before you book</button>
              </div>
            </div>
            <div className="car">
              <div className="arch frame">
                <img {...responsive('/images/v2/s-volume.jpg', SLOT.carousel)} alt="Volume lashes, example 1 of 3" className="on" loading="lazy" />
                <img {...responsive('/images/v2/l5.jpg', SLOT.carousel)} alt="Volume lashes, example 2 of 3" loading="lazy" />
                <img {...responsive('/images/v2/g1.jpg', SLOT.carousel)} alt="Volume lashes, example 3 of 3" loading="lazy" />
              </div>
              <div className="car-ctl">
                <button className="prev" aria-label="Previous photo">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <span className="count" aria-live="polite">1 of 3</span>
                <button className="next" aria-label="Next photo">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </article>
        </section>
        <section className="grp" id="pmu" aria-labelledby="pmu-h">
          <div className="wrap grp-head">
            <h2 className="h2" id="pmu-h">Permanent makeup</h2>
            <p className="lead">
              Pigment placed in the skin for soft, long-lasting results. It lasts from several months to years, depending on the area, your skin and aftercare. Every permanent makeup service starts with a free consultation.
            </p>
          </div>
          <article className="svc wrap">
            <div className="svc-t">
              <h3>Microblading</h3>
              <p>
                Fine, hair-like strokes made by hand for the most natural brow. Best for even brow hair and normal to dry skin.
              </p>
              <dl className="facts">
                <div>
                  <dt>First session</dt>
                  <dd>2 to 3 hours</dd>
                </div>
                <div>
                  <dt>Touch-up</dt>
                  <dd>6 weeks later</dd>
                </div>
                <div>
                  <dt>Starts with</dt>
                  <dd>A free consultation</dd>
                </div>
              </dl>
              <div className="acts">
                <a className="btn btn-ink" href="/contact">Book a free consultation</a>
                <button className="txt open-byb" type="button">Before you book</button>
              </div>
            </div>
            <div className="car">
              <div className="arch frame">
                <img {...responsive('/images/v2/s-microblading.jpg', SLOT.carousel)} alt="Microblading, example 1 of 5" className="on" loading="lazy" />
                <img {...responsive('/images/v2/ba1.jpg', SLOT.carousel)} alt="Microblading, example 2 of 5" loading="lazy" />
                <img {...responsive('/images/v2/ba5.jpg', SLOT.carousel)} alt="Microblading, example 3 of 5" loading="lazy" />
                <img {...responsive('/images/v2/b1.jpg', SLOT.carousel)} alt="Microblading, example 4 of 5" loading="lazy" />
                <img {...responsive('/images/v2/b2.jpg', SLOT.carousel)} alt="Microblading, example 5 of 5" loading="lazy" />
              </div>
              <div className="car-ctl">
                <button className="prev" aria-label="Previous photo">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <span className="count" aria-live="polite">1 of 5</span>
                <button className="next" aria-label="Next photo">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </article>
          <article className="svc wrap">
            <div className="svc-t">
              <h3>Powder brows</h3>
              <p>
                Soft shading made with a machine, like brows filled in with makeup. Suits every skin type.
              </p>
              <dl className="facts">
                <div>
                  <dt>First session</dt>
                  <dd>2 to 3 hours</dd>
                </div>
                <div>
                  <dt>Touch-up</dt>
                  <dd>6 weeks later</dd>
                </div>
                <div>
                  <dt>Starts with</dt>
                  <dd>A free consultation</dd>
                </div>
              </dl>
              <div className="acts">
                <a className="btn btn-ink" href="/contact">Book a free consultation</a>
                <button className="txt open-byb" type="button">Before you book</button>
              </div>
            </div>
            <div className="car">
              <div className="arch frame">
                <img {...responsive('/images/v2/s-powder.jpg', SLOT.carousel)} alt="Powder brows, example 1 of 5" className="on" loading="lazy" />
                <img {...responsive('/images/v2/ba2.jpg', SLOT.carousel)} alt="Powder brows, example 2 of 5" loading="lazy" />
                <img {...responsive('/images/v2/ba6.jpg', SLOT.carousel)} alt="Powder brows, example 3 of 5" loading="lazy" />
                <img {...responsive('/images/v2/b4.jpg', SLOT.carousel)} alt="Powder brows, example 4 of 5" loading="lazy" />
                <img {...responsive('/images/v2/b6.jpg', SLOT.carousel)} alt="Powder brows, example 5 of 5" loading="lazy" />
              </div>
              <div className="car-ctl">
                <button className="prev" aria-label="Previous photo">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <span className="count" aria-live="polite">1 of 5</span>
                <button className="next" aria-label="Next photo">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </article>
          <article className="svc wrap">
            <div className="svc-t">
              <h3>Combo brows</h3>
              <p>
                Hair strokes at the front, shading through the tail. More strokes keep it natural; more shading adds boldness.
              </p>
              <dl className="facts">
                <div>
                  <dt>First session</dt>
                  <dd>2 to 3 hours</dd>
                </div>
                <div>
                  <dt>Touch-up</dt>
                  <dd>6 weeks later</dd>
                </div>
                <div>
                  <dt>Starts with</dt>
                  <dd>A free consultation</dd>
                </div>
              </dl>
              <div className="acts">
                <a className="btn btn-ink" href="/contact">Book a free consultation</a>
                <button className="txt open-byb" type="button">Before you book</button>
              </div>
            </div>
            <div className="car">
              <div className="arch frame">
                <img {...responsive('/images/v2/s-combo.jpg', SLOT.carousel)} alt="Combo brows, example 1 of 5" className="on" loading="lazy" />
                <img {...responsive('/images/v2/ba3.jpg', SLOT.carousel)} alt="Combo brows, example 2 of 5" loading="lazy" />
                <img {...responsive('/images/v2/ba4.jpg', SLOT.carousel)} alt="Combo brows, example 3 of 5" loading="lazy" />
                <img {...responsive('/images/v2/b3.jpg', SLOT.carousel)} alt="Combo brows, example 4 of 5" loading="lazy" />
                <img {...responsive('/images/v2/b5.jpg', SLOT.carousel)} alt="Combo brows, example 5 of 5" loading="lazy" />
              </div>
              <div className="car-ctl">
                <button className="prev" aria-label="Previous photo">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <span className="count" aria-live="polite">1 of 5</span>
                <button className="next" aria-label="Next photo">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </article>
          <article className="svc wrap">
            <div className="svc-t">
              <h3>Lip blush</h3>
              <p>
                Color and definition for your lips, from a soft tint to a saturated, lipstick-inspired look.
              </p>
              <dl className="facts">
                <div>
                  <dt>First session</dt>
                  <dd>2 to 3 hours</dd>
                </div>
                <div>
                  <dt>Touch-up</dt>
                  <dd>6 weeks later</dd>
                </div>
                <div>
                  <dt>Starts with</dt>
                  <dd>A free consultation</dd>
                </div>
              </dl>
              <div className="acts">
                <a className="btn btn-ink" href="/contact">Book a free consultation</a>
                <button className="txt open-byb" type="button">Before you book</button>
              </div>
            </div>
            <div className="car">
              <div className="arch frame">
                <img {...responsive('/images/v2/s-lipblush.jpg', SLOT.carousel)} alt="Lip blush, example 1 of 2" className="on" loading="lazy" />
                <img {...responsive('/images/v2/g2.jpg', SLOT.carousel)} alt="Lip blush, example 2 of 2" loading="lazy" />
              </div>
              <div className="car-ctl">
                <button className="prev" aria-label="Previous photo">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <span className="count" aria-live="polite">1 of 2</span>
                <button className="next" aria-label="Next photo">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </article>
          <article className="svc wrap">
            <div className="svc-t">
              <h3>Lip neutralization</h3>
              <p>Gradually neutralizes dark or uneven pigment on the lips over a few sessions.</p>
              <dl className="facts">
                <div>
                  <dt>First session</dt>
                  <dd>2 to 3 hours</dd>
                </div>
                <div>
                  <dt>Touch-up</dt>
                  <dd>6 weeks later</dd>
                </div>
                <div>
                  <dt>Starts with</dt>
                  <dd>A free consultation</dd>
                </div>
              </dl>
              <div className="acts">
                <a className="btn btn-ink" href="/contact">Book a free consultation</a>
                <button className="txt open-byb" type="button">Before you book</button>
              </div>
            </div>
            <div className="car">
              <div className="arch frame">
                <img {...responsive('/images/v2/s-darklip.jpg', SLOT.carousel)} alt="Lip neutralization, example 1 of 1" className="on" loading="lazy" />
              </div>
            </div>
          </article>
          <article className="svc wrap">
            <div className="svc-t">
              <h3>Corrections</h3>
              <p>
                Color correction for older permanent makeup. Starts with a free in-person consultation and often takes more than one session.
              </p>
              <dl className="facts">
                <div>
                  <dt>First session</dt>
                  <dd>2 to 3 hours</dd>
                </div>
                <div>
                  <dt>Touch-up</dt>
                  <dd>6 weeks later</dd>
                </div>
                <div>
                  <dt>Starts with</dt>
                  <dd>A free consultation</dd>
                </div>
              </dl>
              <div className="acts">
                <a className="btn btn-ink" href="/contact">Book a free consultation</a>
                <button className="txt open-byb" type="button">Before you book</button>
              </div>
            </div>
            <div className="car">
              <div className="arch frame">
                <img {...responsive('/images/v2/s-corrections.jpg', SLOT.carousel)} alt="Corrections, example 1 of 1" className="on" loading="lazy" />
              </div>
            </div>
          </article>
        </section>
        <section className="grp" id="brows" aria-labelledby="brows-h">
          <div className="wrap grp-head">
            <h2 className="h2" id="brows-h">Brow tint and lamination</h2>
            <p className="lead">Not permanent makeup. A quick way to define, darken and shape your natural brows.</p>
          </div>
          <article className="svc wrap">
            <div className="svc-t">
              <h3>Brow tint and lamination</h3>
              <p>
                Tint darkens and defines, lasting up to 2 weeks on skin and 4 on hair. Lamination relaxes brow hairs so they sit lifted, for fuller-looking brows.
              </p>
              <div className="acts">
                <a className="btn btn-ink" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book brow tint and lamination</a>
                <button className="txt open-byb" type="button">Before you book</button>
              </div>
            </div>
            <div className="car">
              <div className="arch frame">
                <img {...responsive('/images/v2/tati-gloves.jpg', SLOT.carousel)} alt="Tati putting on black gloves in her studio" className="on" loading="lazy" style={{ objectPosition: "58% 50%" }} />
              </div>
            </div>
          </article>
        </section>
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
      <dialog id="lb" aria-label="Before and after photo">
        <div className="lb-in">
          <div className="lb-top">
            <span id="lbCap"></span>
            <button className="dlg-x" id="lbX" aria-label="Close">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="lb-img">
            <img id="lbImg" alt="" />
          </div>
          <div className="lb-nav">
            <button id="lbP" aria-label="Previous photo">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button id="lbN" aria-label="Next photo">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </dialog>
      <dialog id="byb" aria-labelledby="bybTitle">
        <div className="dlg-h">
          <h2 id="bybTitle">Before you book</h2>
          <button className="dlg-x" id="closeByb" aria-label="Close">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="dlg-b">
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
                Every permanent makeup appointment is approved by Tati first. Reach out for a free consultation in person or by phone.
              </li>
              <li>
                Have previous permanent makeup? Send clear photos with no makeup or filters before booking.
              </li>
              <li>Avoid blood thinners for 48 hours and caffeine for 24 hours before.</li>
            </ul>
          </div>
          <div>
            <h3>Policies</h3>
            <ul>
              <li>15-minute grace period, then the appointment is cancelled and 50% is charged.</li>
              <li>
                Cancel or reschedule at least 24 hours ahead, or 50% is charged. No-shows are charged 100%.
              </li>
              <li>
                No refunds, but Tati will always work with you to make sure you’re happy with your results.
              </li>
            </ul>
          </div>
        </div>
        <div className="dlg-f">
          <a href="/info">Full FAQ and policies</a>
          <button className="btn btn-ink" id="okByb">I understand</button>
        </div>
      </dialog>
      <Runtime page="services" gsap={true} site={true} />
    </>
  );
}
