---
target: v2 prototype (vs D)
total_score: 24
max_score: 36
na_heuristics: 7
p0_count: 0
p1_count: 7
target_identity: "file:/Users/dustinapodaca/Code/git/Client Work/lashedink/public/v2/index.html"
target_fingerprint: "sha256:a4a4bf39492faa965ef56842875048c1b0935c67d7a2d2e42973752283151662"
target_path: /Users/dustinapodaca/Code/git/Client Work/lashedink/public/v2/index.html
timestamp: 2026-12-08T01-59-58Z
slug: public-v2-index-html
---
# Critique: v2 vs D redesign prototypes (2026-12-07)
Method: dual-agent (separate design reviews of v2 and D, detector + browser evidence, motion review with recorded frames at 390/1440). Dev-server numbers.

Pick: D as the base, bring over from v2 the per-service fact rows, phone service photo cards, Instagram pause control, desktop services-list sizing.

Scores: v2 24/36, D 23/36 (heuristic 7 n/a). Separate reviewers; the gap is noise.

## Shared priority issues
- [P1] No prices or durations anywhere.
- [P1] Permanent makeup "Book X" buttons go straight to Square, contradicting consult-first copy.
- [P1] Menu photos (~1 MB) load eagerly on every page; all JPEG, no WebP/srcset.
- [P1] Hero load-in clip-path fights the scroll timeline: face shows, snaps shut, re-rises; first paint flashes the finished hero.
- [P2] Page transition holds every internal click ~1.27s.
- [P2] Policies end on penalties right before Book; v2 puts penalties before reviews.
- [P2] Placeholders and false claims: "Photo coming from Tati", aftercare placeholder, Privacy href="#", fake form send, "updates on its own" Instagram strip.
- Copy: slogans ("Cosmetic Artistry", "Where skilled hands...", "Natural and subtle to bold and dramatic"); reviews and 5.0/12 rating unverified; Denver vs Englewood.

## D-specific
- [P2] Results photo .c overlaps the band 126px at 1440 (index.html:55), beside a ~240px empty band.
- [P2] Mobile hero scene ends on the top of Tati's head under a scrim; pin 150%.
- [P2] Quote crossfade overlaps two 86px quotes (index.html:97-98).
- [P2] Lightbox: no motion; shrinks photo on mobile (326 vs 350px).
- [P2] Mobile services list has no photos (.svc-pic display:none).
- [P3] Ghost side arches, nav hides Book now, thread hidden <1100px, thread label layout thrash, side-tab border on .pmu.

## v2-specific
- [P1] Services auto-opens the policies modal at 700ms (services.html:151).
- [P1] .page-head loses side padding on services/info (h1 at x=0 at 390).
- [P1] Mobile first load 3.4 MB; ~1.85 MB desktop-only svcFrame images.
- [P2] Services pin 420% (~3,780px); hero pin 170%, statement hidden ~900px.
- [P2] Wordmark slides under the nav on scroll (index.html:486).
- [P2] Per-section background swap causes mid-scroll contrast dips (1.11-2.26:1).
- [P2] Pinned arch under nav at 1024; mobile svc cards flush left (no scroll-padding).
