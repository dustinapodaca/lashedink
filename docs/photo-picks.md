# Photo picks for version D+ (Dec 10, 2026)

Swap these photos in version D+. **Leave the home hero arches alone.** Dustin is still deciding the
Brows and Lashes arches, and the middle arch stays IMG_22212 as it is now.

The rule for the home page: no client's full face. Tati's face is the only one shown. Everything
below is an eye, brow or lips close-up, or Tati.

Run every new image through the WebP pipeline with `responsive()` (see the `site-images` skill),
write a true alt for each, and run the image audit before and after. The originals are in
`assets/images-src/`, and the Instagram photos are already in `public/assets/instagram/`.

## Home page

| Spot | Now | Use | Source |
|---|---|---|---|
| Statement band ("Where skilled hands and an eye for detail…") | band-mirror.jpg (repeats the hero photo) | Tati smiling as she works, IMG_22052 | `assets/images-src/picks/statement-band-tati.jpg` (2000×1018, already cropped from `assets/images-src/photoshoot/IMG_22052.jpg`). Her face is in the center, so keep the words to one side or check the scrim. |
| Results, "Natural and subtle to bold and dramatic." | ba-lash1, ba5, ba3 | ba-lash1, brow4, lip-01 | Keep ba-lash1. `assets/images-src/old-site/brows/brow4.jpg` (1440, brow before and after) in place of ba5. `public/assets/instagram/lips/lip-01.jpg` (red lips before and after) in place of ba3. |
| Services list covers (home only) | s-combo, s-lipblush, s-powder show full faces | Combo: `assets/images-src/picks/home-cover-combo.jpg` (1200 square). Lip blush: `public/assets/instagram/lips/lip-03.jpg`. Powder: `assets/images-src/picks/home-cover-powder.jpg` (950 square). | Home page only. The Services page keeps its own covers. The other covers are already close-ups. |
| Full-width band | hero-lash.jpg | Keep | |
| Tatiana Herran section | tati-work.jpg (IMG_22212, a third use of the hero photo) | Tati's portrait on black | `assets/images-src/old-site/aboutPic.jpg` (900×1125, same 4:5 shape as now) |
| @lashed.ink strip (fallback until the live feed is on) | ig1, ig12, ig4, ig10, ig7, ig9, ig2, ig13 | In this order: lash-01, brow-02, lash-18, lip-03, lash-09, brow-06, lash-13, lip-01 | `public/assets/instagram/{lashes,brows,lips}/`. ig1, ig2 and ig4 are full-face before and afters. |

## Services page

Replaced on Dec 11, 2026 by the owner's `services-before-afters.md`: the "Recent before and afters" strip
shows these 24, in this order. The first 8 are the strongest (open eyes, clean skin, good color, a clear
difference). None shows a full face. Tiles stay at strip size (`SLOT.baDplus`); pause button and lightbox
kept.

1. lashes/lash-33, 2. brows/brow-04, 3. lips/lip-01, 4. lashes/lash-43, 5. brows/brow-47,
6. lashes/lash-48, 7. brows/brow-28, 8. lashes/lash-41, then 9. brows/brow-02, 10. lashes/lash-39,
11. brows/brow-18, 12. lips/lip-04, 13. brows/brow-10, 14. lashes/lash-49, 15. brows/brow-17,
16. brows/brow-56, 17. d/ba-lash1, 18. brows/brow-51, 19. old-site brow4, 20. lips/lip-03,
21. lashes/lash-32, 22. brows/brow-60, 23. lashes/lash-36, 24. brows/brow-06.

Instagram ones are `/images/instagram/<folder>/<name>.jpg`. The old-site `brow4.jpg` (1440 px) was
copied into the pipeline as `assets/images-src/picks/ba-brow4.jpg` (key `/images/picks/ba-brow4.jpg`),
since `old-site` isn't deployed. Alt text for each is in `src/app/(dplus)/dplus/services/page.tsx`.

## About page

No changes. Keep tati-smile (IMG_22052) at the top, tati-gloves and studio-lash in the studio
section, and the small "At work" tiles. If you want to rotate the tiles, the better process shots
are lash-68 to lash-78.

## Info and Contact

Info: no change (studio-01 stays). Contact: add `public/assets/instagram/studio/studio-01.jpg` (the
studio door with the Lashed.Ink sign) beside the address, alt "The Lashed.Ink studio entrance".

## Check

Viewport screenshots at 390, 768, 1024 and 1440 while scrolling the home and Services pages. Confirm
no full client faces remain on the home page, the hero is unchanged, and the image audit is clean.

## Home service photos and Services lead photos (2026-12-11, owner)

The owner asked for the most attractive shot of each service on Home, and for the four most attractive photos to come first in each Services row. These are Claude's picks.

| Service | Home (4:5 arch, desktop list and phone card) | First four on Services |
|---|---|---|
| Classic | lash-27 | lash-27, s-classic, l1, lash-26 |
| Hybrid | lash-07 | lash-07, lash-20, lash-23, lash-58 |
| Volume | s-volume (unchanged) | s-volume, lash-21, lash-30, lash-24 |
| Microblading | brow-18 | brow-18, brow-06, brow-48, brow-17 |
| Powder | picks/home-cover-powder (unchanged) | s-powder, brow-47, brow-10, brow-08 |
| Combo | brow-51 | brow-51, brow-28, brow-60, brow-27 |
| Corrections | brow-49 | brow-49, brow-55, brow-74, brow-33 |
| Brow tint and lamination | d/tati-gloves (no tint photos) | none (row has no photos) |
| Lip blush | lip-04 | lip-04, g2, lip-09, lip-08 |
| Lip neutralization | s-darklip (only photo) | s-darklip |

Home still shows close-ups only, with no full faces. The Instagram originals are 656 to 929px wide, so the new Home crops are a little softer than the 1000px+ prototype covers they replace. Now unused: d/s-hybrid-arch, picks/home-cover-combo and d/s-corrections.
