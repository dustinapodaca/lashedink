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

| Spot | Now | Use |
|---|---|---|
| "Recent before and afters" | ba-lash1, ba4, ba1, ba2, ba5, ba3, ba6 | ba-lash1, brow4, ba1, brow3, brow5, lash-11, ba6 |

ba2, ba3, ba4 and ba5 show whole faces. Replace them, keeping the order, with
`assets/images-src/old-site/brows/brow4.jpg`, `brows/brow3.jpg`, `brows/brow5.jpg` (old-site
originals, 1440) and `public/assets/instagram/lashes/lash-11.jpg`. Keep the service groups as they
are.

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
