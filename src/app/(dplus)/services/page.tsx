import '@/versions/dplus/site.css';
import '@/versions/dplus/styles/services.css';
import type { Metadata } from 'next';
import { pageMeta } from '@/seo/meta';
import JsonLd from '@/components/JsonLd';
import BodyClass from '@/components/BodyClass';
import Runtime from '@/versions/dplus/Runtime';
import { deferred, responsive, SLOT } from '@/lib/responsive';

// d Services: ported from the static prototype (public/d/services.html in the first patch).
export const metadata: Metadata = pageMeta('/services');

export default function DServicesPage() {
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
          <img className="b" src="/assets/d/wordmark-black.svg" alt="Lashed.Ink" width={492} height={114} />
          <img className="c" src="/assets/d/wordmark-cream.svg" alt="Lashed.Ink" width={492} height={114} />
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
            <a href="/services" aria-current="page">Services</a>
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
          <img className="on" {...deferred('/images/d/neon-sign.jpg', SLOT.menuPic)} alt="Pink neon sign in the studio reading This is where the magic happens" />
          <img {...deferred('/images/d/s-volume.jpg', SLOT.menuPic)} alt="Volume lashes, one green eye close up" />
          <img {...deferred('/images/d/tati-smile.jpg', SLOT.menuPic)} alt="Tatiana Herran in her studio" />
          <img {...deferred('/images/d/s-classic.jpg', SLOT.menuPic)} alt="Classic lash extensions, one eye close up" />
          <img {...deferred('/images/d/tati-work.jpg', SLOT.menuPic)} alt="Tatiana Herran placing lash extensions on a client" />
        </div>
        <div className="menu-foot">
          <span>3333 S Bannock St, Suite 425, Englewood, CO</span>
          <a href="tel:+13032107403">(303) 210-7403</a>
          <a href="https://www.instagram.com/lashed.ink/">@lashed.ink</a>
        </div>
      </nav>
      <main id="main" data-foot-card>
        {/* the groups as a list beside the title (owner, 2026-12-11; they were a row of underlined links, which left
            the right half empty on desktop). Brow tint and lamination isn't listed; it's under Brows */}
        <div className="w ph-head" data-bg="paper">
          <h1 className="h1">Services</h1>
          <p className="lead">
            Where skilled hands and an eye for detail combine to create beauty that enhances your individuality and elevates your confidence.
          </p>
          <nav className="jump" aria-label="Service groups">
            <a className="tl" href="#lashes">Lash extensions</a>
            <a className="tl" href="#brows">Brows</a>
            <a className="tl" href="#lips">Lips</a>
            <a className="tl" href="#before">Before you book</a>
          </nav>
        </div>
        <section className="w sgrp" id="lashes" data-bg="paper" data-one aria-labelledby="lashes-h">
          <div className="sgrp-head">
            <h2 className="h2" id="lashes-h">Lash extensions</h2>
            <div>
              <p>
                Synthetic lashes attached to your natural lashes so they look longer and fuller, shaped to your eyes and the health of your natural lashes.
              </p>
              <span className="fact">Fills within 4 weeks. Before: clean lashes, no waterproof makeup.</span>
            </div>
          </div>
          <details className="item" id="classic" open>
            <summary>
              <span className="n">Classic lashes</span>
              <span className="d">One extension on each natural lash. The most natural option, in place of mascara.</span>
              <span className="pm" aria-hidden="true"></span>
            </summary>
            <div className="item-b">
              <div className="strip" tabIndex={0} role="region" aria-label="Classic lashes photos">
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/lash-cover.jpg', SLOT.strip)} alt="Classic lashes, one eye close up" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-27.jpg', SLOT.strip)} alt="Classic lashes, side view of the lash line" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/s-classic.jpg', SLOT.strip)} alt="Classic lashes, one eye close up, masked client" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/l1.jpg', SLOT.strip)} alt="Classic lashes on a client lying back" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-26.jpg', SLOT.strip)} alt="Classic lashes with color at the outer corner" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/classic-1.jpg', SLOT.strip)} alt="Classic lashes before and after, brown eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/classic-2.jpg', SLOT.strip)} alt="Classic lashes before and after, from the side" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/classic-3.jpg', SLOT.strip)} alt="Classic lashes on brown eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/ba-lash2.jpg', SLOT.strip)} alt="Classic lashes, one eye close up" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/l2.jpg', SLOT.strip)} alt="Classic lashes, both eyes seen from above" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-47.jpg', SLOT.strip)} alt="Classic lashes before and after on mature skin" loading="lazy" />
                  </div>
                </figure>
              </div>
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
              <div className="acts item-acts">
                <a className="btn btn-ink" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS" target="_blank" rel="noopener">Book classic lashes</a>
                <a className="tl" href="#before">Before you book</a>
              </div>
            </div>
          </details>
          <details className="item" id="hybrid">
            <summary>
              <span className="n">Hybrid lashes</span>
              <span className="d">Classic lashes mixed with light volume fans for texture and fullness without full drama.</span>
              <span className="pm" aria-hidden="true"></span>
            </summary>
            <div className="item-b">
              <div className="strip" tabIndex={0} role="region" aria-label="Hybrid lashes photos">
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/hybrid-cover.jpg', SLOT.strip)} alt="Hybrid lashes, one eye close up" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-07.jpg', SLOT.strip)} alt="Hybrid lashes on a brown eye" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-20.jpg', SLOT.strip)} alt="Wispy hybrid lashes on a brown eye" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-23.jpg', SLOT.strip)} alt="Hybrid lashes on a green eye" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-58.jpg', SLOT.strip)} alt="Hybrid lashes on blue eyes, both eyes at an angle" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/hybrid-1.jpg', SLOT.strip)} alt="Hybrid lashes on green eyes, three views" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/hybrid-2.jpg', SLOT.strip)} alt="Hybrid lashes before and after, both eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/hybrid-3.jpg', SLOT.strip)} alt="Hybrid lashes before and after, from above" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/s-hybrid.jpg', SLOT.strip)} alt="Hybrid lashes, one eye from three angles" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/ba-lash1.jpg', SLOT.strip)} alt="Hybrid lashes, before and after, both eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/l3.jpg', SLOT.strip)} alt="Hybrid lashes, side and front views" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/l4.jpg', SLOT.strip)} alt="Hybrid lashes, before and after, both eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-02.jpg', SLOT.strip)} alt="Hybrid lashes, one eye from the side" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-29.jpg', SLOT.strip)} alt="Hybrid lashes, one eye" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/hybrid-4.jpg', SLOT.strip)} alt="Hybrid lashes before and after, brown eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-06.jpg', SLOT.strip)} alt="Hybrid lashes, three views of both eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-17.jpg', SLOT.strip)} alt="Hybrid lashes, three views of both eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-34.jpg', SLOT.strip)} alt="Hybrid lashes before and after, both eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-39.jpg', SLOT.strip)} alt="Hybrid lashes before and after, both eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-41.jpg', SLOT.strip)} alt="Hybrid lashes before and after, both eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-48.jpg', SLOT.strip)} alt="Hybrid lashes on blue eyes, before to after in three views" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-59.jpg', SLOT.strip)} alt="Hybrid lashes, one eye close up" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-67.jpg', SLOT.strip)} alt="Hybrid lashes from the side, with the brow" loading="lazy" />
                  </div>
                </figure>
              </div>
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
              <div className="acts item-acts">
                <a className="btn btn-ink" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS" target="_blank" rel="noopener">Book hybrid lashes</a>
                <a className="tl" href="#before">Before you book</a>
              </div>
            </div>
          </details>
          <details className="item" id="volume">
            <summary>
              <span className="n">Volume lashes</span>
              <span className="d">Several fine extensions fanned on each lash. The fullest, fluffiest set.</span>
              <span className="pm" aria-hidden="true"></span>
            </summary>
            <div className="item-b">
              <div className="strip" tabIndex={0} role="region" aria-label="Volume lashes photos">
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/s-volume.jpg', SLOT.strip)} alt="Volume lashes, one green eye close up" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-21.jpg', SLOT.strip)} alt="Volume lashes, one eye" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-30.jpg', SLOT.strip)} alt="Volume lashes on a blue eye" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-24.jpg', SLOT.strip)} alt="Volume lashes, one eye" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/volume-1.jpg', SLOT.strip)} alt="Volume lashes before and after on green eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/volume-2.jpg', SLOT.strip)} alt="Volume lashes before and after, full face" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/l5.jpg', SLOT.strip)} alt="Volume lashes, before and after, full face" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/g1.jpg', SLOT.strip)} alt="Volume lashes and brows, masked client from above" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-01.jpg', SLOT.strip)} alt="Wispy volume lashes on a green eye" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-03.jpg', SLOT.strip)} alt="Soft volume lashes on a green eye" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-18.jpg', SLOT.strip)} alt="Dramatic dark volume lashes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-13.jpg', SLOT.strip)} alt="Dramatic dark volume lashes, two views" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-25.jpg', SLOT.strip)} alt="Dense volume lashes, two views" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-19.jpg', SLOT.strip)} alt="Close-up of volume fans on a closed eye" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-09.jpg', SLOT.strip)} alt="Volume lashes with blue color accents" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-12.jpg', SLOT.strip)} alt="Volume lashes on both eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-11.jpg', SLOT.strip)} alt="Volume lashes before and after, both eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-15.jpg', SLOT.strip)} alt="Volume lashes, three views of both eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-32.jpg', SLOT.strip)} alt="Volume lashes before and after, both eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-33.jpg', SLOT.strip)} alt="Dramatic volume lashes before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-35.jpg', SLOT.strip)} alt="Volume lashes before and after, both eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-36.jpg', SLOT.strip)} alt="Volume lashes before and after, both eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-38.jpg', SLOT.strip)} alt="Volume lashes before and after, both eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-43.jpg', SLOT.strip)} alt="Volume lashes before and after on brown eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-45.jpg', SLOT.strip)} alt="Volume lashes before and after, from the side" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-49.jpg', SLOT.strip)} alt="Volume lashes before and after, eyes closed and open" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-50.jpg', SLOT.strip)} alt="Volume lashes on blue eyes, from above" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-53.jpg', SLOT.strip)} alt="Dramatic volume lashes from the side" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-55.jpg', SLOT.strip)} alt="Dense volume lashes on a closed eye, from the side" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-56.jpg', SLOT.strip)} alt="Volume lashes, three views of both eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-57.jpg', SLOT.strip)} alt="Dramatic volume lashes on green eyes, two views" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-60.jpg', SLOT.strip)} alt="Volume lashes on green eyes from the side, two views" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-62.jpg', SLOT.strip)} alt="Volume lashes from above with eyes closed, two views" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-63.jpg', SLOT.strip)} alt="Volume lashes close up from the side, two views" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-64.jpg', SLOT.strip)} alt="Volume lashes on a closed eye, from the side" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-65.jpg', SLOT.strip)} alt="Volume lashes on a closed eye, close up" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lashes/lash-66.jpg', SLOT.strip)} alt="Dense volume lashes on a closed eye, from the side" loading="lazy" />
                  </div>
                </figure>
              </div>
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
              <div className="acts item-acts">
                <a className="btn btn-ink" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS" target="_blank" rel="noopener">Book volume lashes</a>
                <a className="tl" href="#before">Before you book</a>
              </div>
            </div>
          </details>
        </section>
        <section className="w sgrp" id="brows" data-bg="paper" data-one aria-labelledby="brows-h">
          <div className="sgrp-head">
            <h2 className="h2" id="brows-h">Brows</h2>
            <div>
              <p>
                Pigment placed in the skin for soft, long-lasting results. It lasts from several months to years, depending on the area, your skin and aftercare. Every permanent makeup service starts with a free consultation.
              </p>
              <span className="fact">First session 2 to 3 hours. Touch-up 6 weeks later.</span>
            </div>
          </div>
          <details className="item" id="microblading">
            <summary>
              <span className="n">Microblading</span>
              <span className="d">
                Fine, hair-like strokes made by hand for the most natural brow. Best for even brow hair and normal to dry skin.
              </span>
              <span className="pm" aria-hidden="true"></span>
            </summary>
            <div className="item-b">
              <div className="strip" tabIndex={0} role="region" aria-label="Microblading photos">
                {/* Brows sorted by technique from the after half, rechecked blind (docs/photo-sort-check.md, 2026-12-11): Claude's
                    guesses for Tati to confirm. Every row leads with its four most attractive shots (owner, 2026-12-11).
                    Tati's emailed photos (images/tati, owner 2026-12-11) follow her own email labels: her 2024 cover photo for a
                    row goes first, the rest after the top four, strongest first */}
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/microblading-cover.jpg', SLOT.strip)} alt="Microblading before and after, full face" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-18.jpg', SLOT.strip)} alt="Brows before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-06.jpg', SLOT.strip)} alt="Brows before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-48.jpg', SLOT.strip)} alt="Brows before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-17.jpg', SLOT.strip)} alt="Brows before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/microblading-1.jpg', SLOT.strip)} alt="Microblading before and after, fine hair strokes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/microblading-2.jpg', SLOT.strip)} alt="Microblading before and after, soft hair strokes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/microblading-3.jpg', SLOT.strip)} alt="Microblading before and after, eyes open" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/microblading-4.jpg', SLOT.strip)} alt="Microblading before and after on blue eyes" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-01.jpg', SLOT.strip)} alt="Brows before and after, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-05.jpg', SLOT.strip)} alt="Brows before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-26.jpg', SLOT.strip)} alt="Brows before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-21.jpg', SLOT.strip)} alt="Brows before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-29.jpg', SLOT.strip)} alt="Brows before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-42.jpg', SLOT.strip)} alt="Brows before and after, from the side" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/microblading-5.jpg', SLOT.strip)} alt="Microblading before and after on a man" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-38.jpg', SLOT.strip)} alt="Brows before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-34.jpg', SLOT.strip)} alt="One brow before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-23.jpg', SLOT.strip)} alt="Brows before and after on mature skin" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-52.jpg', SLOT.strip)} alt="One brow before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-24.jpg', SLOT.strip)} alt="Brows before and after, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-46.jpg', SLOT.strip)} alt="Brows before and after, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-61.jpg', SLOT.strip)} alt="Brows before and after, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-64.jpg', SLOT.strip)} alt="One brow before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-59.jpg', SLOT.strip)} alt="Brows before and after, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-65.jpg', SLOT.strip)} alt="Brows before and after, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-32.jpg', SLOT.strip)} alt="One brow before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-22.jpg', SLOT.strip)} alt="Brows before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-11.jpg', SLOT.strip)} alt="Brows before and after on mature skin" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-54.jpg', SLOT.strip)} alt="Brows before and after on mature skin" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-25.jpg', SLOT.strip)} alt="Brows before and after, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-37.jpg', SLOT.strip)} alt="Brows before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-12.jpg', SLOT.strip)} alt="One brow in three stages" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-07.jpg', SLOT.strip)} alt="Brows before and after, three stages" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-62.jpg', SLOT.strip)} alt="Brows before and after, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/s-microblading.jpg', SLOT.strip)} alt="Microblading, before and after, both brows" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/ba5.jpg', SLOT.strip)} alt="Microblading, before and after, full face" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/ba2.jpg', SLOT.strip)} alt="Microblading on an older client, before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/b6.jpg', SLOT.strip)} alt="Microblading, before and after, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/ba3.jpg', SLOT.strip)} alt="Microblading, before and after, full face" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/b5.jpg', SLOT.strip)} alt="Microblading, before and after, both brows" loading="lazy" />
                  </div>
                </figure>
              </div>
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
              <div className="acts item-acts">
                <a className="btn btn-ink" href="/contact?service=microblading">Book a free consultation</a>
                <a className="tl" href="#before">Before you book</a>
              </div>
            </div>
          </details>
          <details className="item" id="powder">
            <summary>
              <span className="n">Powder brows</span>
              <span className="d">
                Soft shading made with a machine, like brows filled in with makeup. Suits every skin type.
              </span>
              <span className="pm" aria-hidden="true"></span>
            </summary>
            <div className="item-b">
              <div className="strip" tabIndex={0} role="region" aria-label="Powder brows photos">
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/powder-cover.jpg', SLOT.strip)} alt="Powder brows before and after, full face" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/s-powder.jpg', SLOT.strip)} alt="Powder brows on a client with eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-47.jpg', SLOT.strip)} alt="Brows before and after, bold shape" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-10.jpg', SLOT.strip)} alt="Brows before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-08.jpg', SLOT.strip)} alt="Brows before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/powder-1.jpg', SLOT.strip)} alt="Powder brows before and after, looking up" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/powder-2.jpg', SLOT.strip)} alt="Powder brows before and after, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/powder-3.jpg', SLOT.strip)} alt="Powder brows before and after, close up" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/powder-4.jpg', SLOT.strip)} alt="Powder brows, two views, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-40.jpg', SLOT.strip)} alt="Brows before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-16.jpg', SLOT.strip)} alt="One brow before and after" loading="lazy" />
                  </div>
                </figure>
              </div>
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
              <div className="acts item-acts">
                <a className="btn btn-ink" href="/contact?service=powder-brows">Book a free consultation</a>
                <a className="tl" href="#before">Before you book</a>
              </div>
            </div>
          </details>
          <details className="item" id="combo">
            <summary>
              <span className="n">Combo brows</span>
              <span className="d">
                Hair strokes at the front, shading through the tail. More strokes keep it natural; more shading adds boldness.
              </span>
              <span className="pm" aria-hidden="true"></span>
            </summary>
            <div className="item-b">
              <div className="strip" tabIndex={0} role="region" aria-label="Combo brows photos">
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-51.jpg', SLOT.strip)} alt="Brows before and after, with lash extensions" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-28.jpg', SLOT.strip)} alt="Brows before and after, with lash extensions" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-60.jpg', SLOT.strip)} alt="Brows before and after, with lash extensions" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-27.jpg', SLOT.strip)} alt="Brows before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/combo-1.jpg', SLOT.strip)} alt="Combo brows before and after, sparse to full" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/combo-2.jpg', SLOT.strip)} alt="Combo brows before and after, full face" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/combo-3.jpg', SLOT.strip)} alt="Combo brows before and after, eyes half closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/combo-4.jpg', SLOT.strip)} alt="Combo brows before and after, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-43.jpg', SLOT.strip)} alt="Brows before and after, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-35.jpg', SLOT.strip)} alt="Brows before and after on mature skin" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-36.jpg', SLOT.strip)} alt="Brows before and after, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-50.jpg', SLOT.strip)} alt="Brows before and after, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-30.jpg', SLOT.strip)} alt="Brows before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-44.jpg', SLOT.strip)} alt="Brows before and after, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-57.jpg', SLOT.strip)} alt="Brows before and after, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-56.jpg', SLOT.strip)} alt="Brows before and after, with eyeliner" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-39.jpg', SLOT.strip)} alt="Brows before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-14.jpg', SLOT.strip)} alt="One brow in three stages" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-31.jpg', SLOT.strip)} alt="Brows before and after, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/s-combo.jpg', SLOT.strip)} alt="Combo brows, before and after, full face" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/ba4.jpg', SLOT.strip)} alt="Combo brows, before and after, full face" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/b1.jpg', SLOT.strip)} alt="Combo brows on a client with eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/b2.jpg', SLOT.strip)} alt="Combo brows, before and after, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/ba6.jpg', SLOT.strip)} alt="Combo brows, before and after, both brows" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/b4.jpg', SLOT.strip)} alt="Combo brows, before and after, both brows" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/combo-5.jpg', SLOT.strip)} alt="Combo brows before and after on mature skin" loading="lazy" />
                  </div>
                </figure>
              </div>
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
              <div className="acts item-acts">
                <a className="btn btn-ink" href="/contact?service=combo-brows">Book a free consultation</a>
                <a className="tl" href="#before">Before you book</a>
              </div>
            </div>
          </details>
          <details className="item" id="corrections">
            <summary>
              <span className="n">Corrections</span>
              <span className="d">
                Color correction for older permanent makeup. Starts with a free in-person consultation and often takes more than one session.
              </span>
              <span className="pm" aria-hidden="true"></span>
            </summary>
            <div className="item-b">
              <div className="strip" tabIndex={0} role="region" aria-label="Corrections photos">
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-49.jpg', SLOT.strip)} alt="Brows before and after, bold finish" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-55.jpg', SLOT.strip)} alt="Brows before and after, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-74.jpg', SLOT.strip)} alt="Old reddish brows, then lightened, then redone" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-33.jpg', SLOT.strip)} alt="Brows before and after on mature skin" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/brows/brow-13.jpg', SLOT.strip)} alt="One brow in three stages" loading="lazy" />
                  </div>
                </figure>
              </div>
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
              <div className="acts item-acts">
                <a className="btn btn-ink" href="/contact?service=correction">Book a free consultation</a>
                <a className="tl" href="#before">Before you book</a>
              </div>
            </div>
          </details>
          {/* brow tint and lamination: a row with photos like the others, from Tati's "Brow Tint images" email (2024-01-17;
              owner, 2026-12-11). The first is the one she asked for as its header (pink shirt, mint background). It was a flat
              row with no dropdown while there were no photos. */}
          <details className="item" id="tint">
            <summary>
              <span className="n">Brow tint and lamination</span>
              <span className="d">
                Not permanent makeup. Tint darkens and defines, lasting up to 2 weeks on skin and 4 on hair. Lamination relaxes brow hairs so they sit lifted, for fuller-looking brows.
              </span>
              <span className="pm" aria-hidden="true"></span>
            </summary>
            <div className="item-b">
              <div className="strip" tabIndex={0} role="region" aria-label="Brow tint and lamination photos">
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/tint-header.jpg', SLOT.strip)} alt="Brow tint and lashes, before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/tint-1.jpg', SLOT.strip)} alt="Brow tint before and after, full face" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/tint-2.jpg', SLOT.strip)} alt="Brow lamination and lashes, before and after" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/tint-3.jpg', SLOT.strip)} alt="Brow tint and lashes before and after, side view" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/b3.jpg', SLOT.strip)} alt="Brow tint before and after, eyes closed" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/tint-4.jpg', SLOT.strip)} alt="Brow tint before and after, with a face mask" loading="lazy" />
                  </div>
                </figure>
              </div>
              <div className="acts item-acts">
                <a className="btn btn-ink" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS" target="_blank" rel="noopener">Book brow tint and lamination</a>
                <a className="tl" href="#before">Before you book</a>
              </div>
            </div>
          </details>
        </section>
        <section className="w sgrp" id="lips" data-bg="paper" data-one aria-labelledby="lips-h">
          <div className="sgrp-head">
            <h2 className="h2" id="lips-h">Lips</h2>
            <div>
              <p>
                Permanent makeup for the lips, from a soft tint to correcting uneven tone. Starts with a free consultation.
              </p>
              <span className="fact">First session 2 to 3 hours. Touch-up 6 weeks later.</span>
            </div>
          </div>
          <details className="item" id="lip-blush">
            <summary>
              <span className="n">Lip blush</span>
              <span className="d">
                Color and definition for your lips, from a soft tint to a saturated, lipstick-inspired look.
              </span>
              <span className="pm" aria-hidden="true"></span>
            </summary>
            <div className="item-b">
              <div className="strip" tabIndex={0} role="region" aria-label="Lip blush photos">
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lips/lip-04.jpg', SLOT.strip)} alt="Lip blush before and after, warm red" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/g2.jpg', SLOT.strip)} alt="Lip blush, before and after, close up" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lips/lip-09.jpg', SLOT.strip)} alt="Finished lip blush, glossy red" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lips/lip-08.jpg', SLOT.strip)} alt="Lip blush before and after in red" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/lips-1.jpg', SLOT.strip)} alt="Lip blush before and after, glossy red" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/tati/lips-2.jpg', SLOT.strip)} alt="Lip blush before and after, bold red" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/s-lipblush.jpg', SLOT.strip)} alt="Lip blush, before and after, full face" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lips/lip-06.jpg', SLOT.strip)} alt="Lip blush before and after, soft rose" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lips/lip-03.jpg', SLOT.strip)} alt="Lip blush before and after, coral" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lips/lip-01.jpg', SLOT.strip)} alt="Lip blush before and after, red" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lips/lip-05.jpg', SLOT.strip)} alt="Lip blush before and after, deep red" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lips/lip-02.jpg', SLOT.strip)} alt="Lip blush before and after, from the side" loading="lazy" />
                  </div>
                </figure>
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/lips/lip-07.jpg', SLOT.strip)} alt="Lip blush before and after in deep red" loading="lazy" />
                  </div>
                </figure>
              </div>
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
              <div className="acts item-acts">
                <a className="btn btn-ink" href="/contact?service=lip-blush">Book a free consultation</a>
                <a className="tl" href="#before">Before you book</a>
              </div>
            </div>
          </details>
          <details className="item" id="lip-neutralization">
            <summary>
              <span className="n">Lip neutralization</span>
              <span className="d">Gradually neutralizes dark or uneven pigment on the lips over a few sessions.</span>
              <span className="pm" aria-hidden="true"></span>
            </summary>
            <div className="item-b">
              <div className="strip" tabIndex={0} role="region" aria-label="Lip neutralization photos">
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/d/s-darklip.jpg', SLOT.strip)} alt="Lip neutralization, before and after, close up" loading="lazy" />
                  </div>
                </figure>
              </div>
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
              <div className="acts item-acts">
                <a className="btn btn-ink" href="/contact?service=lip-neutralization">Book a free consultation</a>
                <a className="tl" href="#before">Before you book</a>
              </div>
            </div>
          </details>
        </section>
        {/* v2's "Recent before and afters" row (owner, 2026-12-07), after the services (owner, 2026-12-10), drifting sideways from page load like the
            Instagram strip but slower; page-services.js runs it, with a pause button and hover/focus pause */}
        <section className="results" id="results" data-bg="paper" data-lb-set aria-labelledby="r-h">
          <div className="w results-head">
            <h2 className="h2" id="r-h">Recent before and afters</h2>
            <div className="results-acts">
              <button className="ib ba-pause" id="baPause" type="button" hidden>
                <span className="sr" id="baPauseL">Pause the moving photos</span>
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
              <a className="tl" href="https://www.instagram.com/lashed.ink/">More on Instagram</a>
            </div>
          </div>
          <div className="ba-track">
            {/* the 24 picks from services-before-afters.md (owner, 2026-12-11), in its order; the first 8 are the strongest */}
            <div className="ba-row" id="baRow">
              <figure>
                <button type="button" className="zoom" data-lb data-cap="Lash extensions" aria-label="Enlarge: Lashes before and after: a full, dramatic volume set on brown eyes">
                  <img {...responsive('/images/instagram/lashes/lash-33.jpg', SLOT.baDplus)} alt="Lashes before and after: a full, dramatic volume set on brown eyes" loading="eager" />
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
                <button type="button" className="zoom" data-lb data-cap="Brows" aria-label="Enlarge: Brows before and after: fuller, defined brows over dark, open eyes">
                  <img {...responsive('/images/instagram/brows/brow-04.jpg', SLOT.baDplus)} alt="Brows before and after: fuller, defined brows over dark, open eyes" loading="eager" />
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
                <button type="button" className="zoom" data-lb data-cap="Lip blush" aria-label="Enlarge: Lip blush before and after: muted rose lips to a saturated red">
                  <img {...responsive('/images/instagram/lips/lip-01.jpg', SLOT.baDplus)} alt="Lip blush before and after: muted rose lips to a saturated red" loading="eager" />
                  <span className="zm" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 3h6v6" />
                      <path d="M9 21H3v-6" />
                      <path d="m21 3-7 7" />
                      <path d="m3 21 7-7" />
                    </svg>
                  </span>
                </button>
                <figcaption>Lip blush</figcaption>
              </figure>
              <figure>
                <button type="button" className="zoom" data-lb data-cap="Lash extensions" aria-label="Enlarge: Lashes before and after: a soft, dense set on brown eyes">
                  <img {...responsive('/images/instagram/lashes/lash-43.jpg', SLOT.baDplus)} alt="Lashes before and after: a soft, dense set on brown eyes" loading="lazy" />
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
                <button type="button" className="zoom" data-lb data-cap="Brows" aria-label="Enlarge: Brows before and after: bold, sharply shaped brows with a lash set">
                  <img {...responsive('/images/instagram/brows/brow-47.jpg', SLOT.baDplus)} alt="Brows before and after: bold, sharply shaped brows with a lash set" loading="lazy" />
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
                <button type="button" className="zoom" data-lb data-cap="Lash extensions" aria-label="Enlarge: Lashes before and after on blue eyes, in three steps">
                  <img {...responsive('/images/instagram/lashes/lash-48.jpg', SLOT.baDplus)} alt="Lashes before and after on blue eyes, in three steps" loading="lazy" />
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
                <button type="button" className="zoom" data-lb data-cap="Brows" aria-label="Enlarge: Brows before and after: dark, full brows over striking eyes">
                  <img {...responsive('/images/instagram/brows/brow-28.jpg', SLOT.baDplus)} alt="Brows before and after: dark, full brows over striking eyes" loading="lazy" />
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
                <button type="button" className="zoom" data-lb data-cap="Lash extensions" aria-label="Enlarge: Lashes before and after: a wispy set on brown eyes">
                  <img {...responsive('/images/instagram/lashes/lash-41.jpg', SLOT.baDplus)} alt="Lashes before and after: a wispy set on brown eyes" loading="lazy" />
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
                <button type="button" className="zoom" data-lb data-cap="Brows" aria-label="Enlarge: Brows before and after, both brows, eyes open">
                  <img {...responsive('/images/instagram/brows/brow-02.jpg', SLOT.baDplus)} alt="Brows before and after, both brows, eyes open" loading="lazy" />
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
                <button type="button" className="zoom" data-lb data-cap="Lash extensions" aria-label="Enlarge: Lashes before and after: a full set on brown eyes">
                  <img {...responsive('/images/instagram/lashes/lash-39.jpg', SLOT.baDplus)} alt="Lashes before and after: a full set on brown eyes" loading="lazy" />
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
                <button type="button" className="zoom" data-lb data-cap="Brows" aria-label="Enlarge: Brows before and after: soft, even brows, eyes open">
                  <img {...responsive('/images/instagram/brows/brow-18.jpg', SLOT.baDplus)} alt="Brows before and after: soft, even brows, eyes open" loading="lazy" />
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
                <button type="button" className="zoom" data-lb data-cap="Lip blush" aria-label="Enlarge: Lip blush before and after: muted lips to a warm coral">
                  <img {...responsive('/images/instagram/lips/lip-04.jpg', SLOT.baDplus)} alt="Lip blush before and after: muted lips to a warm coral" loading="lazy" />
                  <span className="zm" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 3h6v6" />
                      <path d="M9 21H3v-6" />
                      <path d="m21 3-7 7" />
                      <path d="m3 21 7-7" />
                    </svg>
                  </span>
                </button>
                <figcaption>Lip blush</figcaption>
              </figure>
              <figure>
                <button type="button" className="zoom" data-lb data-cap="Brows" aria-label="Enlarge: Brows before and after with a lash set, hazel eyes">
                  <img {...responsive('/images/instagram/brows/brow-10.jpg', SLOT.baDplus)} alt="Brows before and after with a lash set, hazel eyes" loading="lazy" />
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
                <button type="button" className="zoom" data-lb data-cap="Lash extensions" aria-label="Enlarge: Lashes before and after: eyes closed, then open with a full set">
                  <img {...responsive('/images/instagram/lashes/lash-49.jpg', SLOT.baDplus)} alt="Lashes before and after: eyes closed, then open with a full set" loading="lazy" />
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
                <button type="button" className="zoom" data-lb data-cap="Brows" aria-label="Enlarge: Brows before and after, blue eye">
                  <img {...responsive('/images/instagram/brows/brow-17.jpg', SLOT.baDplus)} alt="Brows before and after, blue eye" loading="lazy" />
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
                <button type="button" className="zoom" data-lb data-cap="Brows" aria-label="Enlarge: Brows before and after: a bold, defined brow with winged liner">
                  <img {...responsive('/images/instagram/brows/brow-56.jpg', SLOT.baDplus)} alt="Brows before and after: a bold, defined brow with winged liner" loading="lazy" />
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
                <button type="button" className="zoom" data-lb data-cap="Lash extensions" aria-label="Enlarge: Lashes before and after on dark brown eyes">
                  <img {...responsive('/images/d/ba-lash1.jpg', SLOT.baDplus)} alt="Lashes before and after on dark brown eyes" loading="lazy" />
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
                <button type="button" className="zoom" data-lb data-cap="Brows" aria-label="Enlarge: Brows before and after, with a lash set">
                  <img {...responsive('/images/instagram/brows/brow-51.jpg', SLOT.baDplus)} alt="Brows before and after, with a lash set" loading="lazy" />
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
                <button type="button" className="zoom" data-lb data-cap="Brows" aria-label="Enlarge: Brows before and after: clean, even healed brows">
                  <img {...responsive('/images/picks/ba-brow4.jpg', SLOT.baDplus)} alt="Brows before and after: clean, even healed brows" loading="lazy" />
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
                <button type="button" className="zoom" data-lb data-cap="Lip blush" aria-label="Enlarge: Lip blush before and after: pale lips to soft coral">
                  <img {...responsive('/images/instagram/lips/lip-03.jpg', SLOT.baDplus)} alt="Lip blush before and after: pale lips to soft coral" loading="lazy" />
                  <span className="zm" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 3h6v6" />
                      <path d="M9 21H3v-6" />
                      <path d="m21 3-7 7" />
                      <path d="m3 21 7-7" />
                    </svg>
                  </span>
                </button>
                <figcaption>Lip blush</figcaption>
              </figure>
              <figure>
                <button type="button" className="zoom" data-lb data-cap="Lash extensions" aria-label="Enlarge: Lashes before and after: a full set on brown eyes">
                  <img {...responsive('/images/instagram/lashes/lash-32.jpg', SLOT.baDplus)} alt="Lashes before and after: a full set on brown eyes" loading="lazy" />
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
                <button type="button" className="zoom" data-lb data-cap="Brows" aria-label="Enlarge: Brows before and after with a lash set, eyes open">
                  <img {...responsive('/images/instagram/brows/brow-60.jpg', SLOT.baDplus)} alt="Brows before and after with a lash set, eyes open" loading="lazy" />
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
                <button type="button" className="zoom" data-lb data-cap="Lash extensions" aria-label="Enlarge: Lashes before and after on a green eye">
                  <img {...responsive('/images/instagram/lashes/lash-36.jpg', SLOT.baDplus)} alt="Lashes before and after on a green eye" loading="lazy" />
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
                <button type="button" className="zoom" data-lb data-cap="Brows" aria-label="Enlarge: Brows before and after: soft, natural brows, eyes open">
                  <img {...responsive('/images/instagram/brows/brow-06.jpg', SLOT.baDplus)} alt="Brows before and after: soft, natural brows, eyes open" loading="lazy" />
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
          </div>
        </section>
        <section className="byb-band" id="before" data-bg="sand" aria-labelledby="byb-h">
          <div className="w byb">
            <div className="byb-h">
              <h2 className="h2" id="byb-h">Before you book</h2>
              <p className="lead">A few things to know first. Then booking is one tap.</p>
              <div className="acts">
                <a className="btn btn-ink" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS" target="_blank" rel="noopener">Book on Square</a>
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
                  <li>No refunds.</li>
                  <li>Tati will always work with you to make sure you’re happy with your results.</li>
                </ul>
              </div>
              <div className="acts byb-end">
                <a className="btn btn-ink" href="https://squareup.com/appointments/book/ZD47SF4KTBRZS" target="_blank" rel="noopener">Book on Square</a>
              </div>
            </div>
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
              <a href="/">Home</a>
              <a href="/services" aria-current="page">Services</a>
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
              <a href="/privacy">Privacy</a>
              <a href="/accessibility">Accessibility</a>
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
            <img id="lbImg" alt="Enlarged photo" />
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
      <JsonLd path="/services" />
      <Runtime page="services" gsap={true} site={true} />
    </>
  );
}
