import '@/versions/ink/site.css';
import '@/versions/ink/styles/index.css';
import type { Metadata } from 'next';
import BodyClass from '@/components/BodyClass';
import Runtime from '@/versions/ink/Runtime';
import InstagramItems from '@/components/InstagramItems';
import { getInstagramPosts } from '@/lib/instagram';

// ink Home (2026-12-07): D+ (D's home with v2's parts) with the Ink edge from src/versions/ink/. Desktop service names at v2's size with the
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
      <main id="main">
        <section className="hero" id="hero" data-thread="Lashed.Ink" aria-labelledby="h1">
          <div className="hero-top" id="heroTop">
            <h1 id="h1">
              <img className="hero-word" src="/assets/d/wordmark-black.svg" alt="Lashed.Ink" width={492} height={114} />
            </h1>
            <p className="hero-tag">Cosmetic Artistry</p>
            <p className="hero-sub">Lash extensions and permanent makeup in Englewood, Colorado</p>
          </div>
          <div className="arches" id="arches">
            <figure className="arch l" style={{ "--op": "50% 30%" } as React.CSSProperties}>
              <img src="/assets/d/arch-brows.jpg" alt="Brows after permanent makeup" />
              <figcaption>Brows</figcaption>
            </figure>
            <figure className="arch c" id="archC" style={{ "--op": "47% 40%" } as React.CSSProperties}>
              <img src="/assets/d/band.jpg" alt="Tatiana Herran placing lash extensions" />
            </figure>
            <figure className="arch r" style={{ "--op": "50% 45%" } as React.CSSProperties}>
              <img src="/assets/d/hero-face.jpg" alt="Client with lash extensions" />
              <figcaption>Lashes</figcaption>
            </figure>
          </div>
          <div className="hero-media" id="heroMedia" aria-hidden="true">
            <img src="/assets/d/band.jpg" alt="" />
            <div className="hero-shade" id="heroShade"></div>
          </div>
          <div className="hero-say" id="heroSay">
            <div className="w">
              <div className="in">
                <h2 className="say-l">Where skilled hands and an eye for detail create beauty that enhances your individuality.</h2>
                <p className="say-l">
                  Lashes, brows and lips by Tatiana Herran, licensed esthetician. Precise work and natural results, by appointment in Englewood.
                </p>
                <div className="acts say-l">
                  <a className="btn btn-cream" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book on Square</a>
                  <a className="tl" href="/contact">Free permanent makeup consultation</a>
                </div>
                <p className="rating say-l">Rated 5.0 on Google from 12 reviews.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="say-static" aria-label="About the studio">
          <img src="/assets/d/band.jpg" alt="Tatiana Herran placing lash extensions in her studio" />
          <div className="w">
            <div className="in">
              <h2>Where skilled hands and an eye for detail create beauty that enhances your individuality.</h2>
              <p>
                Lashes, brows and lips by Tatiana Herran, licensed esthetician. Precise work and natural results, by appointment in Englewood.
              </p>
              <div className="acts">
                <a className="btn btn-cream" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book on Square</a>
                <a className="tl" href="/contact">Free permanent makeup consultation</a>
              </div>
              <p className="rating">Rated 5.0 on Google from 12 reviews.</p>
            </div>
          </div>
        </section>
        <section className="w res" id="results" data-thread="Results" data-lb-set aria-labelledby="res-h">
          <div className="res-head">
            <h2 className="h2" id="res-h">Natural and subtle to bold and dramatic.</h2>
            <div>
              <p>Real results from the studio. Tap a photo to see it larger.</p>
              <a className="tl" href="/services#results">More before and afters</a>
            </div>
          </div>
          <div className="res-grid">
            <figure className="a rise">
              <button type="button" className="zoom ph" data-lb data-cap="Lash extensions" aria-label="Enlarge: Before and after: Lash extensions">
                <img src="/assets/d/ba-lash1.jpg" alt="Before and after: Lash extensions" width={1092} height={1092} loading="lazy" />
              </button>
              <figcaption>Lash extensions</figcaption>
            </figure>
            <div>
              <figure className="b rise">
                <button type="button" className="zoom ph" data-lb data-cap="Brows" aria-label="Enlarge: Before and after: Brows">
                  <img src="/assets/d/ba5.jpg" alt="Before and after: Brows" width={1092} height={1092} loading="lazy" />
                </button>
                <figcaption>Brows</figcaption>
              </figure>
              <figure className="c rise">
                <button type="button" className="zoom ph" data-lb data-cap="Brows" aria-label="Enlarge: Before and after: Brows">
                  <img src="/assets/d/ba3.jpg" alt="Before and after: Brows" width={1092} height={1092} loading="lazy" />
                </button>
                <figcaption>Brows</figcaption>
              </figure>
            </div>
          </div>
        </section>
        <div className="band" data-pull=".3" aria-hidden="true">
          <img src="/assets/d/hero-lash.jpg" alt="" width={1260} height={1575} loading="lazy" />
        </div>
        <section className="svc" id="services" data-thread="Services" aria-labelledby="menu-h">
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
                  </ul>
                </div>
                <div className="grp">
                  <div className="grp-l">
                    <h3>Lips</h3>
                    <p>Permanent makeup. Starts with a free consultation.</p>
                  </div>
                  <ul className="rows">
                    <li>
                      <a href="/services#lip-blush" data-i="7">
                        <span className="n">Lip blush</span>
                        <span className="d">
                          Color and definition for your lips, from a soft tint to a saturated, lipstick-inspired look.
                        </span>
                      </a>
                    </li>
                    <li>
                      <a href="/services#lip-neutralization" data-i="8">
                        <span className="n">Lip neutralization</span>
                        <span className="d">Gradually neutralizes dark or uneven pigment on the lips over a few sessions.</span>
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="grp">
                  <div className="grp-l">
                    <h3>Also</h3>
                    <p>Not permanent makeup.</p>
                  </div>
                  <ul className="rows">
                    <li>
                      <a href="/services#tint" data-i="9">
                        <span className="n">Brow tint and lamination</span>
                        <span className="d">
                          Not permanent makeup. Tint darkens and defines; lamination sets brow hairs lifted for a fuller look.
                        </span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <figure className="svc-pic" aria-hidden="true">
                <div className="arch">
                  <img src="/assets/d/s-classic.jpg" alt="" className="on" loading="lazy" />
                  <img src="/assets/d/s-hybrid-arch.jpg" alt="" loading="lazy" />
                  <img src="/assets/d/s-volume.jpg" alt="" loading="lazy" />
                  <img src="/assets/d/s-microblading.jpg" alt="" loading="lazy" />
                  <img src="/assets/d/s-powder.jpg" alt="" loading="lazy" />
                  <img src="/assets/d/s-combo.jpg" alt="" loading="lazy" />
                  <img src="/assets/d/s-corrections.jpg" alt="" loading="lazy" />
                  <img src="/assets/d/s-lipblush.jpg" alt="" loading="lazy" />
                  <img src="/assets/d/s-darklip.jpg" alt="" loading="lazy" />
                  <img src="/assets/d/tati-gloves.jpg" alt="" loading="lazy" />
                </div>
                <figcaption id="svcCap">Classic lashes</figcaption>
                <p className="svc-desc" id="svcDesc">One extension on each natural lash. The most natural option, in place of mascara.</p>
              </figure>
            </div>
            {/* v2 part: on phones, swipeable service cards with a photo each (hidden above 860px) */}
            <div className="svc-cards">
              <article className="svc-card">
                <p className="card-grp">Lashes</p>
                <div className="arch">
                  <img src="/assets/d/s-classic.jpg" alt="Classic lashes result" loading="lazy" />
                </div>
                <h3>Classic lashes</h3>
                <p>One extension on each natural lash. The most natural option, in place of mascara.</p>
                <a href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book classic lashes</a>
              </article>
              <article className="svc-card">
                <p className="card-grp">Lashes</p>
                <div className="arch">
                  <img src="/assets/d/s-hybrid-arch.jpg" alt="Hybrid lashes result" loading="lazy" />
                </div>
                <h3>Hybrid lashes</h3>
                <p>Classic lashes mixed with light volume fans for texture and fullness without full drama.</p>
                <a href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book hybrid lashes</a>
              </article>
              <article className="svc-card">
                <p className="card-grp">Lashes</p>
                <div className="arch">
                  <img src="/assets/d/s-volume.jpg" alt="Volume lashes result" loading="lazy" />
                </div>
                <h3>Volume lashes</h3>
                <p>Several fine extensions fanned on each lash. The fullest, fluffiest set.</p>
                <a href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book volume lashes</a>
              </article>
              <article className="svc-card">
                <p className="card-grp">Brows</p>
                <div className="arch">
                  <img src="/assets/d/s-microblading.jpg" alt="Microblading result" loading="lazy" />
                </div>
                <h3>Microblading</h3>
                <p>Fine, hair-like strokes made by hand for the most natural brow. Best for even brow hair and normal to dry skin.</p>
                <a href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book microblading</a>
              </article>
              <article className="svc-card">
                <p className="card-grp">Brows</p>
                <div className="arch">
                  <img src="/assets/d/s-powder.jpg" alt="Powder brows result" loading="lazy" />
                </div>
                <h3>Powder brows</h3>
                <p>Soft shading made with a machine, like brows filled in with makeup. Suits every skin type.</p>
                <a href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book powder brows</a>
              </article>
              <article className="svc-card">
                <p className="card-grp">Brows</p>
                <div className="arch">
                  <img src="/assets/d/s-combo.jpg" alt="Combo brows result" loading="lazy" />
                </div>
                <h3>Combo brows</h3>
                <p>Hair strokes at the front, shading through the tail. More strokes keep it natural; more shading adds boldness.</p>
                <a href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book combo brows</a>
              </article>
              <article className="svc-card">
                <p className="card-grp">Brows</p>
                <div className="arch">
                  <img src="/assets/d/s-corrections.jpg" alt="Corrections result" loading="lazy" />
                </div>
                <h3>Corrections</h3>
                <p>Color correction for older permanent makeup. Starts with a free in-person consultation and often takes more than one session.</p>
                <a href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book corrections</a>
              </article>
              <article className="svc-card">
                <p className="card-grp">Lips</p>
                <div className="arch">
                  <img src="/assets/d/s-lipblush.jpg" alt="Lip blush result" loading="lazy" />
                </div>
                <h3>Lip blush</h3>
                <p>Color and definition for your lips, from a soft tint to a saturated, lipstick-inspired look.</p>
                <a href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book lip blush</a>
              </article>
              <article className="svc-card">
                <p className="card-grp">Lips</p>
                <div className="arch">
                  <img src="/assets/d/s-darklip.jpg" alt="Lip neutralization result" loading="lazy" />
                </div>
                <h3>Lip neutralization</h3>
                <p>Gradually neutralizes dark or uneven pigment on the lips over a few sessions.</p>
                <a href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book lip neutralization</a>
              </article>
              <article className="svc-card">
                <p className="card-grp">Also</p>
                <div className="arch">
                  <img src="/assets/d/tati-gloves.jpg" alt="Tatiana Herran putting on gloves in her studio" loading="lazy" />
                </div>
                <h3>Brow tint and lamination</h3>
                <p>Not permanent makeup. Tint darkens and defines; lamination sets brow hairs lifted for a fuller look.</p>
                <a href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book brow tint and lamination</a>
              </article>
            </div>
          </div>
        </section>
        <section className="w tati" id="tati" data-thread="Tati" aria-labelledby="tati-h">
          <div className="tati-t">
            <h2 className="h2" id="tati-h">Tatiana Herran</h2>
            <p className="role">Licensed esthetician, permanent makeup and lash artist</p>
            <p className="say">
              I’m a licensed esthetician specializing in permanent makeup and eyelash extensions in Denver, and I take pride in striving for perfection and making sure every client leaves happy.
            </p>
            <p className="more">
              My passion for the beauty community, and for helping people feel better about themselves through cosmetic enhancements, drives me to be a better artist every day.
            </p>
            <div className="acts">
              <a className="btn btn-ink" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book with Tati</a>
              <a className="tl" href="/about">More about Tati</a>
            </div>
          </div>
          <figure className="tati-p rise">
            <div className="arch">
              <img src="/assets/d/tati-work.jpg" alt="Tatiana Herran at work in her studio" width={1200} height={1500} loading="lazy" />
            </div>
          </figure>
        </section>
        <section className="w words" id="words" data-thread="Clients" aria-labelledby="words-h">
          <h2 className="sr" id="words-h">What clients say</h2>
          <div className="q-stage" aria-live="polite">
            <blockquote id="q0">
              <p>“Tatiana is by far the most talented, she’s like an artist.”</p>
              <footer>Heidi S., lash extensions</footer>
            </blockquote>
            <blockquote id="q1" aria-hidden="true">
              <p>“Hands down the best lash artist in Denver!”</p>
              <footer>Rachel S., lash extensions for almost four years</footer>
            </blockquote>
            <blockquote id="q2" aria-hidden="true">
              <p>“My brows have held up for 4+ years.”</p>
              <footer>Deidre H., microblading and lashes</footer>
            </blockquote>
            <blockquote id="q3" aria-hidden="true">
              <p>“I also gained so much knowledge about skin and permanent makeup from Tatiana.”</p>
              <footer>Marissa P., correction</footer>
            </blockquote>
            <blockquote id="q4" aria-hidden="true">
              <p>“Extremely detail oriented, responsive, professional & so sweet.”</p>
              <footer>Summer V.</footer>
            </blockquote>
          </div>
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
            <p className="stat">
              <span>Rated 5.0 from 12 Google reviews.</span>
              <a className="tl" href="https://www.google.com/maps/place/Lashed+Ink/@39.6557629,-104.9904676,17z/data=!4m8!3m7!1s0x876c7d6b4d0b6541:0x7fdc41c1838006f1!8m2!3d39.6557629!4d-104.9904676!9m1!1b1">Read them all on Google</a>
            </p>
          </div>
        </section>
        <section className="ig" id="ig" data-thread="Instagram" aria-labelledby="ig-h">
          <div className="w ig-head">
            <div>
              <h2 className="h3" id="ig-h">@lashed.ink</h2>
              <p>Updates on its own whenever Tati posts on Instagram.</p>
            </div>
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
              <a className="tl" href="https://www.instagram.com/lashed.ink/">Follow @lashed.ink</a>
            </div>
          </div>
          <div className="ig-track">
            <div className="ig-row" id="igRow">
              <InstagramItems posts={posts} version="ink" />
            </div>
          </div>
        </section>
        <section className="w byb" id="before" data-thread="Before you book" aria-labelledby="byb-h">
          <div className="byb-h">
            <h2 className="h2" id="byb-h">Before you book</h2>
            <p className="lead">A few things to know first. Then booking is one tap.</p>
            <div className="acts">
              <a className="btn btn-ink" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book on Square</a>
              <a className="tl" href="/info">Full FAQ and policies</a>
            </div>
          </div>
          <div className="byb-list">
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
              <ul className="check">
                <li>15-minute grace period, then the appointment is cancelled and 50% is charged.</li>
                <li>
                  Cancel or reschedule at least 24 hours ahead, or 50% is charged. No-shows are charged 100%.
                </li>
                <li>
                  No refunds, but Tati will always work with you to make sure you’re happy with your results.
                </li>
              </ul>
            </div>
            <div className="acts byb-end">
              <a className="btn btn-ink" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS">Book on Square</a>
            </div>
          </div>
        </section>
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
            <img id="lbImg" src="/assets/d/ba-lash1.jpg" alt="" />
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
      <Runtime page="index" gsap={true} site={true} />
    </>
  );
}
