import '@/versions/dplus/site.css';
import '@/versions/dplus/styles/index.css';
import type { Metadata } from 'next';
import BodyClass from '@/components/BodyClass';
import Runtime from '@/versions/dplus/Runtime';
import InstagramItems from '@/components/InstagramItems';
import { getInstagramPosts } from '@/lib/instagram';
import { deferred, responsive, SLOT, srcSetUpTo } from '@/lib/responsive';

// dplus Home (2026-12-07): D's home with v2's parts. Desktop service names at v2's size with the
// active description under the sticky photo; on phones, v2's swipeable service cards with photos.
export const metadata: Metadata = {
  title: "Lashed.Ink | Lash extensions and permanent makeup in Englewood, CO",
  description: "Lash extensions, microblading, powder and combo brows and lip blush by Tatiana Herran, licensed esthetician. Private studio in Englewood, Colorado, by appointment only.",
  alternates: { canonical: '/' },
};

// The Instagram strip refreshes from the API at most every 10 minutes.
export const revalidate = 600;

export default async function DHomePage() {
  const posts = await getInstagramPosts();
  return (
    <>
      <BodyClass name="home" />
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
            <a href="/" aria-current="page">Home</a>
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
      <main id="main">
        <section className="hero" id="hero" data-bg="paper" aria-labelledby="h1">
          <div className="hero-top" id="heroTop">
            <h1 id="h1">
              <img className="hero-word" src="/assets/d/wordmark-black.svg" alt="Lashed.Ink" width={492} height={114} />
            </h1>
            <p className="hero-tag">Cosmetic Artistry</p>
            <p className="hero-sub">Lash extensions and permanent makeup in Englewood, Colorado</p>
          </div>
          <div className="arches" id="arches">
            {/* Instagram lash-04, cropped to the brow and eye (no nostril) and flipped (owner, 2026-12-11); --op keeps the eye in the
                narrow phone arch */}
            <figure className="arch l" style={{ "--op": "35% 50%" } as React.CSSProperties}>
              <img {...responsive('/images/picks/hero-brows.jpg', SLOT.arch)} alt="Laminated brow and lash extensions, close-up" />
              <figcaption>Brows</figcaption>
            </figure>
            <figure className="arch c" id="archC" style={{ "--op": "53% 40%" } as React.CSSProperties}>
              <img {...responsive('/images/d/band-mirror.jpg', SLOT.archC)} alt="Tatiana Herran placing lash extensions" />
            </figure>
            <figure className="arch r" style={{ "--op": "20% 50%" } as React.CSSProperties}>
              <img {...responsive('/images/d/s-classic.jpg', SLOT.arch)} alt="Classic lash extensions" />
              <figcaption>Lashes</figcaption>
            </figure>
          </div>
          <div className="hero-media" id="heroMedia" aria-hidden="true">
            <div className="hero-rise" id="heroRise">
              {/* full-resolution photo (2026-12-10): files to 3840w for full-screen desktops; phones stop at 2400w */}
              <picture>
                <source media="(max-width: 860px)" sizes={SLOT.heroDplus} srcSet={srcSetUpTo('/images/d/band-mirror.jpg', 2400)} />
                <img {...responsive('/images/d/band-mirror.jpg', SLOT.heroDplus)} alt="" />
              </picture>
            </div>
            <div className="hero-shade" id="heroShade"></div>
          </div>
          <div className="hero-say" id="heroSay">
            <div className="w">
              <div className="in">
                <h2 className="say-l">Where skilled hands and an eye for detail create beauty that enhances your individuality.</h2>
                <p className="say-l">
                  Lashes, brows and lips by Tatiana Herran, licensed esthetician. Precise work and natural results, by appointment in Englewood, CO.
                </p>
                <div className="acts say-l">
                  <a className="btn btn-light" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS" target="_blank" rel="noopener">Book an appointment</a>
                  <a className="tl" href="#services">See services</a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="say-static" aria-label="About the studio">
          <img {...responsive('/images/d/band-mirror.jpg', SLOT.band)} alt="Tatiana Herran placing lash extensions in her studio" />
          <div className="w">
            <div className="in">
              <h2>Where skilled hands and an eye for detail create beauty that enhances your individuality.</h2>
              <p>
                Lashes, brows and lips by Tatiana Herran, licensed esthetician. Precise work and natural results, by appointment in Englewood, CO.
              </p>
              <div className="acts">
                <a className="btn btn-light" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS" target="_blank" rel="noopener">Book an appointment</a>
                <a className="tl" href="#services">See services</a>
              </div>
            </div>
          </div>
        </section>
        <section className="w res" id="results" data-bg="paper" data-lb-set aria-labelledby="res-h">
          <div className="res-head">
            <h2 className="h2" id="res-h">Natural and subtle to bold and dramatic.</h2>
            <div>
              <p>Real results from the studio. Tap a photo to see it larger.</p>
              <a className="tl" href="/services#results">More before and afters</a>
            </div>
          </div>
          <div className="res-grid">
            <figure className="a rise">
              {/* Tati's lash photo (classiccoverphoto, 2026-12-10) */}
              <button type="button" className="zoom ph" data-lb data-cap="Lash extensions" aria-label="Enlarge: Lash extensions">
                <img {...responsive('/images/d/lash-cover.jpg', SLOT.wide)} alt="Lash extensions, close-up of a brown eye" loading="lazy" />
                {/* option (owner, 2026-12-11), shown by ?lashes=pads (HeadScript): from Tati's emailed photos */}
                <img data-opt="pads" {...responsive('/images/picks/lash-ba-pads.jpg', SLOT.wide)} alt="Lash extensions before and after, eyes closed on pads, then open" loading="lazy" />
              </button>
              <figcaption>Lash extensions</figcaption>
            </figure>
            <div>
              <figure className="b rise">
                <button type="button" className="zoom ph" data-lb data-cap="Brows" aria-label="Enlarge: Brows">
                  <img {...responsive('/images/d/b4.jpg', SLOT.half)} alt="Before and after: Brows" loading="lazy" />
                  {/* options for this photo (owner, 2026-12-11), shown by ?brows= (HeadScript); hidden ones don't load (lazy, display:none) */}
                  <img data-opt="before" {...responsive('/images/instagram/brows/brow-47.jpg', SLOT.half)} alt="Brows before and after, a fuller, darker shape" loading="lazy" />
                  <img data-opt="face" {...responsive('/images/d/s-powder.jpg', SLOT.half)} alt="Powder brows on a client resting with her eyes closed" loading="lazy" />
                  <img data-opt="close" {...responsive('/images/instagram/brows/brow-71.jpg', SLOT.half)} alt="Brow close-up with the eye closed" loading="lazy" />
                  <img data-opt="upward" {...responsive('/images/picks/brows-upward.jpg', SLOT.half)} alt="Brows and lash extensions, close-up of a client looking up" loading="lazy" />
                </button>
                <figcaption>Brows</figcaption>
              </figure>
              <figure className="c rise">
                <button type="button" className="zoom ph" data-lb data-cap="Lip blush" aria-label="Enlarge: Before and after: Lip blush">
                  <img {...responsive('/images/instagram/lips/lip-01.jpg', SLOT.third)} alt="Before and after: Lip blush in red" loading="lazy" />
                </button>
                <figcaption>Lip blush</figcaption>
              </figure>
            </div>
          </div>
        </section>
        <div className="band" data-bg="paper" data-pull=".3" aria-hidden="true">
          <img {...responsive('/images/d/hero-lash.jpg', SLOT.band)} alt="" loading="lazy" />
        </div>
        <section className="svc" id="services" data-bg="sand" aria-labelledby="menu-h">
          <div className="w">
            <div className="svc-head">
              <h2 className="h2" id="menu-h">Lashes, brows and lips</h2>
              <div>
                <p className="lead">
                  Every appointment starts with your features, your skin and the look you want. Permanent makeup begins with a free consultation.
                </p>
                <a className="tl" href="/services">All services, with photos</a>
              </div>
            </div>
            <div className="svc-body">
              <div>
                <div className="grp">
                  <div className="grp-l">
                    <h3>Lashes</h3>
                    <p>Fills within 4 weeks. Come with clean lashes.</p>
                  </div>
                  <ul className="rows">
                    <li>
                      <a href="/services#classic" data-i="0">
                        <span className="n">Classic lashes</span>
                        <span className="d">One extension on each natural lash. The most natural option, in place of mascara.</span>
                      </a>
                    </li>
                    <li>
                      <a href="/services#hybrid" data-i="1">
                        <span className="n">Hybrid lashes</span>
                        <span className="d">Classic lashes mixed with light volume fans for texture and fullness without full drama.</span>
                      </a>
                    </li>
                    <li>
                      <a href="/services#volume" data-i="2">
                        <span className="n">Volume lashes</span>
                        <span className="d">Several fine extensions fanned on each lash. The fullest, fluffiest set.</span>
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="grp">
                  <div className="grp-l">
                    <h3>Brows</h3>
                    <p>
                      Permanent makeup. Starts with a free consultation. First session 2 to 3 hours, touch-up 6 weeks later.
                    </p>
                  </div>
                  <ul className="rows">
                    <li>
                      <a href="/services#microblading" data-i="3">
                        <span className="n">Microblading</span>
                        <span className="d">
                          Fine, hair-like strokes made by hand for the most natural brow. Best for even brow hair and normal to dry skin.
                        </span>
                      </a>
                    </li>
                    <li>
                      <a href="/services#powder" data-i="4">
                        <span className="n">Powder brows</span>
                        <span className="d">
                          Soft shading made with a machine, like brows filled in with makeup. Suits every skin type.
                        </span>
                      </a>
                    </li>
                    <li>
                      <a href="/services#combo" data-i="5">
                        <span className="n">Combo brows</span>
                        <span className="d">
                          Hair strokes at the front, shading through the tail. More strokes keep it natural; more shading adds boldness.
                        </span>
                      </a>
                    </li>
                    <li>
                      <a href="/services#corrections" data-i="6">
                        <span className="n">Corrections</span>
                        <span className="d">
                          Color correction for older permanent makeup. Starts with a free in-person consultation and often takes more than one session.
                        </span>
                      </a>
                    </li>
                    {/* brow tint and lamination is a row under Brows (owner, 2026-12-11; it was its own "Also" group) */}
                    <li>
                      <a href="/services#tint" data-i="7">
                        <span className="n">Brow tint and lamination</span>
                        <span className="d">
                          Not permanent makeup. Tint darkens and defines; lamination sets brow hairs lifted for a fuller look.
                        </span>
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="grp">
                  <div className="grp-l">
                    <h3>Lips</h3>
                    <p>Permanent makeup. Starts with a free consultation.</p>
                  </div>
                  <ul className="rows">
                    <li>
                      <a href="/services#lip-blush" data-i="8">
                        <span className="n">Lip blush</span>
                        <span className="d">
                          Color and definition for your lips, from a soft tint to a saturated, lipstick-inspired look.
                        </span>
                      </a>
                    </li>
                    <li>
                      <a href="/services#lip-neutralization" data-i="9">
                        <span className="n">Lip neutralization</span>
                        <span className="d">Gradually neutralizes dark or uneven pigment on the lips over a few sessions.</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <figure className="svc-pic" aria-hidden="true">
                <div className="arch">
                  <img {...responsive('/images/instagram/lashes/lash-27.jpg', SLOT.svcPic)} alt="" style={{ objectPosition: "55% 50%" }} className="on" loading="lazy" />
                  <img {...responsive('/images/instagram/lashes/lash-07.jpg', SLOT.svcPic)} alt="" style={{ objectPosition: "60% 50%" }} loading="lazy" />
                  <img {...responsive('/images/d/s-volume.jpg', SLOT.svcPic)} alt="" loading="lazy" />
                  <img {...responsive('/images/instagram/brows/brow-18.jpg', SLOT.svcPic)} alt="" style={{ objectPosition: "40% 50%" }} loading="lazy" />
                  <img {...responsive('/images/picks/home-cover-powder.jpg', SLOT.svcPic)} alt="" loading="lazy" />
                  <img {...responsive('/images/instagram/brows/brow-51.jpg', SLOT.svcPic)} alt="" style={{ objectPosition: "60% 50%" }} loading="lazy" />
                  <img {...responsive('/images/instagram/brows/brow-49.jpg', SLOT.svcPic)} alt="" style={{ objectPosition: "60% 50%" }} loading="lazy" />
                  <img {...responsive('/images/d/tati-gloves.jpg', SLOT.svcPic)} alt="" loading="lazy" />
                  <img {...responsive('/images/instagram/lips/lip-04.jpg', SLOT.svcPic)} alt="" loading="lazy" />
                  <img {...responsive('/images/d/s-darklip.jpg', SLOT.svcPic)} alt="" loading="lazy" />
                </div>
                <figcaption id="svcCap">Classic lashes</figcaption>
                <p className="svc-desc" id="svcDesc">One extension on each natural lash. The most natural option, in place of mascara.</p>
              </figure>
            </div>
            {/* v2 part: on phones, swipeable service cards with a photo each (hidden above 860px). Each links to its service on
                the Services page, opened (owner, 2026-12-11; they used to book on Square or go to Contact) */}
            <div className="svc-cards">
              <article className="svc-card">
                <p className="card-grp">Lashes</p>
                <div className="arch">
                  <img {...responsive('/images/instagram/lashes/lash-27.jpg', SLOT.svcCard)} alt="Classic lashes on a brown eye, from the side" style={{ objectPosition: "55% 50%" }} loading="lazy" />
                </div>
                <h3>Classic lashes</h3>
                <p>One extension on each natural lash. The most natural option, in place of mascara.</p>
                <a href="/services#classic">More on classic lashes</a>
              </article>
              <article className="svc-card">
                <p className="card-grp">Lashes</p>
                <div className="arch">
                  <img {...responsive('/images/instagram/lashes/lash-07.jpg', SLOT.svcCard)} alt="Hybrid lashes on a brown eye" style={{ objectPosition: "60% 50%" }} loading="lazy" />
                </div>
                <h3>Hybrid lashes</h3>
                <p>Classic lashes mixed with light volume fans for texture and fullness without full drama.</p>
                <a href="/services#hybrid">More on hybrid lashes</a>
              </article>
              <article className="svc-card">
                <p className="card-grp">Lashes</p>
                <div className="arch">
                  <img {...responsive('/images/d/s-volume.jpg', SLOT.svcCard)} alt="Volume lashes result" loading="lazy" />
                </div>
                <h3>Volume lashes</h3>
                <p>Several fine extensions fanned on each lash. The fullest, fluffiest set.</p>
                <a href="/services#volume">More on volume lashes</a>
              </article>
              <article className="svc-card">
                <p className="card-grp">Brows</p>
                <div className="arch">
                  <img {...responsive('/images/instagram/brows/brow-18.jpg', SLOT.svcCard)} alt="Microblading before and after, eyes open" style={{ objectPosition: "40% 50%" }} loading="lazy" />
                </div>
                <h3>Microblading</h3>
                <p>Fine, hair-like strokes made by hand for the most natural brow. Best for even brow hair and normal to dry skin.</p>
                <a href="/services#microblading">More on microblading</a>
              </article>
              <article className="svc-card">
                <p className="card-grp">Brows</p>
                <div className="arch">
                  <img {...responsive('/images/picks/home-cover-powder.jpg', SLOT.svcCard)} alt="Powder brows, close-up with eyes closed" loading="lazy" />
                </div>
                <h3>Powder brows</h3>
                <p>Soft shading made with a machine, like brows filled in with makeup. Suits every skin type.</p>
                <a href="/services#powder">More on powder brows</a>
              </article>
              <article className="svc-card">
                <p className="card-grp">Brows</p>
                <div className="arch">
                  <img {...responsive('/images/instagram/brows/brow-51.jpg', SLOT.svcCard)} alt="Combo brows before and after" style={{ objectPosition: "60% 50%" }} loading="lazy" />
                </div>
                <h3>Combo brows</h3>
                <p>Hair strokes at the front, shading through the tail. More strokes keep it natural; more shading adds boldness.</p>
                <a href="/services#combo">More on combo brows</a>
              </article>
              <article className="svc-card">
                <p className="card-grp">Brows</p>
                <div className="arch">
                  <img {...responsive('/images/instagram/brows/brow-49.jpg', SLOT.svcCard)} alt="Brow correction before and after: faded old brows, then redone" style={{ objectPosition: "60% 50%" }} loading="lazy" />
                </div>
                <h3>Corrections</h3>
                <p>Color correction for older permanent makeup. Starts with a free in-person consultation and often takes more than one session.</p>
                <a href="/services#corrections">More on corrections</a>
              </article>
              <article className="svc-card">
                <p className="card-grp">Brows</p>
                <div className="arch">
                  <img {...responsive('/images/d/tati-gloves.jpg', SLOT.svcCard)} alt="Tatiana Herran putting on gloves in her studio" loading="lazy" />
                </div>
                <h3>Brow tint and lamination</h3>
                <p>Not permanent makeup. Tint darkens and defines; lamination sets brow hairs lifted for a fuller look.</p>
                <a href="/services#tint">More on brow tint and lamination</a>
              </article>
              <article className="svc-card">
                <p className="card-grp">Lips</p>
                <div className="arch">
                  <img {...responsive('/images/instagram/lips/lip-04.jpg', SLOT.svcCard)} alt="Lip blush before and after" loading="lazy" />
                </div>
                <h3>Lip blush</h3>
                <p>Color and definition for your lips, from a soft tint to a saturated, lipstick-inspired look.</p>
                <a href="/services#lip-blush">More on lip blush</a>
              </article>
              <article className="svc-card">
                <p className="card-grp">Lips</p>
                <div className="arch">
                  <img {...responsive('/images/d/s-darklip.jpg', SLOT.svcCard)} alt="Lip neutralization result" loading="lazy" />
                </div>
                <h3>Lip neutralization</h3>
                <p>Gradually neutralizes dark or uneven pigment on the lips over a few sessions.</p>
                <a href="/services#lip-neutralization">More on lip neutralization</a>
              </article>
            </div>
          </div>
        </section>
        {/* v2's Tatiana section (owner, 2026-12-10): same photo, copy, buttons and layout on desktop and phones */}
        <section className="w tati" id="tati" data-bg="paper" aria-labelledby="tati-h">
          <div className="tati-t">
            <h2 className="h2" id="tati-h">Tatiana Herran</h2>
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
              <a className="btn btn-ink" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS" target="_blank" rel="noopener">Book with Tati</a>
              <a className="btn btn-line" href="/about">More about Tati</a>
            </div>
          </div>
          <figure className="tati-p rise">
            <div className="arch" id="tatiFrame">
              <img id="tatiImg" {...responsive('/images/picks/tati-work.jpg', SLOT.portraitV2)} alt="Tati applying lash extensions in her studio" loading="lazy" />
            </div>
          </figure>
        </section>
        <section className="w words" id="words" data-bg="paper" aria-labelledby="words-h">
          <h2 className="sr" id="words-h">What clients say</h2>
          <div className="q-stage" aria-live="polite">
            <blockquote id="q0">
              <p><span className="qm">“</span>Hands down the best lash artist in Denver!”</p>
              <footer>Rachel S., lash extensions for almost four years</footer>
            </blockquote>
            <blockquote id="q1" aria-hidden="true">
              <p><span className="qm">“</span>I also gained so much knowledge about skin and permanent makeup from Tatiana.”</p>
              <footer>Marissa P., correction</footer>
            </blockquote>
            <blockquote id="q2" aria-hidden="true">
              <p><span className="qm">“</span>My brows have held up for 4+ years.”</p>
              <footer>Deidre H., microblading and lashes</footer>
            </blockquote>
            <blockquote id="q3" aria-hidden="true">
              <p><span className="qm">“</span>Extremely detail oriented, responsive, professional & so sweet.”</p>
              <footer>Summer V.</footer>
            </blockquote>
            <blockquote id="q4" aria-hidden="true">
              <p><span className="qm">“</span>Tatiana is by far the most talented, she’s like an artist.”</p>
              <footer>Heidi S., lash extensions</footer>
            </blockquote>
          </div>
          {/* the rating sits under the quote (2026-12-11); it was at the far right of the controls */}
          <p className="q-rating">
            {/* five rose stars by the rating, which fill in one by one the first time they come into view (owner, 2026-12-11) */}
            <span className="q-score">
              <span className="stars" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <svg key={i} viewBox="0 0 24 24" width="18" height="18" style={{ '--i': i } as React.CSSProperties}>
                    <path className="e" d="M12 2.8l2.85 5.78 6.38.93-4.62 4.5 1.09 6.35L12 17.36l-5.7 3 1.09-6.35-4.62-4.5 6.38-.93z" />
                    <path className="f" d="M12 2.8l2.85 5.78 6.38.93-4.62 4.5 1.09 6.35L12 17.36l-5.7 3 1.09-6.35-4.62-4.5 6.38-.93z" />
                  </svg>
                ))}
              </span>
              Rated 5.0 from 12 Google reviews.
            </span>
            <a className="tl" href="https://www.google.com/maps/place/Lashed+Ink/@39.6557629,-104.9904676,17z/data=!4m8!3m7!1s0x876c7d6b4d0b6541:0x7fdc41c1838006f1!8m2!3d39.6557629!4d-104.9904676!9m1!1b1">Read them all on Google</a>
          </p>
          <div className="q-ctl">
            <button className="ib" id="qPrev" aria-label="Previous review">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button className="ib" id="qNext" aria-label="Next review">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
            <span className="count" id="qCount">1 of 5</span>
          </div>
        </section>
        <section className="ig" id="ig" data-bg="paper" aria-labelledby="ig-h">
          <div className="w ig-head">
            <h2 className="h2 ig-h" id="ig-h">@lashed.ink</h2>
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
              <InstagramItems posts={posts} />
            </div>
          </div>
        </section>
        {/* v2's short version (owner, 2026-12-10); Read the full list opens v2's dialog (below), and is a link to the list on Services without the script */}
        <section className="byb-band" id="before" data-foot-card data-bg="sand" aria-labelledby="byb-h">
          <div className="w bybs">
            <div>
              <h2 className="h2" id="byb-h">Before you book</h2>
              <div className="more">
                <a className="btn btn-line" id="openByb" href="/services#before">Read the full list</a>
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
      </main>
      <footer className="close on-cocoa" data-bg="foot">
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
              <a href="/" aria-current="page">Home</a>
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
            <img id="lbImg" alt="" />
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
      {/* v2's Before you book dialog, copied (owner, 2026-12-10) */}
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
      <Runtime page="index" gsap={true} site={true} />
    </>
  );
}
