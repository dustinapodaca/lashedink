'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Home services as expanding rows (owner, 2026-12-17), after a screen recording of vooban.com's "IA générative"
// section: three stacked panels, each with a big label on the left and its text on the right, whose left edge slides
// out to the left as the row rises up the screen, so the three make a staircase while you scroll. Ours: each row is
// a tan bar with the site's arch turned on its side (the round end on the left, where it grows out from), the
// service's name large inside it, and its text on the right (under the bar on phones). Home's ?services=rows.
// Without motion (reduced motion or no JS) the bars stand at full width.

const ROWS = [
  {
    id: 'lashes',
    name: 'Lashes',
    text: 'Classic, hybrid and volume extensions. Fills within 4 weeks, booked online.',
    link: 'Lash services',
  },
  {
    id: 'brows',
    name: 'Brows',
    text: 'Microblading, powder and combo brows, corrections, tint and lamination. Permanent makeup starts with a free consultation.',
    link: 'Brow services',
  },
  {
    id: 'lips',
    name: 'Lips',
    text: 'Lip blush and lip neutralization. Every lip service begins with a free consultation.',
    link: 'Lip services',
  },
] as const;

export default function ServicesRows() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const sec = ref.current;
    if (!sec || !document.documentElement.classList.contains('motion')) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // As on vooban.com (measured 2026-12-17): a row starts a third of the way in (in % of its width) when its top
      // is 80% down the screen, and slides out the whole time it crosses, reaching full width as its bottom leaves the
      // top, so the three always stand as a staircase. Phones start less far in (Vooban doesn't move on phones).
      const start = () => (window.innerWidth < 861 ? 24 : 33.3);
      sec.querySelectorAll<HTMLElement>('.svr-row').forEach((row) => {
        gsap.fromTo(
          row,
          { '--in': start },
          {
            '--in': 0,
            ease: 'none',
            scrollTrigger: { trigger: row, start: 'top 80%', end: 'bottom top', scrub: 0.3, invalidateOnRefresh: true },
          },
        );
      });
    }, sec);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="svr" data-bg="paper" aria-labelledby="svr-h">
      <div className="w">
        <div className="svr-head">
          <h2 className="h2" id="svr-h">
            Lashes, brows and lips
          </h2>
          <p className="lead">
            Every appointment starts with your features, your skin and the look you want. Permanent makeup begins with a free consultation.
          </p>
        </div>
        <ol className="svr-list">
          {ROWS.map((r) => (
            <li className="svr-row" key={r.id}>
              <div className="svr-band">
                <span className="svr-bar" aria-hidden="true" />
                <h3 className="svr-name">{r.name}</h3>
              </div>
              <div className="svr-txt">
                <p>{r.text}</p>
                <a className="tl" href={`/services#${r.id}`}>
                  {r.link}
                </a>
              </div>
            </li>
          ))}
        </ol>
        <a className="btn btn-line svr-all" href="/services">
          All services, with photos
        </a>
      </div>
    </section>
  );
}
