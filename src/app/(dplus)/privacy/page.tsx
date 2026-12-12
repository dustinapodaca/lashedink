import type { Metadata } from 'next';
import { pageMeta } from '@/seo/meta';
import BodyClass from '@/components/BodyClass';
import DocPage from '@/versions/dplus/DocPage';
import { SITE } from '@/lib/site';

// Privacy (2026-12-11). Only what the site actually does: no analytics, no ad or tracking cookies, the contact form
// on Netlify Forms, booking on Square. Change it when any of that changes (a new form field, analytics, a newsletter).
export const metadata: Metadata = pageMeta('/privacy');

export default function PrivacyPage() {
  return (
    <>
      <BodyClass name="doc" />
      <DocPage
        path="/privacy"
        title="Privacy"
        lead="What this site collects, why, and who else handles it. In short: only what you choose to send, used only to answer you and plan your appointment."
        toc={[
          ['send', 'What you send'],
          ['kept', 'Where it’s kept'],
          ['booking', 'Booking'],
          ['visit', 'When you visit'],
          ['choices', 'Your choices'],
        ]}
        updated="December 11, 2026"
      >
        <section className="block" id="send">
          <h2 className="h2">What you send</h2>
          <p>
            The contact form asks for your name, email, phone number, the service you’re asking about and your message. For permanent
            makeup it also asks your skin type and up to three photos, so Tati can see your brows or lips before she approves an
            appointment.
          </p>
          <p>
            Tati uses this only to reply to you and plan your appointment. It isn’t sold, shared for marketing or used for ads, and
            you won’t be added to a mailing list.
          </p>
        </section>
        <section className="block" id="kept">
          <h2 className="h2">Where it’s kept</h2>
          <p>
            Messages and photos are stored by Netlify, the company that hosts this site and runs the form, where Tati reads them.
            If you call, text, email or message on Instagram instead, it stays with that service.
          </p>
        </section>
        <section className="block" id="booking">
          <h2 className="h2">Booking</h2>
          <p>
            Lash appointments book on Square. Booking happens on Square’s own site, and what you enter there is covered by{' '}
            <a className="tl" href="https://squareup.com/us/en/legal/general/privacy" target="_blank" rel="noopener">
              Square’s privacy notice
            </a>
            .
          </p>
        </section>
        <section className="block" id="visit">
          <h2 className="h2">When you visit</h2>
          <ul className="check">
            <li>No analytics, advertising or tracking cookies, and no tracking pixels.</li>
            <li>
              While you move between pages, the site keeps one small note in your browser so the page change looks smooth. It holds
              nothing about you and is gone when you close the tab.
            </li>
            <li>Netlify keeps standard server logs, such as IP address and browser type, to run and protect the site.</li>
            <li>
              Instagram photos on the home page may load from Instagram. Links to Instagram, Square and Google Maps take you to those
              services, under their own privacy policies.
            </li>
          </ul>
        </section>
        <section className="block" id="choices">
          <h2 className="h2">Your choices</h2>
          <p>
            To see, correct or delete anything you’ve sent, or with any question about privacy, contact Tati at{' '}
            <a className="tl" href={`mailto:${SITE.email}`}>{SITE.email}</a> or <a className="tl" href={`tel:${SITE.phoneE164}`}>{SITE.phone}</a>.
          </p>
          <p>This site isn’t meant for children under 13 and doesn’t knowingly collect their information.</p>
        </section>
      </DocPage>
    </>
  );
}
