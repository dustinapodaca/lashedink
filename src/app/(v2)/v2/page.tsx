import '@/versions/v2/styles/index.css';
import type { Metadata } from 'next';
import BodyClass from '@/components/BodyClass';
import Runtime from '@/versions/v2/Runtime';
import InstagramItems from '@/components/InstagramItems';
import { getInstagramPosts } from '@/lib/instagram';
import { deferred, responsive, SLOT } from '@/lib/responsive';

// v2 Home: ported from the static prototype (public/v2/index.html in the first patch).
export const metadata: Metadata = {
  title: "Lashed.Ink | Lash extensions and permanent makeup in Englewood, CO",
  description: "Lash extensions, microblading, powder brows and lip blush by Tatiana Herran at Lashed.Ink in Englewood, Colorado. By appointment.",
  alternates: { canonical: '/' },
};

// The Instagram strip refreshes from the API at most every 10 minutes.
export const revalidate = 600;

export default async function V2HomePage() {
  const posts = await getInstagramPosts();
  return (
    <>
      <a className="skip" href="#top">Skip to content</a>
      <header className="nav" id="nav">
        <button className="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="menu">
          <i></i>
          <span>Menu</span>
        </button>
        {" "}
        <a className="nav-logo" id="navLogo" href="#top" aria-label="Lashed.Ink home">
          <img className="b" src="/assets/v2/wordmark-black.svg" alt="" />
          <img className="w" src="/assets/v2/wordmark-cream.svg" alt="" />
        </a>
        {" "}
        <a className="btn btn-ink nav-book" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book now</a>
      </header>
      <nav className="menu" id="menu" aria-label="Site">
        <ul>
          <li>
            <a href="/" data-pic="0" aria-current="page">Home</a>
          </li>
          {" "}
          <li>
            <a href="/services" data-pic="1">Services</a>
          </li>
          {" "}
          <li>
            <a href="/about" data-pic="2">About</a>
          </li>
          {" "}
          <li>
            <a href="/info" data-pic="3">Info</a>
          </li>
          {" "}
          <li>
            <a href="/contact" data-pic="4">Contact</a>
          </li>
        </ul>
        <div className="menu-pic arch" aria-hidden="true">
          <img className="on" {...deferred('/images/v2/hero-face.jpg', SLOT.menuPic)} alt="" />
          <img {...deferred('/images/v2/arch-brows.jpg', SLOT.menuPic)} alt="" />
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
      <main id="top">
        <section className="hero" id="hero" data-bg="paper">
          <div className="hero-top" id="heroTop">
            <h1>
              <img className="hero-word" src="/assets/v2/wordmark-black.svg" alt="Lashed.Ink" width={492} height={114} />
            </h1>
            <p className="hero-tag">Cosmetic Artistry</p>
            <p className="hero-sub">Lash extensions and permanent makeup in Englewood, Colorado</p>
          </div>
          <div className="arches" id="arches">
            <figure className="arch l" style={{ margin: "0" }}>
              <img {...responsive('/images/v2/arch-brows.jpg', SLOT.arch)} alt="Healed powder brows" />
              <figcaption>Brows</figcaption>
            </figure>
            <figure className="arch c" id="archC" style={{ margin: "0" }}>
              <img {...responsive('/images/v2/band-mirror.jpg', SLOT.archC)} alt="Tatiana Herran placing lash extensions" />
            </figure>
            <figure className="arch r" style={{ margin: "0" }}>
              <img {...responsive('/images/v2/hero-face.jpg', SLOT.arch)} alt="Client with lash extensions" style={{ objectPosition: "50% 45%" }} />
              <figcaption>Lashes</figcaption>
            </figure>
          </div>
          <div className="hero-media" id="heroMedia" aria-hidden="true">
            <img {...responsive('/images/v2/band-mirror.jpg', SLOT.heroV2)} alt="" />
            <div className="hero-shade" id="heroShade"></div>
          </div>
          <div className="hero-say" id="heroSay">
            <div className="wrap">
              <h2 className="say-l">Where skilled hands and an eye for detail create beauty that enhances your individuality.</h2>
              <p className="say-l">
                Lashes, brows and lips by Tatiana Herran, licensed esthetician. Precise work and natural results, by appointment in Englewood.
              </p>
              <div className="acts say-l">
                <a className="btn btn-light" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book an appointment</a>
                <a className="txt-link" href="#services">See services</a>
              </div>
            </div>
          </div>
        </section>
        <section className="say-static">
          <img {...responsive('/images/v2/band-mirror.jpg', SLOT.band)} alt="Tatiana Herran placing lash extensions" />
          <div className="wrap">
            <h2 style={{ fontSize: "clamp(34px,4.6vw,66px)", maxWidth: "17ch" }}>Where skilled hands and an eye for detail create beauty that enhances your individuality.</h2>
            <p style={{ maxWidth: "46ch", marginTop: "22px" }}>
              Lashes, brows and lips by Tatiana Herran, licensed esthetician. Precise work and natural results, by appointment in Englewood.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", marginTop: "30px" }}>
              <a className="btn btn-light" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book an appointment</a>
              <a className="txt-link" href="#services">See services</a>
            </div>
          </div>
        </section>
        <section className="blk" id="services" data-bg="paper">
          <div className="wrap">
            <div className="svc-head">
              <h2 className="h2">Lashes, brows and lips</h2>
              <div>
                <p className="lead">
                  Every appointment starts with your features, your skin and the look you want. Permanent makeup begins with a free consultation.
                </p>
                <p style={{ marginTop: "20px" }}>
                  <a className="hit" href="/services">All services, with photos</a>
                </p>
              </div>
            </div>
            <div className="svc-pin" id="svcPin">
              <ul className="svc-list" id="svcList">
                <li className="grp">Lashes</li>
                <li>
                  <button data-i="0" aria-current="true">Classic lashes</button>
                </li>
                <li>
                  <button data-i="1" aria-current="false">Hybrid lashes</button>
                </li>
                <li>
                  <button data-i="2" aria-current="false">Volume lashes</button>
                </li>
                <li className="grp">Brows</li>
                <li>
                  <button data-i="3" aria-current="false">Microblading</button>
                </li>
                <li>
                  <button data-i="4" aria-current="false">Powder brows</button>
                </li>
                <li>
                  <button data-i="5" aria-current="false">Combo brows</button>
                </li>
                <li>
                  <button data-i="6" aria-current="false">Corrections</button>
                </li>
                <li className="grp">Lips</li>
                <li>
                  <button data-i="7" aria-current="false">Lip blush</button>
                </li>
                <li>
                  <button data-i="8" aria-current="false">Lip neutralization</button>
                </li>
                <li className="grp">Also</li>
                <li>
                  <button data-i="9" aria-current="false">Brow tint & lamination</button>
                </li>
              </ul>
              <div className="svc-stage">
                <div className="svc-frame arch" id="svcFrame">
                  <img data-i="0" {...deferred('/images/v2/s-classic.jpg', SLOT.svcFrame)} alt="Classic lashes result by Lashed.Ink" className="on" />
                  <img data-i="1" {...deferred('/images/v2/s-hybrid-arch.jpg', SLOT.svcFrame)} alt="Hybrid lashes result by Lashed.Ink" />
                  <img data-i="2" {...deferred('/images/v2/s-volume.jpg', SLOT.svcFrame)} alt="Volume lashes result by Lashed.Ink" />
                  <img data-i="3" {...deferred('/images/v2/s-microblading.jpg', SLOT.svcFrame)} alt="Microblading result by Lashed.Ink" />
                  <img data-i="4" {...deferred('/images/v2/s-powder.jpg', SLOT.svcFrame)} alt="Powder brows result by Lashed.Ink" />
                  <img data-i="5" {...deferred('/images/v2/s-combo.jpg', SLOT.svcFrame)} alt="Combo brows result by Lashed.Ink" />
                  <img data-i="6" {...deferred('/images/v2/s-corrections.jpg', SLOT.svcFrame)} alt="Corrections result by Lashed.Ink" />
                  <img data-i="7" {...deferred('/images/v2/s-lipblush.jpg', SLOT.svcFrame)} alt="Lip blush result by Lashed.Ink" />
                  <img data-i="8" {...deferred('/images/v2/s-darklip.jpg', SLOT.svcFrame)} alt="Lip neutralization result by Lashed.Ink" />
                  <img data-i="9" {...deferred('/images/v2/tati-gloves.jpg', SLOT.svcFrame)} alt="Tati putting on black gloves in her studio" style={{ objectPosition: "58% 50%" }} />
                </div>
                <div className="svc-info" id="svcInfo" aria-live="polite">
                  <h3>Classic lashes</h3>
                  <p>One extension on each natural lash. The most natural option, in place of mascara.</p>
                  <div className="acts">
                    <a className="btn btn-ink" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book classic lashes</a>
                    <a href="#before">Before you book</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="svc-cards" id="svcCards">
              <article className="svc-card">
                <p className="grp">Lashes</p>
                <div className="arch">
                  <img {...responsive('/images/v2/s-classic.jpg', SLOT.svcCard)} alt="Classic lashes result" loading="lazy" />
                </div>
                <h3>Classic lashes</h3>
                <p>One extension on each natural lash. The most natural option, in place of mascara.</p>
                <a href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book classic lashes</a>
              </article>
              <article className="svc-card">
                <p className="grp">Lashes</p>
                <div className="arch">
                  <img {...responsive('/images/v2/s-hybrid-arch.jpg', SLOT.svcCard)} alt="Hybrid lashes result" loading="lazy" />
                </div>
                <h3>Hybrid lashes</h3>
                <p>Classic lashes mixed with light volume fans for texture and fullness without full drama.</p>
                <a href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book hybrid lashes</a>
              </article>
              <article className="svc-card">
                <p className="grp">Lashes</p>
                <div className="arch">
                  <img {...responsive('/images/v2/s-volume.jpg', SLOT.svcCard)} alt="Volume lashes result" loading="lazy" />
                </div>
                <h3>Volume lashes</h3>
                <p>Several fine extensions fanned on each lash. The fullest, fluffiest set.</p>
                <a href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book volume lashes</a>
              </article>
              <article className="svc-card">
                <p className="grp">Brows</p>
                <div className="arch">
                  <img {...responsive('/images/v2/s-microblading.jpg', SLOT.svcCard)} alt="Microblading result" loading="lazy" />
                </div>
                <h3>Microblading</h3>
                <p>
                  Fine, hair-like strokes made by hand for the most natural brow. Best for even brow hair and normal to dry skin.
                </p>
                <a href="/contact">Book a free consultation</a>
              </article>
              <article className="svc-card">
                <p className="grp">Brows</p>
                <div className="arch">
                  <img {...responsive('/images/v2/s-powder.jpg', SLOT.svcCard)} alt="Powder brows result" loading="lazy" />
                </div>
                <h3>Powder brows</h3>
                <p>
                  Soft shading made with a machine, like brows filled in with makeup. Suits every skin type.
                </p>
                <a href="/contact">Book a free consultation</a>
              </article>
              <article className="svc-card">
                <p className="grp">Brows</p>
                <div className="arch">
                  <img {...responsive('/images/v2/s-combo.jpg', SLOT.svcCard)} alt="Combo brows result" loading="lazy" />
                </div>
                <h3>Combo brows</h3>
                <p>
                  Hair strokes at the front, shading through the tail. More strokes keep it natural; more shading adds boldness.
                </p>
                <a href="/contact">Book a free consultation</a>
              </article>
              <article className="svc-card">
                <p className="grp">Brows</p>
                <div className="arch">
                  <img {...responsive('/images/v2/s-corrections.jpg', SLOT.svcCard)} alt="Corrections result" loading="lazy" />
                </div>
                <h3>Corrections</h3>
                <p>
                  Color correction for older permanent makeup. Starts with a free in-person consultation and often takes more than one session.
                </p>
                <a href="/contact">Book a free consultation</a>
              </article>
              <article className="svc-card">
                <p className="grp">Lips</p>
                <div className="arch">
                  <img {...responsive('/images/v2/s-lipblush.jpg', SLOT.svcCard)} alt="Lip blush result" loading="lazy" />
                </div>
                <h3>Lip blush</h3>
                <p>
                  Color and definition for your lips, from a soft tint to a saturated, lipstick-inspired look.
                </p>
                <a href="/contact">Book a free consultation</a>
              </article>
              <article className="svc-card">
                <p className="grp">Lips</p>
                <div className="arch">
                  <img {...responsive('/images/v2/s-darklip.jpg', SLOT.svcCard)} alt="Lip neutralization result" loading="lazy" />
                </div>
                <h3>Lip neutralization</h3>
                <p>Gradually neutralizes dark or uneven pigment on the lips over a few sessions.</p>
                <a href="/contact">Book a free consultation</a>
              </article>
              <article className="svc-card">
                <p className="grp">Also</p>
                <div className="arch">
                  <img {...responsive('/images/v2/tati-gloves.jpg', SLOT.svcCard)} alt="Tati putting on black gloves in her studio" loading="lazy" style={{ objectPosition: "58% 50%" }} />
                </div>
                <h3>Brow tint & lamination</h3>
                <p>
                  Not permanent makeup. Tint darkens and defines; lamination sets brow hairs lifted for a fuller look.
                </p>
                <a href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book brow tint & lamination</a>
              </article>
            </div>
          </div>
        </section>
        <section className="blk" id="about" data-bg="paper">
          <div className="wrap about">
            <div>
              <h2 className="h2">Tatiana Herran</h2>
              <p className="role">Licensed esthetician, permanent makeup and lash artist</p>
              <div className="txt">
                <p>
                  I’m a licensed esthetician specializing in permanent makeup and eyelash extensions in Denver, and I take pride in striving for perfection and making sure every client leaves happy.
                </p>
                <p>
                  My passion for the beauty community, and for helping people feel better about themselves through cosmetic enhancements, drives me to be a better artist every day. I can deliver results from natural and subtle to bold and dramatic.
                </p>
              </div>
              <div className="acts">
                <a className="btn btn-ink" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book with Tati</a>
                <a className="btn btn-line" href="/about">More about Tati</a>
              </div>
            </div>
            <div className="arch" id="tatiFrame">
              <img id="tatiImg" {...responsive('/images/v2/tati-work.jpg', SLOT.portraitV2)} alt="Tati applying lash extensions in her studio" loading="lazy" />
            </div>
          </div>
        </section>
        <section className="blk static-bg-sand" id="reviews" data-bg="sand" aria-labelledby="rev-h">
          <div className="wrap rev-head">
            <h2 className="h2" id="rev-h">What clients say</h2>
            <div className="rev-ctl">
              <button id="revPrev" aria-label="Previous reviews">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button id="revNext" aria-label="Next reviews">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
          <div className="rev-row" id="revRow" tabIndex={0} role="region" aria-label="Client reviews">
            <article className="rev-card">
              <div>
                <div className="stars" role="img" aria-label="5 out of 5 stars">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                </div>
                <blockquote>“Tatiana is by far the most talented, she’s like an artist.”</blockquote>
              </div>
              <p className="who">
                <b>Heidi S.</b>
                lash extensions
              </p>
            </article>
            <article className="rev-card">
              <div>
                <div className="stars" role="img" aria-label="5 out of 5 stars">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                </div>
                <blockquote>“Hands down the best lash artist in Denver!”</blockquote>
              </div>
              <p className="who">
                <b>Rachel S.</b>
                lash extensions for almost four years
              </p>
            </article>
            <article className="rev-card">
              <div>
                <div className="stars" role="img" aria-label="5 out of 5 stars">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                </div>
                <blockquote>“My brows have held up for 4+ years.”</blockquote>
              </div>
              <p className="who">
                <b>Deidre H.</b>
                microblading and lashes
              </p>
            </article>
            <article className="rev-card">
              <div>
                <div className="stars" role="img" aria-label="5 out of 5 stars">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                </div>
                <blockquote>“I also gained so much knowledge about skin and permanent makeup from Tatiana.”</blockquote>
              </div>
              <p className="who">
                <b>Marissa P.</b>
                correction
              </p>
            </article>
            <article className="rev-card">
              <div>
                <div className="stars" role="img" aria-label="5 out of 5 stars">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                  </svg>
                </div>
                <blockquote>“Extremely detail oriented, responsive, professional & so sweet.”</blockquote>
              </div>
              <p className="who">
                <b>Summer V.</b>
                Google review
              </p>
            </article>
          </div>
          <div className="wrap rev-stats">
            <div>
              <b>5.0</b>
              Google rating
            </div>
            <div>
              <b>12</b>
              Google reviews
            </div>
            <a href="https://www.google.com/maps/place/Lashed+Ink/@39.6557629,-104.9904676,17z/data=!4m8!3m7!1s0x876c7d6b4d0b6541:0x7fdc41c1838006f1!8m2!3d39.6557629!4d-104.9904676!9m1!1b1">Read them all on Google</a>
          </div>
        </section>
        <section className="blk static-bg-sand" id="before" data-bg="sand">
          <div className="wrap byb">
            <div>
              <h2 className="h2">Before you book</h2>
              <div className="more" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 28px" }}>
                <button className="btn btn-line" id="openByb">Read the full list</button>
                <a href="/info">FAQ and policies</a>
              </div>
            </div>
            <dl>
              <div>
                <dt>Lash extensions</dt>
                <dd>
                  Come with clean lashes and no waterproof makeup for 48 hours. Fills must be within 4 weeks; after that it’s booked as a full set.
                </dd>
              </div>
              <div>
                <dt>Permanent makeup</dt>
                <dd>
                  Every permanent makeup appointment is approved by Tati first, starting with a free consultation in person or by phone. Have older permanent makeup? Send clear photos with no makeup or filters before booking.
                </dd>
              </div>
              <div>
                <dt>Timing</dt>
                <dd>
                  There’s a 15-minute grace period. Cancel or reschedule at least 24 hours ahead to avoid a 50% charge; no-shows are charged in full.
                </dd>
              </div>
            </dl>
          </div>
        </section>
        <section className="blk" id="ig" data-bg="paper" style={{ paddingBottom: "clamp(40px,8vh,80px)" }}>
          <div className="wrap ig-head">
            <h2 className="h2">@lashed.ink</h2>
            <div className="ig-acts">
              <button className="ib ig-pause" id="igPause" type="button" hidden>
                <span className="sr" id="igPauseL">Pause the moving photos</span>
                <span className="i-pause">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </svg>
                </span>
                <span className="i-play" hidden>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d="M7 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L8.5 4.64A1 1 0 0 0 7 5.5z" />
                  </svg>
                </span>
              </button>
              <a className="btn btn-line" href="https://www.instagram.com/lashed.ink/">Follow @lashed.ink</a>
            </div>
          </div>
          <div className="ig-track">
            <div className="ig-row" id="igRow">
              <InstagramItems posts={posts} version="v2" />
            </div>
          </div>
        </section>
        <section className="close" id="book" data-bg="cocoa">
          <div className="wrap">
            <h2 className="h2">Book an appointment</h2>
            <p className="lead" style={{ marginTop: "22px" }}>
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
        </section>
      </main>
      <dialog id="byb" aria-labelledby="bybTitle">
        <div className="dlg-h">
          <h2 id="bybTitle">Before you book</h2>
          <button className="dlg-x" id="closeByb" aria-label="Close">×</button>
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
          <button className="btn btn-ink" id="okByb">I understand</button>
        </div>
      </dialog>
      <Runtime page="index" gsap={true} site={false} />
    </>
  );
}
