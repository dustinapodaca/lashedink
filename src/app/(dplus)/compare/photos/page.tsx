import '@/versions/dplus/site.css';
import '@/versions/dplus/styles/compare-photos.css';
import type { Metadata } from 'next';
import { responsive } from '@/lib/responsive';
import {
  CINEMA_PARAM,
  CINEMA_PHOTOS,
  CINEMA_PHOTO_KEYS,
  type CinemaService,
} from '@/versions/dplus/cinemaPhotos';

// The photos behind the Home services section, four per service next to the one there now (owner, 2026-12-14).
// Kept out of nav, sitemap and search, like /compare.
export const metadata: Metadata = {
  title: 'Compare Services Photos | Lashed.Ink',
  description: 'Side-by-side comparison of the photos behind the Home services section.',
  robots: { index: false, follow: false },
};

const SERVICES: { id: CinemaService; label: string }[] = [
  { id: 'lashes', label: 'Lashes' },
  { id: 'brows', label: 'Brows' },
  { id: 'lips', label: 'Lips' },
];

const pageLink = (params: Partial<Record<CinemaService, string>>) => {
  const sp = new URLSearchParams();
  for (const [svc, key] of Object.entries(params)) sp.set(CINEMA_PARAM[svc as CinemaService], key);
  return `/?${sp.toString()}#services`;
};

export default function ComparePhotosPage() {
  return (
    <main className="cph">
      <header className="cph-head">
        <h1>Services photos on Home</h1>
        <p>
          The big photo behind Lashes, Brows and Lips on the Home page, on desktop. Each tile shows it the way the
          section crops and darkens it at 1440 wide. “Now” is the photo there today; 1 is my pick for each.
        </p>
        <p>
          Every “See it on the page” link opens Home with that photo, at the services section; scroll on to reach
          Brows and Lips. The switcher at the bottom of Home flips between them too. On phones this section is
          cards, so these photos only show on desktop.
        </p>
        <div className="cph-actions">
          <a className="btn btn-ink" href={pageLink({ lashes: '1', brows: '1', lips: '1' })}>
            See my three picks on the page
          </a>
          <label className="cph-toggle">
            <input type="checkbox" /> Hide the dark overlay
          </label>
        </div>
      </header>

      {SERVICES.map((svc) => (
        <section className="cph-svc" key={svc.id} aria-labelledby={`cph-${svc.id}`}>
          <h2 id={`cph-${svc.id}`}>{svc.label}</h2>
          <div className="cph-grid">
            {CINEMA_PHOTO_KEYS.map((key) => {
              const photo = CINEMA_PHOTOS[svc.id][key];
              return (
                <figure className={`cph-card${key === 'current' ? ' is-now' : ''}`} key={key}>
                  <div className="cph-stage">
                    <img
                      {...responsive(photo.img, '(max-width: 900px) 100vw, 50vw')}
                      alt={photo.alt}
                      style={{ objectPosition: photo.pos }}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="cph-scrim" aria-hidden="true" />
                    <div className="cph-words" aria-hidden="true">
                      {SERVICES.map((s) => (
                        <span key={s.id} className={s.id === svc.id ? 'on' : undefined}>
                          {s.label}
                          {s.id === svc.id ? '.' : ''}
                        </span>
                      ))}
                    </div>
                    <div className="cph-panel" data-svc={svc.id} aria-hidden="true" />
                  </div>
                  <figcaption>
                    <strong>{key === 'current' ? 'Now' : key === '1' ? '1 · my pick' : key}</strong>
                    <span>{photo.note}</span>
                    <a href={pageLink({ [svc.id]: key })}>See it on the page</a>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}
