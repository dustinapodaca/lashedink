'use client';

import React, { useEffect, useRef, useState } from 'react';
import { responsive, SLOT } from '@/lib/responsive';
import { submitContact } from '@/lib/contactSubmit';
import InstagramIcon from '@/components/InstagramIcon';

export const CONTACT_OPTIONS = ['studio-split', 'editorial-sheet', 'concierge', 'two-path', 'current'] as const;
export type ContactOpt = (typeof CONTACT_OPTIONS)[number];
// The header above the form (2026-12-13), for the owner to compare at /contact?head=classic|compact|centred|current:
// three centred versions after v3's centred header, and the left-aligned one live before this round.
// `current` is the default until the owner picks (owner, 2026-12-13).
// `centred` was `dot` with the rose brand dot after the title; the owner asked for it without (2026-12-13)
export const CONTACT_HEAD_OPTIONS = ['classic', 'compact', 'centred', 'current'] as const;
export type ContactHeadOpt = (typeof CONTACT_HEAD_OPTIONS)[number];
const HEAD_LABELS: Record<ContactHeadOpt, string> = { classic: 'Classic', compact: 'Compact', centred: 'Centred', current: 'Left' };

const BOOKING_URL = 'https://squareup.com/appointments/book/ZD47SF4KTBRZS';
const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=3333+S+Bannock+St+Suite+425+Englewood+CO';

const SERVICE_CHOICES = [
  'Not sure yet',
  'Lash extensions',
  'Microblading',
  'Powder brows',
  'Combo brows',
  'Lip blush',
  'Lip neutralization',
  'Correction consultation',
  'Brow tint and lamination',
] as const;

const PMU_SERVICES = new Set([
  'Microblading',
  'Powder brows',
  'Combo brows',
  'Lip blush',
  'Lip neutralization',
  'Correction consultation',
]);

function WaysList({ withDirections = false }: { withDirections?: boolean }) {
  return (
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
      <li>
        {(() => {
          const pin = (
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 10c0 4.99-5.53 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.53 20.19 4 14.99 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          );
          // street on one line, city on the next (owner, 2026-12-13)
          const address = (
            <span className="v">
              3333 S Bannock St, Suite 425
              <br />
              Englewood, CO 80110
            </span>
          );
          // with directions the whole row is the link, like the phone, email and Instagram rows, instead of a
          // small "Get directions" line under the address (owner, 2026-12-13)
          return withDirections ? (
            <a href={DIRECTIONS_URL} target="_blank" rel="noopener">
              {pin}
              <span className="t">
                <small>Studio · Get directions</small>
                {address}
              </span>
              <svg className="ways-go" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
          ) : (
            <span className="row">
              {pin}
              <span className="t">
                <small>Studio</small>
                {address}
              </span>
            </span>
          );
        })()}
      </li>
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
  );
}

export default function ContactExperience() {
  const [layout, setLayout] = useState<ContactOpt>('editorial-sheet');
  const [head, setHead] = useState<ContactHeadOpt>('current');
  const [showDock, setShowDock] = useState(false);
  const [dockDismissed, setDockDismissed] = useState(false);

  // Shared form state
  const [service, setService] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [skin, setSkin] = useState('Not sure');
  const [photoCount, setPhotoCount] = useState(0);
  const [errors, setErrors] = useState<{ name?: boolean; email?: boolean; message?: boolean }>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const param = sp.get('layout') ?? sp.get('opt');
    if (param && (CONTACT_OPTIONS as readonly string[]).includes(param)) {
      setLayout(param as ContactOpt);
    }
    const headParam = sp.get('head');
    if (headParam && (CONTACT_HEAD_OPTIONS as readonly string[]).includes(headParam)) {
      setHead(headParam as ContactHeadOpt);
    }
    if (sp.get('switch') !== 'off' && (sp.has('layout') || sp.has('opt') || sp.has('head') || sp.get('compare') === '1')) {
      setShowDock(true);
    }
    const asked = (sp.get('service') || '').replace(/-/g, ' ').toLowerCase();
    if (asked) {
      const matched = SERVICE_CHOICES.find((c) => c.toLowerCase().startsWith(asked));
      if (matched) setService(matched);
    }
  }, []);

  const selectLayout = (next: ContactOpt) => {
    setLayout(next);
    const sp = new URLSearchParams(window.location.search);
    sp.set('layout', next);
    if (showDock) sp.set('compare', '1');
    window.history.replaceState(null, '', `${window.location.pathname}?${sp.toString()}${window.location.hash}`);
  };

  const selectHead = (next: ContactHeadOpt) => {
    setHead(next);
    const sp = new URLSearchParams(window.location.search);
    sp.set('head', next);
    if (showDock) sp.set('compare', '1');
    window.history.replaceState(null, '', `${window.location.pathname}?${sp.toString()}${window.location.hash}`);
  };

  useEffect(() => {
    const t = window.setTimeout(() => {
      window.dispatchEvent(new Event('dplus:layout'));
      window.dispatchEvent(new Event('dplus:nav'));
    }, 30);
    return () => window.clearTimeout(t);
  }, [layout]);

  const isPmu = PMU_SERVICES.has(service);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const badName = name.trim().length === 0;
    const badEmail = !/\S+@\S+\.\S+/.test(email);
    const badMsg = message.trim().length === 0;

    setErrors({ name: badName, email: badEmail, message: badMsg });
    if (badName) {
      nameRef.current?.focus();
      return;
    }
    if (badEmail) {
      emailRef.current?.focus();
      return;
    }
    if (badMsg) {
      msgRef.current?.focus();
      return;
    }
    if (!formRef.current) return;

    setSending(true);
    setSendError(false);
    const ok = await submitContact(formRef.current, 'dplus');
    if (ok) {
      setSent(true);
      window.requestAnimationFrame(() => sentRef.current?.focus());
    } else {
      setSending(false);
      setSendError(true);
    }
  };

  const renderFormBlock = () => (
    <>
      {!sent ? (
        <form ref={formRef} id="form" noValidate onSubmit={handleSubmit}>
          <div className="form">
            <div className="full">
              <h2 className="h3">Send a message</h2>
              <p className="muted" style={{ marginTop: '8px', fontSize: '16px' }}>
                It goes straight to my inbox.
              </p>
            </div>
            <div className="f">
              <label htmlFor="n">Name</label>
              <input
                ref={nameRef}
                id="n"
                name="name"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={errors.name ? 'true' : undefined}
                aria-describedby="n-e"
              />
              <span className="err" id="n-e" hidden={!errors.name}>
                Please add your name.
              </span>
            </div>
            <div className="f">
              <label htmlFor="e">Email</label>
              <input
                ref={emailRef}
                id="e"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={errors.email ? 'true' : undefined}
                aria-describedby="e-e"
              />
              <span className="err" id="e-e" hidden={!errors.email}>
                Please add an email I can reply to.
              </span>
            </div>
            <div className="f full">
              <label htmlFor="p">Phone (optional)</label>
              <input id="p" name="phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div className="f full">
              <label htmlFor="svc">What’s it about?</label>
              <div className="pick">
                <select
                  id="svc"
                  name="service"
                  className="ct-select"
                  style={{ WebkitAppearance: 'none', MozAppearance: 'none', appearance: 'none' }}
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  <option value="" disabled hidden>
                    Choose a service
                  </option>
                  {SERVICE_CHOICES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            </div>

            <div className={`pmu ${isPmu ? 'in-refocus' : ''}`} id="pmuMore" hidden={!isPmu}>
              <p className="pmu-note">For permanent makeup, I look at your skin and any previous work first.</p>
              <fieldset className="f">
                <legend>Skin type</legend>
                <div className="chips">
                  {(['Normal or dry', 'Combination or oily', 'Not sure'] as const).map((val) => (
                    <label key={val}>
                      <input
                        type="radio"
                        name="skin"
                        value={val}
                        checked={skin === val}
                        onChange={() => setSkin(val)}
                      />
                      <span>{val}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            <div className="f full">
              <label htmlFor="m">Message</label>
              <textarea
                ref={msgRef}
                id="m"
                name="message"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                aria-invalid={errors.message ? 'true' : undefined}
                aria-describedby="m-h m-e"
              />
              <span className="hint" id="m-h">
                Have previous permanent makeup? Mention it here and attach clear, makeup-free photos below.
              </span>
              <span className="err" id="m-e" hidden={!errors.message}>
                Please write a short message.
              </span>
            </div>

            <div className="f full">
              <label htmlFor="ph" id="ph-l">
                Photos (optional)
              </label>
              <label className="drop" htmlFor="ph">
                <input
                  id="ph"
                  name="photos"
                  type="file"
                  accept="image/*"
                  multiple
                  aria-labelledby="ph-l ph-t"
                  onChange={(e) => setPhotoCount(e.target.files?.length ?? 0)}
                />
                <span className="t" id="ph-t">
                  {isPmu ? 'Add makeup-free photos' : 'Attach photos (up to 3)'}
                </span>
                <span className="h" id="phList">
                  {photoCount > 0
                    ? photoCount > 3
                      ? `${photoCount} selected — first 3 photos will be sent`
                      : `${photoCount} ${photoCount === 1 ? 'photo' : 'photos'} attached`
                    : isPmu
                      ? 'Daylight, facing a window: one straight on, one of each side.'
                      : 'Inspiration, current lashes, or makeup-free brow/lip photos in daylight.'}
                </span>
              </label>
            </div>
            <div className="send">
              <small>I reply by email or text.</small>
              <button className="btn btn-ink" type="submit" disabled={sending}>
                {sending ? 'Sending' : 'Send message'}
              </button>
            </div>
            <p className="send-err" id="sendErr" role="alert" hidden={!sendError}>
              That didn&apos;t send. Please try again, or text me at (303) 210-7403.
            </p>
          </div>
        </form>
      ) : (
        <div ref={sentRef} className="sent in-refocus" id="sent" tabIndex={-1}>
          <h2 className="h3">Thank you, your message is on its way.</h2>
          <p>
            {'I’ll reply by email or text. To book right away, use '}
            <a href={BOOKING_URL} target="_blank" rel="noopener">
              online booking
            </a>
            .
          </p>
        </div>
      )}
    </>
  );

  return (
    <>
      {layout === 'studio-split' && (
        <div className="ct-split-wrap" data-bg="sand">
          <div className="ct-split-card">
            <aside className="ct-split-side on-cocoa" aria-label="Other ways to reach me">
              <div>
                <h1 className="h1">
                  Contact
                </h1>
                <p className="ct-split-lead" style={{ marginTop: '14px' }}>
                  Questions about a service, or ready for a permanent makeup consultation? Send a message and I’ll get back to you soon.
                </p>
              </div>
              <div className="ct-quick-row">
                <a className="ct-quick-pill" href="tel:+13032107403">
                  Call or text
                </a>
                <a className="ct-quick-pill" href={BOOKING_URL} target="_blank" rel="noopener">
                  Book lashes
                </a>
              </div>
              <div className="ct-split-who">
                <div className="arch">
                  <img {...responsive('/images/d/tati-smile.jpg', SLOT.side)} alt="Tatiana Herran" />
                </div>
                <div>
                  <h2>Tatiana Herran</h2>
                  <p>Licensed esthetician. Private studio, by appointment only.</p>
                </div>
              </div>
              <WaysList withDirections />
              <p className="note" style={{ marginTop: 'auto' }}>
                Permanent makeup always starts with a free consultation.
              </p>
            </aside>
            <div className="ct-split-form">{renderFormBlock()}</div>
          </div>
        </div>
      )}

      {layout === 'editorial-sheet' && (
        <>
          <div className={`w ct-ed-head ct-head-${head}`} data-bg="sand">
            <div>
              <h1 className="h1">
                Contact me
              </h1>
              <p className="lead">
                Questions about a service, or ready for a permanent makeup consultation?{' '}
                <br className="ct-lead-br" />
                Send a message and I’ll get back to you soon.
              </p>
              {head === 'classic' && <div className="rule draw" aria-hidden="true"></div>}
            </div>
            <div className="ct-ed-quick">
              <a className="tl" href="tel:+13032107403">
                <svg className="ct-quick-ic" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>(303) 210-7403</span>
              </a>
              <a className="tl" href={DIRECTIONS_URL} target="_blank" rel="noopener">
                <svg className="ct-quick-ic" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 10c0 4.99-5.53 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.53 20.19 4 14.99 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Get directions</span>
              </a>
            </div>
          </div>
          <div className="panel">
            <aside className="side on-cocoa" aria-label="Other ways to reach me">
              <div className="arch">
                <img {...responsive('/images/d/tati-smile.jpg', SLOT.side)} alt="Tatiana Herran" />
              </div>
              <div>
                <h2>Tatiana Herran</h2>
                <p>Licensed esthetician. Private studio, by appointment only.</p>
              </div>
              <WaysList withDirections />
              <p className="note">Permanent makeup always starts with a free consultation.</p>
            </aside>
            <div className="main">{renderFormBlock()}</div>
          </div>
        </>
      )}

      {layout === 'concierge' && (
        <section className="ct-conc-band on-cocoa" data-bg="cocoa" aria-label="Contact">
          <div className="w ct-conc-grid">
            <div className="ct-conc-left">
              <h1 className="h1">
                Contact
              </h1>
              <p className="ct-conc-lead">
                Questions about a service, or ready for a permanent makeup consultation? Send a message and I’ll get back to you soon.
              </p>
              <div className="ct-conc-studio">
                <div className="ph ct-conc-ph">
                  <img {...responsive('/images/instagram/studio/studio-01.jpg', SLOT.small)} alt="The Lashed.Ink studio entrance with the name on the wall" />
                </div>
                <div className="ct-split-who">
                  <div className="arch">
                    <img {...responsive('/images/d/tati-smile.jpg', SLOT.side)} alt="Tatiana Herran" />
                  </div>
                  <div>
                    <h2>Tatiana Herran</h2>
                    <p>Licensed esthetician. Private studio, by appointment only.</p>
                  </div>
                </div>
              </div>
              <WaysList withDirections />
            </div>
            <div className="ct-conc-sheet">{renderFormBlock()}</div>
          </div>
        </section>
      )}

      {layout === 'two-path' && (
        <section className="ct-dual-band" data-bg="sand" aria-label="Contact">
          <div className="w">
            <div className="ct-dual-head">
              <h1 className="h1">
                Contact
              </h1>
              <p className="lead">
                Lash extensions book directly online. Permanent makeup starts with a free consultation.
              </p>
            </div>
            <div className="ct-dual-paths">
              <div className="ct-path-card">
                <h2 className="h3">Lash extensions</h2>
                <p>Book your full set or fill directly online through Square.</p>
                <a className="btn btn-ink" href={BOOKING_URL} target="_blank" rel="noopener">
                  Book on Square
                </a>
              </div>
              <div className="ct-path-card is-accent">
                <h2 className="h3">Permanent makeup &amp; questions</h2>
                <p>Every brow and lip service starts with a free consultation with me.</p>
                <a
                  className="btn btn-line"
                  href="#form"
                  onClick={(e) => {
                    e.preventDefault();
                    nameRef.current?.focus();
                    document.getElementById('form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                >
                  Message me below
                </a>
              </div>
            </div>

            <div className="ct-dual-sheet">{renderFormBlock()}</div>

            <div className="ct-dual-strip">
              <div>
                <b>Call or text</b>
                <a href="tel:+13032107403">(303) 210-7403</a>
              </div>
              <div>
                <b>Email</b>
                <a href="mailto:tatiana_herran@live.com">tatiana_herran@live.com</a>
              </div>
              <div>
                <b>Studio</b>
                <span>3333 S Bannock St, Suite 425, Englewood</span>
                <a className="tl" href={DIRECTIONS_URL} target="_blank" rel="noopener">
                  Get directions
                </a>
              </div>
              <div>
                <b>Instagram</b>
                <a className="ct-strip-ig" href="https://www.instagram.com/lashed.ink/">
                  <InstagramIcon size={15} />
                  <span>@lashed.ink</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {layout === 'current' && (
        <>
          <div className="w ph-head ph-center">
            <h1 className="h1">Contact me</h1>
            <p className="lead">
              Questions about a service, or ready for a permanent makeup consultation? Send a message and I’ll get back to you soon.
            </p>
            <div className="rule draw" aria-hidden="true"></div>
          </div>
          <div className="panel">
            <aside className="side" aria-label="Other ways to reach me">
              <div className="arch">
                <img {...responsive('/images/d/tati-smile.jpg', SLOT.side)} alt="Tatiana Herran" />
              </div>
              <div>
                <h2>Tatiana Herran</h2>
                <p>Licensed esthetician. Private studio, by appointment only.</p>
              </div>
              <WaysList />
              <p className="note">Permanent makeup always starts with a free consultation.</p>
            </aside>
            <div className="main">{renderFormBlock()}</div>
          </div>
        </>
      )}

      {showDock && !dockDismissed && (
        <aside className="opt-dock opt-dock-wide" aria-label="Contact option switcher">
          <div className="opt-dock-row">
            <div className="opt-dock-groups">
              <div className="opt-group">
                <span>Contact Layout</span>
                <div className="opt-pills">
                  {CONTACT_OPTIONS.map((v) => (
                    <button
                      key={v}
                      type="button"
                      className="opt-pill"
                      aria-pressed={layout === v}
                      onClick={() => selectLayout(v)}
                    >
                      {v === 'studio-split'
                        ? 'Studio Split'
                        : v === 'editorial-sheet'
                          ? 'Editorial'
                          : v === 'concierge'
                            ? 'Concierge'
                            : v === 'two-path'
                              ? 'Dual Path'
                              : 'Curr'}
                    </button>
                  ))}
                </div>
              </div>
              {layout === 'editorial-sheet' && (
                <div className="opt-group">
                  <span>Header</span>
                  <div className="opt-pills">
                    {CONTACT_HEAD_OPTIONS.map((v) => (
                      <button key={v} type="button" className="opt-pill" aria-pressed={head === v} onClick={() => selectHead(v)}>
                        {HEAD_LABELS[v]}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="opt-dock-links">
              <a className="opt-dock-link" href="/compare?page=contact">
                Compare side-by-side
              </a>
              <button type="button" className="opt-dock-close" aria-label="Hide option bar" onClick={() => setDockDismissed(true)}>
                ×
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
