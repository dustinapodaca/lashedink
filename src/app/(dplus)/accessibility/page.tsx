import type { Metadata } from 'next';
import { pageMeta } from '@/seo/meta';
import BodyClass from '@/components/BodyClass';
import DocPage from '@/versions/dplus/DocPage';
import { SITE } from '@/lib/site';

// Accessibility statement (2026-12-11), after W3C's outline (w3.org/WAI/planning/statements): the commitment, the
// standard aimed for, what's been done, known limits and how to get help. It aims for WCAG 2.2 AA and doesn't claim
// full conformance; no audit has been done. Update the limits and the date after any audit.
export const metadata: Metadata = pageMeta('/accessibility');

export default function AccessibilityPage() {
  return (
    <>
      <BodyClass name="doc" />
      <DocPage
        path="/accessibility"
        title="Accessibility"
        lead="Everyone should be able to read about the services, see the work and get in touch. If anything here gets in your way, Tati wants to know."
        toc={[
          ['aim', 'The aim'],
          ['done', 'What the site does'],
          ['limits', 'Known limits'],
          ['help', 'Getting help'],
        ]}
        updated="December 11, 2026"
      >
        <section className="block" id="aim">
          <h2 className="h2">The aim</h2>
          <p>
            This site aims to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. It’s checked against them as it’s
            built, but it hasn’t had an independent audit, so it doesn’t claim to meet every one yet.
          </p>
        </section>
        <section className="block" id="done">
          <h2 className="h2">What the site does</h2>
          <ul className="check">
            <li>Works with a keyboard, with a visible outline on whatever has focus and a link to skip to the content.</li>
            <li>Describes every photo in words for screen readers.</li>
            <li>Labels every form field, and says what’s missing if a message can’t be sent.</li>
            <li>Turns off movement and page animations when your device is set to reduce motion.</li>
            <li>Raises contrast when your device asks for more.</li>
            <li>Lets you pause the moving row of before and afters, and scroll it by hand.</li>
            <li>Fits phones, tablets and computers.</li>
          </ul>
        </section>
        <section className="block" id="limits">
          <h2 className="h2">Known limits</h2>
          <ul className="check">
            <li>Photo descriptions are short, and don’t describe every detail of a before and after.</li>
            <li>Online booking and the Instagram feed are run by Square and Instagram, outside this site.</li>
          </ul>
        </section>
        <section className="block" id="help">
          <h2 className="h2">Getting help</h2>
          <p>
            If something on the site doesn’t work for you, or you’d like information in another way, call or text{' '}
            <a className="tl" href={`tel:${SITE.phoneE164}`}>{SITE.phone}</a> or email{' '}
            <a className="tl" href={`mailto:${SITE.email}`}>{SITE.email}</a>. You can book by phone or text too, and Tati will help
            with anything the site makes hard.
          </p>
          <p>The studio is at {SITE.street}, {SITE.city}. If you have access needs for your visit, mention them when you book.</p>
        </section>
      </DocPage>
    </>
  );
}
