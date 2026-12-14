'use client';

import { responsive, SLOT } from '@/lib/responsive';

// "Finding the studio" on Info, beside Before your appointment (2026-12-13). The owner found the boxed card rough
// and asked for options, at /info?find=plate|caption|cocoa|compact|current; they picked `caption` (2026-12-13). Each shows the whole square photo (the
// old card cropped it to 4:3 and drew a 480px file up to 650px wide), the address on two lines with state and zip
// as on Contact, and directions that open in a new tab with an arrow, as Contact's Studio row does.
export const INFO_FIND_OPTIONS = ['plate', 'caption', 'cocoa', 'compact', 'current'] as const;
export type InfoFindOpt = (typeof INFO_FIND_OPTIONS)[number];
export const FIND_LABELS: Record<InfoFindOpt, string> = { plate: 'Plate', caption: 'Caption', cocoa: 'Cocoa', compact: 'Compact', current: 'Curr' };

const PHOTO = '/images/instagram/studio/studio-01.jpg';
const ALT = 'The Lashed.Ink studio entrance with the name on the wall';

function Arrow({ size = 16 }: { size?: number }) {
  return (
    <svg className="fs-go" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function Pin() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 4.99-5.53 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.53 20.19 4 14.99 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function Clock() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function ZoomIcon() {
  return (
    <span className="zm" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 3h6v6" />
        <path d="M9 21H3v-6" />
        <path d="m21 3-7 7" />
        <path d="m3 21 7-7" />
      </svg>
    </span>
  );
}

function Photo({ slot = SLOT.findStudio }: { slot?: string }) {
  return (
    <button type="button" className="zoom fs-photo" data-lb data-cap="Finding the studio" aria-label={`Enlarge: ${ALT}`}>
      <img {...responsive(PHOTO, slot)} alt={ALT} loading="lazy" />
      <ZoomIcon />
    </button>
  );
}

function Address() {
  return (
    <p className="fs-addr">
      3333 S Bannock St, Suite 425
      <br />
      Englewood, CO 80110
    </p>
  );
}

export default function InfoFindStudio({ variant, directionsUrl }: { variant: Exclude<InfoFindOpt, 'current'>; directionsUrl: string }) {
  const directions = (
    <a className="fs-dir" href={directionsUrl} target="_blank" rel="noopener">
      <span>Get directions</span>
      <Arrow />
    </a>
  );

  if (variant === 'caption') {
    return (
      <div className="fs fs-caption" data-lb-set>
        <Photo />
        {/* kept short so it sits under the sign on the wall: a small title, the address and a round directions button */}
        <div className="fs-over">
          <div>
            <h3>Finding the studio</h3>
            <Address />
          </div>
          <a className="fs-dir-round" href={directionsUrl} target="_blank" rel="noopener" aria-label="Get directions to the studio">
            <Arrow size={18} />
          </a>
        </div>
      </div>
    );
  }

  if (variant === 'cocoa') {
    return (
      <div className="fs fs-cocoa on-cocoa" data-lb-set>
        <Photo />
        <h3>Finding the studio</h3>
        <ul className="fs-rows">
          <li>
            <a href={directionsUrl} target="_blank" rel="noopener">
              <Pin />
              <span className="fs-t">
                <small>Studio · Get directions</small>
                <Address />
              </span>
              <Arrow />
            </a>
          </li>
          <li>
            <span className="fs-row">
              <Clock />
              <span className="fs-t">
                <small>Hours</small>
                <span className="fs-v">By appointment only</span>
              </span>
            </span>
          </li>
        </ul>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className="fs fs-compact" data-lb-set>
        <Photo slot={SLOT.side} />
        <div className="fs-text">
          <h3>Finding the studio</h3>
          <Address />
          <p className="fs-note">Private, by appointment only.</p>
          {directions}
        </div>
      </div>
    );
  }

  // plate
  return (
    <div className="fs fs-plate" data-lb-set>
      <Photo />
      <div className="fs-text">
        <h3>Finding the studio</h3>
        <Address />
        <p className="fs-note">Private, by appointment only.</p>
      </div>
      {directions}
    </div>
  );
}
