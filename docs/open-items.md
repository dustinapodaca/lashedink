# Open items

The list to work through one at a time as Tati comes into the loop. Started 2026-12-17. Tick an item off (or delete
it) when it's done, with the date and the commit if there is one. Decided already, not open: no prices or hours
anywhere on the site (by appointment only; Square booking has them).

## Accounts and setup (the owner, some with Tati)

- [ ] **Contact form email.** In the Netlify dashboard: turn on form detection and add an email notification to Tati's
      address. Until then, messages from /contact collect in Netlify where nobody sees them. Do this before anyone real
      uses the form. No Tati login needed, only her email.
- [ ] **Live Instagram row.** Needs Tati logged in as @lashed.ink once, about five minutes:
  1. (Owner) Meta developer account, app of type Business, add the Instagram product ("API setup with Instagram login").
  2. (Owner) App roles: invite @lashed.ink as an Instagram tester.
  3. (Tati) Accept the invite on the Instagram website: Settings, Apps and websites, Tester invites.
  4. (Tati) In the app dashboard, Generate token, add her account, log in to Instagram's own window and approve.
  5. (Owner) Put the token in Netlify as `INSTAGRAM_ACCESS_TOKEN` and redeploy. The site renews it itself after that.
  - Check first: her account must be Professional (Business or Creator). No Meta app review needed.
  - She'd only redo step 4 if she changes her Instagram password, removes the app, or the site can't renew for ~60 days.
    The row falls back to the saved photos if the token stops working.
- [ ] **Custom domain** (at launch). After it's connected and primary in Netlify: change `host` in
      `src/seo/routes.json`, run IndexNow (`--prepare`, then `--send-pending` once live), and add the site to Google
      Search Console and Bing Webmaster Tools. No IndexNow while the only address is lashedink.netlify.app.
- [ ] **Her listings agree on one address.** Square says 3333 S Bannock St, Suite 425, Englewood; Facebook says
      Greenwood Village; Nicelocal has an old S Oneida St address. Her Google Business Profile, Facebook and Square
      should match the site (Tati, or the owner with her access). Helps local search a lot.

## For Tati to confirm

- [ ] **Privacy and accessibility pages.** She OKs the promises: delete messages and photos on request (/privacy);
      book by phone or text (/accessibility). Ideally an attorney glances at both.
- [ ] **Services the site doesn't list.** Square also has nano brows, freckles, beauty marks, lash lift and tint, henna
      brows, brow wax, lip wax, bottom lashes, freestyle volume. Which, if any, belong on the site?
- [ ] **Session lengths for Corrections and Lip neutralization.** The site shows the generic "First session 2 to 3 hours,
      touch-up 6 weeks later", which may be wrong for services that take several sessions.
- [ ] **Photo labels.** A few lash-style and brow-technique labels are best guesses (see `docs/photo-sort-check.md`).
- [ ] **Consent for full-face photos** set aside in `assets/images-unused/instagram/review`.
- [ ] **The mirrored hero photo of her** (Home): OK to show flipped?
- [ ] **Her background, if she wants it on About.** Nothing public says where she trained or how she started; two or
      three lines from her would make About more personal (About is `?bio=short` now).
- [ ] **Full-size original photos**, if she has them, to sharpen the larger crops on Home.

## Decisions for the owner (code ready, needs a call)

- [ ] **Remove option switches already decided** (review cards c1 to c4, h1 to h4, `?reviewbg`, and others in
      `docs/options.md`). Trims a little page weight too.
- [ ] **Bottom option bar on the other pages** (Services, About, Info, Contact still use the small docks).
- [ ] **Photo nits:** brow-02 and brow-04 in Recent before and afters; lip-01 shows twice (duplicates g2); one hero
      arch shows a client in a mask.
- [ ] **About line break:** force the break after "studio," in "One artist, private studio, by appointment in Denver,
      Colorado." (evenest at 1440).

## Shipping

- [ ] **Merge `v4` into `main`** through a pull request when the owner is happy (`v4` is about 150 commits ahead;
      Netlify builds `v4` directly for now). Run the release routine: build, `seo:lastmod`, build, `check:seo`.
- [ ] **Branch protection on `main`** (suggested).
