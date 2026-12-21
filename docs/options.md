# Options that are live

## Warmer words: hero line, Tatiana section, About bio (2026-12-17, branch `v4`)

The owner found the hero line cold, and sent the bio Tati liked (her own text, screenshot 2026-12-17). Her bio is
rewritten plain in her voice: kept her more than seven years, her range from soft and natural to bold and dramatic, and
why she does it (helping people feel confident); left out "recognition as a top beauty specialist" and "proven track
record" until there's something to point to. The full version is on About; Home's Tatiana section has a short one.
Owner picked `herocopy=welcome` and `tati=tati` for Home (2026-12-17). Home's Tatiana text and About's `tati` bio then read the same, so About got `bio=detail` (three titled parts that go further than Home); Owner then picked `bio=short` for About (2026-12-17). Undo tag `safe-2026-12-17-before-warm-copy`.

| Param | Values | Default | What each is |
|---|---|---|---|
| `herocopy` (Home) | `current` \| `warm` \| `welcome` \| `together` | `welcome` (owner, 2026-12-17) | The line under "Shaped to you.": `warm` "I'm Tatiana Herran, a licensed esthetician in Denver. Soft and natural or bold, I'll help you find the look that feels like you." (`http://localhost:3000/?herocopy=warm`), `welcome` "Hi, I'm Tati. For more than seven years I've helped people feel confident with lashes, brows and lips made for their features." (`http://localhost:3000/?herocopy=welcome`), `together` "I'm Tati, a licensed esthetician in Denver. Tell me what you love and what you'd change, and we'll plan your look together." (`http://localhost:3000/?herocopy=together`). Same line count as current at 390 (3) and 1440 (2). In the option bar under Hero, "Line". |
| `tati` (Home) | `current` \| `tati` | `tati` (owner, 2026-12-17) | Tatiana Herran section's two paragraphs: `tati` is the short version of Tati's bio (`http://localhost:3000/?tati=tati`). Option bar: Tatiana, "Text". |
| `bio` (About) | `current` \| `short` \| `titled` \| `steps` \| `letter` \| `detail` | `short` (owner, 2026-12-17) | The text under "One artist, private studio...". Owner: `detail` was a little too much, asked for a happy medium in a few versions (2026-12-17). Facts from the site, her Square booking page (free consultation "so that I can make sure you are a good candidate", by phone if no previous permanent makeup) and the owner (seven-plus years); nothing public on her training or background, so none invent it. `short` two paragraphs, how it starts and where (`http://localhost:3000/about?bio=short`); `titled` Me, How I work, The studio, a sentence or two each (`http://localhost:3000/about?bio=titled`); `steps` a first permanent makeup visit: consultation, the day, six weeks later (`http://localhost:3000/about?bio=steps`); `letter` one larger centred paragraph to someone new to it (`http://localhost:3000/about?bio=letter`); `detail` the long first try (`http://localhost:3000/about?bio=detail`). 52 to 79 words each (detail about 170). `tati` was removed: Home now has it. Dock: "Bio" (with the Manifesto story). |

## Home services as a pinned reel (2026-12-16, branch `v4`)

After a screen recording the owner sent of three variants of one scroll section, three more values of the
`services` switch (`ServicesReel.tsx`, `styles/services-reel.css`). Each pins on the cocoa background and steps
through lashes, brows and lips as you scroll, at every size; each service holds for about half a step after its words are in, before the next photo wipes in, and the photos drift about half as fast inside their frames (owner, 2026-12-16; the pin is 3.1 screens, was 2.4). Photos: `d/lash-cover`, `d/s-powder`,
`picks/cin-lips-lip05`. `arch-frames` is the default (owner picked it, 2026-12-16); `cinema` was before and stays an option. With reduced motion, the three services
stand side by side, stacked on phones. All three move as in the recording (owner, 2026-12-16): the arch (or frame) comes in as it rises into place (on
every screen it glides up from lower down at full size, no zoom, owner, 2026-12-16); as it leaves it glides on up at full size, the way in reversed (owner, 2026-12-16; phones grew from 60% and everything shrank to 75% before), every photo keeps drifting up in its frame while it shows, and the words
come in line by line (title, text, link) from masks and leave upward. On desktop the arch in `arch` and `arch-frames` is a longer
window, 3:5 (420 by 700 at 1440); its Lashes photo is the after half of old-site `lash3` (`picks/reel-lash3-after`, owner, 2026-12-16), set a little low in the arch, its Brows photo the old site's `powderCover` turned 30°, cropped to the near brow and mirrored so she faces the small photo (`picks/reel-brow-powder30`, owner, 2026-12-16; before it brow-28's bottom photo turned upright, `picks/reel-brow28-bottom`, and the top of `brow-32`), and its Lips photo the after half of `tati/lips-1` (`picks/reel-lips1-after`, owner, 2026-12-16), taller than the site's other arches (owner, 2026-12-16: first 4:7, then slightly
wider); phones keep 2:3.

| Key | What it does |
| --- | --- |
| `arch` | Their Variant 1. One arch in the middle; the next photo wipes up inside it, a fine line with a dot traces round the arch as you go, the words sit beside it and swap sides. Phones and upright tablets: words under the arch |
| `frames` | Their Variant 3. A tall photo with a small one of the next service at its foot; both wipe up together, the words at the bottom left slide up out of a mask |
| `arch-frames` (default, owner picked it 2026-12-16) | The two together. Variant 1's arch, tracing line and words beside it swapping sides, with a second photo of the same service in a larger rounded rectangle (3:4) beside the arch on the side away from the words, like the Services page on desktop: `instagram/lashes/lash-30` (owner, 2026-12-16; was `lash-24`), `d/b1` (owner, 2026-12-16; briefly `instagram/brows/brow-12`, before that `picks/cin-brows-powder3`), `tati/lips-cinema` (owner, 2026-12-16; was `picks/cin-lips-lip03`; drawn 8% taller than its frame and drifting up and down, no longer panning sideways, owner, 2026-12-16; at first it showed the next service, and before that it was a small arch at the foot with the words at the bottom left). Phones and upright tablets: just the one arch, as in `arch` (owner, 2026-12-16) |

Links: http://localhost:3000/?services=arch#services, `?services=frames#services`, `?services=arch-frames#services`, the old default `?services=cinema#services`.

**`rows`** (2026-12-17, `ServicesRows.tsx`, `styles/services-rows.css`): after vooban.com's "IA générative" section
(the owner's screen recording; timing and distances measured on their live page). Paper section; each service is a
tan bar with the arch on its side (round end on the left). The arch end is a photo of the service, a third of the row
wide, like Vooban's number panels (lash-30, d/b1, tati/lips-cinema; the owner chose the before and after for
lips, 2026-12-17, over picks/reel-lips1-after). No hard line where a photo ends (owner, 2026-12-17): a canvas reads
the colours down the photo's right edge as cropped on screen, in 16 bands, and lays them over the tan as a
top-to-bottom gradient fading out to the right; the photo's last 64px fade into it, and the fade gets longer as
the bar slides out. Desktop rows start a third in, as on Vooban (owner, 2026-12-17; 22% for a while, which made the staircase
too flat: about 80px between neighbouring rows at 1440, now about 120, Vooban's about 130), photos 30% wide; the name, text and link sit in the bar's
right third (under the bar up to 860px). Rows 320px tall at 1440, like Vooban's (owner, 2026-12-17: photos inside
the arches, thicker; the name was large inside the bar at first). Each bar starts a third of the way in when its top is 80% down the screen and slides
out the whole time it crosses, reaching full width as it leaves the top, so the three stand as a staircase while you
scroll. Phones move too, starting 24% in (Vooban's phones don't move). Reduced motion: full-width bars.
Link: http://localhost:3000/?services=rows#services

**Photo edge in `rows`: `?rowsedge=`** (2026-12-17, `ROWS_EDGE` in `ServicesRows.tsx`, `.svr[data-edge]` in
`styles/services-rows.css`; dock group "Photo edge" when services is rows). The owner asked what else could lose the
hard line where each photo ends, then for all of them to compare.

| Key | What it is |
| --- | --- |
| `current` (default until the owner picks) | Gradient: the photo's edge colours, read from it, fading into the tan (above) |
| `feather` | The photo, 34% of the row, fades straight into the tan over its last 48%; nothing in between (owner, 2026-12-17: slightly less feather; was 40% wide fading over 60%) |
| `glow` | The same photo mirrored and blurred 64px behind its softened end, fading into the tan |
| `capsule` | Both ends round: the photo is a pill set 10px inside the bar; crisp edge |
| `gap` | The photo is the arch's head, then a 6px paper gap, then the tan bar; crisp edge |
| `under` | The photo runs under the bar (64% of it) with a tan wash over it, solid before the text; lips zoomed from the bottom so the before/after seam (51% down) stays out |
| `tint` | Crisp edge, but each bar is the tan mixed 24% with its photo's average colour |

Links: http://localhost:3000/?services=rows&rowsedge=current#services, `feather`, `glow`, `capsule`, `gap`, `under`,
`tint` (same URL, change the last value).

## Home review cards background (2026-12-16, branch `v4`)

`?reviewbg=` on Home, with the default review rail (`proof=rail`); also in the options panel ("Review cards"). Each is
a very slight gradient from the paper the cards are now into the site's nude tan (`--sand`, #F1E8E0), mixed 70% of
the way, so the card stays light on the paper section (`styles/options.css`, `.words-rail[data-reviewbg]`). The owner
asked for six (2026-12-16), over the usual four a round.

| Key | Name | What it does |
| --- | --- | --- |
| `g1` | Rise | Paper at the top to tan along the bottom |
| `g2` | Foot | Paper through the quote, the tan only under the name |
| `g3` | Corner | Tan gathered in the bottom right corner |
| `g4` | Diagonal | Paper top left to tan bottom right |
| `g5` | Glow | A tan light from the top left, fading out |
| `g6` | Crown | Tan along the top behind the quote's opening, paper below |
| `current` (default until the owner picks) | Flat | The paper card as it was |

Links: http://localhost:3000/?reviewbg=g1#words ... `?reviewbg=g6#words`, `?reviewbg=current#words`.

## Home review quote mark: `?quotemark=` (2026-12-17)

On the default card (c5). Black read too intense; the owner wants it elegant and minimal, keeping the tan initials.
`QUOTE_MARK` in `HomeExperience.tsx`, `.words-rail[data-quotemark]` in `styles/options.css`; in the bar under Reviews.

| Key | What it is |
| --- | --- |
| `current` | Black (`--ink`), full size (150px at 1440) |
| `q1` | Taupe (`--line-strong`), full size |
| `q2` | Black, about half the size (80px at 1440) |
| `q3` (default, owner picked it 2026-12-17) | Taupe, half the size |
| `q4` | Thin taupe outline, half the size |

Links: http://localhost:3000/?quotemark=q3#words (change the value for the others)

## Home review card style (2026-12-17, branch `v4`)

`?reviewcard=` on Home, with the default review rail (`proof=rail`); also in the options panel ("Review card style").
The owner found the cards flat even with the `?reviewbg` gradients, so this round changes the cards themselves
(`REVIEW_CARD` in `HomeExperience.tsx`, looks in `styles/options.css`, `.words-rail[data-reviewcard]`). While one is
set it takes over from `?reviewbg`. In c1, c2 and c4 the opening quote mark sits large above the quote, and
short quotes are set larger (`data-len`, by length), so the gap above the name drops from about 100px to about 40px
on desktop. In every style the big quote mark is the deeper tan (`--sand-deep`, #E4D6C9; owner, 2026-12-17, was rose).

| Key | Name | What it does |
| --- | --- | --- |
| `c1` | Tan | Filled with the nude tan (`--sand`), no outline; large tan quote mark, short quotes larger |
| `c2` | Cocoa | The footer's cocoa with cream words; same quote mark and sizing |
| `c3` | Header | The outlined paper card with a top row: the reviewer's initial in a tan circle, the name, five rose stars and "Google"; the quote under it, what they had done at the foot (left off when it only said "Google review") |
| `c4` | Mixed | Paper (outlined), tan and cocoa in turn along the rail; same quote mark and sizing as c1 |
| `c5` (default, owner picked it 2026-12-17) | Tan outline | c1 as an outline (owner, 2026-12-17: clean and minimal, no pink in the card since the stars above the rail carry it): the paper card with a tan hairline (`--sand-deep`), the big tan quote mark, short quotes larger, and at the foot the reviewer's initial in a tan circle beside the name and service, no stars (owner, 2026-12-17) |
| `h1` | Outline | Hybrid (2026-12-17, after the owner found the solid tan and cocoa abrupt): the outlined paper card, the reviewer row (initial, name, stars, Google) on top with the big tan quote mark hanging in the top right corner, short quotes larger, what they had done at the foot |
| `h2` | Lifted | h1 with no outline, lifted off the page on a soft shadow (Superpower on Mobbin) |
| `h3` | Signed | The outlined paper card; big quote mark above the quote, the reviewer row signed at the foot under a hairline (Craft, Fresha) |
| `h4` | Bubble | The outline goes round the quote only, as a speech bubble with a tail pointing down to the reviewer row under it (Sprout Social) |
| `current` (the default before c5) | Plain | The outlined paper card as it was |

Links: http://localhost:3000/?reviewcard=c1#words ... `?reviewcard=c5#words`, the hybrids `?reviewcard=h1#words` ... `?reviewcard=h4#words`, `?reviewcard=current#words`.

## Home services reel background (2026-12-16, branch `v4`)

`?reelbg=` on Home, with any of the reels (`?services=arch-frames`, the default, `arch`, `frames`); also in the option
dock as "Services background". Twenty backgrounds (ten from 2026-12-16, ten more 2026-12-17) between the About page's darkest brown (`--photo-bg`, #140F0C) and the
cocoa the reel is now (#231B17), with a warmer cocoa (#33261F) for light, after dark sections on Mobbin. The nav
takes each one's top colour (`data-bg`), so it meets the reel without a band. Options and default: `REEL_BG` in
`ServicesReel.tsx`; the gradients: `styles/services-reel.css`. Undo tag: `safe-2026-12-16-before-reelbg`.

| Key | Name | What it is |
| --- | --- | --- |
| `current` | Solid cocoa | As it was before |
| `g1` | Fall | Darkest brown at the top, cocoa at the bottom |
| `g2` | Rise | Cocoa at the top, darkest brown at the bottom |
| `g3` (the default before g14, 2026-12-16) | Spotlight | A wide warm light round the arch, falling off to a dark brown at the edges; lighter overall than first made, cocoa along the top and bottom (owner, 2026-12-16) (Clay, Daylight) |
| `g4` | Halo | Cocoa, with a small warm glow behind the arch |
| `g5` | Floor light | Darkest brown, a warm pool of light at the foot (Assembly Coffee) |
| `g6` | Glow above | A warm light from above the arch, falling off to the darkest brown (Fey) |
| `g7` | Diagonal | Darkest brown at the top left to warm cocoa at the bottom right |
| `g8` (the default before g3, 2026-12-16) | Vignette | Cocoa in the middle, darkening gently to every edge |
| `g9` | Horizon | Darkest brown for the top half, rising to a warm cocoa at the foot (Ghost) |
| `g10` | Two lights | Darkest brown with two soft warm lights, low left and high right |
| `g11` | Dawn | Dark above, a warm light rising from the floor behind the photo (Antimetal) (added 2026-12-17, with g12 to g20) |
| `g12` | Taupe | Lighter and softer all over, a warm taupe-brown easing to cocoa at the edges |
| `g13` | Grain | Spotlight with a fine film grain (In Common With, Ghost) |
| `g14` (default, owner picked it 2026-12-17) | Margins | Spotlight with two hairlines down the page margins (Grok) |
| `g15` | Echo | Spotlight with five arch outlines round the photo's arch, fading out and down (made for the site) |
| `g16` | Blush | Cocoa with a rose-brown light low left and a warm one high right (Fey) |
| `g17` | Mesh | Three wide, soft lights blended: tan-brown, rose-brown, deep brown (Fuser) |
| `g18` | Lamplight | An amber light from the top left corner (In Common With, Daylight) |
| `g19` | Dots | Spotlight with a fine, faint grid of dots (Cloudstudio) |
| `g20` | Beam | A column of light falling from above onto the photo (Telepathic Instruments) |

Links: http://localhost:3000/?reelbg=g1 through `?reelbg=g20`, and `?reelbg=current`. g11 to g20 are all cocoa along
their top and bottom, like Spotlight. Undo tag for g11 to g20: `safe-2026-12-17-before-reelbg2`.

## Footer background (`?footbg=`, every page)

Ten backgrounds for the footer to compare with its solid cocoa (2026-12-16). `?footbg=f1` through `?footbg=f10` on any page,
`?footbg=current` to go back; the pick is kept in localStorage (like `?font=`), so it follows from page to page. Also a
"Footer background" group in the Home option dock. The list is `src/lib/footBg.ts`, the looks are in `site.css`
(`html[data-footbg]`), set before paint by `HeadScript`. Each starts from the footer's own top colour (cocoa; About's is the
darkest brown), so the brown round the page card as the footer rises meets it without a seam. Default: `f4`, Vignette (owner
picked it, 2026-12-16; was `current`, the solid cocoa). Undo tag: `safe-2026-12-16-before-footbg`. Ideas from Mobbin: Daylight, Luma, Antimetal.

| Key | Name | What it is |
| --- | --- | --- |
| `current` | Solid cocoa | As it was |
| `f1` | Sink | Cocoa for the top quarter, darkening to near black under the wordmark |
| `f2` | Ember floor | A warm glow rising from the foot, behind the wordmark (Daylight) |
| `f3` | Spotlight | A warm light behind the heading and buttons, darkening downwards (pairs with the reel's Spotlight) |
| `f4` (default, owner picked it 2026-12-16) | Vignette | Cocoa in the middle, darkening gently to the edges |
| `f5` | Corner glows | Warm glows in both bottom corners, dark between (Daylight) |
| `f6` | Wine | Cocoa at the top left to a deep wine brown at the bottom right (Luma) |
| `f7` | Dusk | Cocoa, warming through the middle, darkest at the foot |
| `f8` | Rose hint | Darkening downwards, a faint glow of the site's rose behind the wordmark |
| `f9` | Two lights | Darkest brown with soft warm light behind the heading and behind the wordmark |
| `f10` | Horizon | Darkening downwards, with a thin warm line of light across the wordmark (Antimetal) |

Links: http://localhost:3000/?footbg=f1 through `?footbg=f10`, and `?footbg=current`.

## Text font, every page (2026-12-16, branch `v4`)

Jost is the default again, for now (owner, 2026-12-16; Satoshi was the default earlier that day and may come back when
the owner shows Tati). Satoshi (Fontshare variable WOFF2, in `src/app/fonts/` as shipped) stays switchable, and the
switcher stays for trying other faces later, but it no longer shows on load: only with `?font=` in the address, or while
a face other than the default is picked (owner, 2026-12-16). Picks are kept under a new key (`lashedink-font-2`), so
choices of Satoshi made before the change don't stick. General Sans and Switzer were compared and dropped the same day (tag
`fonts-general-switzer-option`). Headings stay Fragment Serif. `?font=` on any page, or the "Text font" switcher on
the right edge of every page when it shows; the choice is kept in localStorage and applied before first paint (`HeadScript`). The
faces and weights are in `site.css` (`html[data-font]`), the switcher is `src/components/FontToggle.tsx`.

Weights are matched to how dark Jost reads at each use (measured: stem thickness against x-height). Sizes: one step
larger above 900px, the earlier size up to 900px (owner, 2026-12-16), through size-adjust on two faces of each file.

| Key | Face | Size above 900px / up to 900px | Text / buttons, links / small labels |
| --- | --- | --- | --- |
| `satoshi` | Satoshi | 102% / 96.2% | 460 / 650 / 800 |
| `current` (default, owner, 2026-12-16) | Jost | 106% / 100% | 400 / 500 / 600 |

Links: http://localhost:3000/?font=satoshi, http://localhost:3000/?font=current. When the owner settles: keep the
pick as the default in `site.css`, delete the other face from `layout.tsx` and `src/app/fonts/`, remove FontToggle and
the `?font` lines in HeadScript, and keep the `--w-*` weights. Tag before: `safe-2026-12-16-before-fonts`.

## Home services: the photo behind each service (2026-12-14, branch `v4`)

Only on `?services=cinema`, which is no longer the default (2026-12-16). The owner asked for four photo options per service for the desktop cinema section (901px and up; phones show
cards). The photos and their notes are in `src/versions/dplus/cinemaPhotos.ts`, one switch per service, with
"Lashes photo", "Brows photo" and "Lips photo" groups in the Home dock. `current` stays the default until the owner
picks; 1 is my pick for each. The brows and lips options are the "after" half of stacked before-and-after photos
(`assets/images-src/picks/cin-*.jpg`), so no seam crosses the screen.

| Parameter | Values | Default | Photos |
| --- | --- | --- | --- |
| `lashbg` | `current` \| `1` \| `2` \| `3` \| `4` | `current` | 1 `lash-24` volume fan, 2 `classic-3` (sharpest, mask at the edge), 3 `hybrid-cover`, 4 `volume-1` (mask strap) |
| `browbg` | `current` \| `1` \| `2` \| `3` \| `4` | `current` | 1 `powder-3` after, 2 `brow-28` after, 3 `b2` after, 4 `powder-4` after |
| `lipbg` | `current` \| `1` \| `2` \| `3` \| `4` | `current` | 1 `lip-05` after (deep red), 2 `lip-04` after, 3 `lip-03` after (coral), 4 `lip-08` after |

Side by side: http://localhost:3000/compare/photos. On the page: `http://localhost:3000/?lashbg=1&browbg=1&lipbg=1#services`.

## Home hero: how the side arches come in (2026-12-14, branch `v4`)

`/?sides=` in `HomeExperience.tsx` (`SIDES_OPTIONS`), with a "Side arches" group in the dock. Every size: desktop's
brows and lashes arches and the phone badges. All start 0.42s after Tati's photo starts rising.

| Key | What it does |
| --- | --- |
| `current` | A flat edge rises inside each arch, the way Tati's photo does |
| `fan` | Swung in toward Tati round a hub below her, they fan out to their places. Desktop: from behind her |
| `peek` (default, owner picked it 2026-12-14) | Desktop: tucked behind Tati, they pop out to the sides with a small overshoot, like the menu's eye from its line. Phones: they come straight up from the bottom edge and settle, no overshoot (owner, 2026-12-14) |
| `bloom` | The arch frame grows up from its baseline over a photo that stays still, with a small overshoot |
| `unfold` | Edge-on, hinged on the side next to Tati, they swing open like doors |

Links: http://localhost:3000/?sides=fan, `?sides=peek`, `?sides=bloom`, `?sides=unfold`, `?sides=current`.
On phones the badges overlap Tati's corners in front of her, so fan and peek play in front there.

## Home hero on phones (2026-12-13, branch `v4`)

The owner felt the single phone arch puts only Tati's face up front, where desktop balances her with the brows and
lashes arches. Four phone versions bring the work back. They are more values of the `hero` switch; from 681px up
each one is the three-arch hero (`logo-arch`) exactly, so only phones (680px and down) differ. They picked
`arch-badges` (2026-12-13), now the default; `logo-arch` is the single phone arch from before. Fan stays an option.
Eye-closed work photos (a powder brow, lashes being applied) were tried in the side arches and turned down; they
use the same brows and lashes close-ups as desktop. All open into the full-screen portrait on scroll as today.

| Parameter | Values | Default | Links |
| --- | --- | --- | --- |
| `hero` | `arch-fan` \| `arch-badges` \| `arch-pair` \| `arch-cycle` (plus `logo-arch`, `logo-mono`, `logo-triptych`, `current`) | `arch-badges` | `arch-fan` three overlapping arches, brows and lashes lower behind Tati (`http://localhost:3000/?hero=arch-fan`), `arch-badges` Tati's arch with two small arches on its bottom corners (`http://localhost:3000/?hero=arch-badges`), `arch-pair` Tati and the lashes side by side (`http://localhost:3000/?hero=arch-pair`), `arch-cycle` one arch fading Tati, brows, lashes every 12s, Tati only with reduced motion (`http://localhost:3000/?hero=arch-cycle`), the single arch from before (`http://localhost:3000/?hero=logo-arch`). Open on a phone or at 390px wide. |

## Info, Finding the studio card (2026-12-13, branch `v4`)

The owner found the boxed studio card rough and asked for options. All four show the whole square photo at a sharp
size, the address on two lines with state and zip, and directions that open in a new tab with an arrow. They picked
`caption` (2026-12-13), now the default, with the sign raised a little above centre. Only on the default prep layout (`prep=tabs`).

| Parameter | Values | Default | Links |
| --- | --- | --- | --- |
| `find` | `plate` \| `caption` \| `cocoa` \| `compact` \| `current` | `caption` | `plate` no box, photo then words and a directions row (`http://localhost:3000/info?find=plate#prep`), `caption` the address over the bottom of the photo with a round directions button (`http://localhost:3000/info?find=caption#prep`), `cocoa` dark panel like Contact's with a directions row and an hours row (`http://localhost:3000/info?find=cocoa#prep`), `compact` small photo beside the words between hairlines (`http://localhost:3000/info?find=compact#prep`), `current` (`http://localhost:3000/info#prep`). `?compare=1` shows the switcher. |

## Contact header above the form (2026-12-13, branch `v4`)

The owner asked for the header above the Contact form centred again, after v3, in three versions, and picked `centred`
(2026-12-13), now the default. On desktop (861px and up) none of them show the phone number or Get
directions, which are in the panel beside the form; phones keep them under the lead.

| Parameter | Values | Default | Links |
| --- | --- | --- | --- |
| `head` | `classic` \| `compact` \| `centred` \| `current` | `centred` | `classic` v3's centred header with a short rule (`http://localhost:3000/contact?head=classic`), `compact` smaller title, two-line lead, form starts higher (`http://localhost:3000/contact?head=compact`), `centred` full-size title, two-line lead (`http://localhost:3000/contact?head=centred`; it was `dot`, with the rose brand dot, until the owner asked for it without), `current` left-aligned (`http://localhost:3000/contact?head=current`). `?compare=1` shows the switcher. |

## Scrollytelling Round 2 — Hero Evolutions & Brand-New Services (2026-12-12, branch `antigravity-design-test`)

Owner kept logo-first hero simplicity (no nav logo at scroll 0), `results=marquee`, and `proof=rail`, and asked for refined evolutions of the current arch hero plus 3 brand-new editorial Services concepts.

- **Comparison Studio:** `http://localhost:3000/compare` (side-by-side with **Scroll Sync**, or single explorer across `1440px`, `768px`, and `375px`).
- **Live floating switcher dock on `/`:** append `?compare=1` (or any option param below); pass `?switch=off` to hide it.
- **Recommended defaults (2026-12-12):** `hero=logo-arch`, `results=marquee`, `services=cinema`, `proof=rail`.

| Parameter | Values | Default | Notes & Direct Dev Links |
| --- | --- | --- | --- |
| `hero` | `logo-arch` \| `logo-mono` \| `logo-triptych` \| `current` | `logo-arch` | `logo-arch` Elevated Current 3-Arch (`http://localhost:3000/?hero=logo-arch`), `logo-mono` Single Monumental Arch (`http://localhost:3000/?hero=logo-mono`), `logo-triptych` Architectural Triptych (`http://localhost:3000/?hero=logo-triptych`), `current` Original 3-arch hero (`http://localhost:3000/?hero=current`) |
| `services` | `cinema` \| `sheets` \| `gallery` \| `current` | `cinema` | `cinema` Full-Bleed Atmospheric Collection Stage (`http://localhost:3000/?services=cinema#services`), `sheets` Sticky Stacking Editorial Category Sheets (`http://localhost:3000/?services=sheets#services`), `gallery` Sticky Intro + 2-Up Photographic Lookbook (`http://localhost:3000/?services=gallery#services`), `current` Original stepped list (`http://localhost:3000/?services=current#services`) |
| `results` | `marquee` \| `depth` \| `current` | `marquee` | `marquee` Pinned Horizontal Editorial Reel (`http://localhost:3000/?results=marquee#results`), `depth` Parallax Contact Sheet (`http://localhost:3000/?results=depth#results`), `current` Original grid (`http://localhost:3000/?results=current#results`) |
| `proof` | `rail` \| `scale` \| `current` | `rail` | `rail` Scroll-Gliding Proof Rail + Instant 5.0 (`http://localhost:3000/?proof=rail#words`), `scale` Scroll-Reveal 2-Quote Pair + Rulebook (`http://localhost:3000/?proof=scale#words`), `current` Original carousel (`http://localhost:3000/?proof=current#words`) |

**Files added for this round:** `src/versions/dplus/HomeExperience.tsx`, `src/versions/dplus/styles/options.css`, `src/versions/dplus/CompareStudio.tsx`, `src/versions/dplus/styles/compare.css`, `src/app/(dplus)/compare/page.tsx`.

---

## Archive: 2026-12-11 settled decisions

> **2026-12-11: the version choice is settled.** The owner kept D+ only. v2, the `?version=` switch, the
> proxy that served it and the compare pages were removed; tag `v2-final-2026-12-11` has them. The section
> below is the history.

## Home results photos: decided (owner, 2026-12-11)

In "Natural and subtle to bold and dramatic." the owner picked two of Tati's emailed photos: `picks/lash-ba-pads`
(Lash extensions, before on eye pads and after) and `picks/brows-upward` (Brows, a client looking up). They replaced
d/lash-cover and d/b4 there, and the `?lashes` and `?brows` switches were removed. The other options tried (brow-47,
s-powder, brow-71) are at tag `safe-2026-12-11-before-hires-swap`.

## Footer links: decided, dots (owner, 2026-12-11)

One row of small spaced capitals with a dot between, on every screen (the serif row before it wrapped "Contact" to a
second row below 390px). The `?foot=` switch and the other options (current, fit, list) were removed; tag
`safe-2026-12-11-before-remove-switches` has them.

## Redesign version: v2 or D+ (2026-12-07)

The whole site comes in two versions while the owner refines toward one. Every page has both, on one
URL param: `?version=v2` or `?version=dplus`. The pick is remembered in a cookie (90 days), so links
inside the site stay on that version. **D+ is the default** (Dustin picked it over D on 2026-12-07).
The plan from here is one version, built from the parts the owner likes in each.

| Key | Version | Links (dev) |
| --- | --- | --- |
| `v2` | Lashed.Ink v2 ("The Arch"): Newsreader + Jost, pinned arch hero, service list that drives the photo, reviews carousel, "Before you book" dialog on Services | `http://localhost:3000/?version=v2` |
| `dplus` | D+ (D with v2's parts, added 2026-12-07 after the v2 vs D critique; text font switched to v2's Jost on 2026-12-10, owner): D (Newsreader + Hanken Grotesk, the thread line, typographic service rows), plus v2's home hero layout (2026-12-07), v2's fact rows on each service (Fills, Before, First session, Touch-up, Starts with), the home service list at v2's size with the active description under the sticky photo, and v2's swipeable photo cards for services on phones | `http://localhost:3000/?version=dplus` |

Same for `/services`, `/about`, `/info` and `/contact`.

- **The switch**: a small v2 | D+ control bottom right on every page (`src/components/VersionSwitch.tsx`)
  opens the same page in another version. `?switch=off` hides it for the tab (to show Tati a clean
  page), `?switch=on` brings it back.
- **How it's wired**: `src/proxy.ts` rewrites the public URLs to `/<version>/...`. Each version has its own
  root layout (`src/app/(<version>)/layout.tsx`) so the sets of CSS never mix. The `/v2` and `/dplus`
  paths still open directly but are kept out of search (robots, canonical). The version list,
  labels and photo folders are in `src/lib/versions.ts`.
- **Shared photos**: D+ has no image folder of its own; it uses `public/assets/d/`. Keep that folder
  if D+ wins.
- **Dropped**: Ink (D+ with a tattoo edge: blackletter headings, dark services room, tattoo red) was
  removed on 2026-12-07 because the owner didn't like it; tag `redesign-ink-option`. D itself was
  removed the same day because D+ is the better of the two; tag `redesign-d-option`. An old
  `?version=d` link or cookie now opens D+.
- **Side by side on a phone** (2026-12-10): `http://localhost:3000/compare.html` shows v2 and D+ in two
  phone frames that scroll together (same point in the page, or same distance), with page buttons, phone
  sizes (375, 390, 430, iPad 768), and links that open the page in both. It loads `/v2/...` and `/dplus/...`
  directly, so the cookie never mixes them.
- **Side by side on desktop** (2026-12-10): `http://localhost:3000/compare-desktop.html`, the same viewer
  with desktop screens (1024, 1280, 1440 and 1920 wide), each laid out at full size and scaled down to fit
  both on one screen. "Taller window" keeps the width and fills the height (screen-height sections grow
  with it). Each viewer links to the other.
- Files: `public/compare.html`, `public/compare-desktop.html`, `public/compare.js`, `public/compare.css`,
  kept out of search. Delete all four (and their line in `src/app/robots.ts`) once one version is picked.
- **Default**: `DEFAULT_VERSION` in `src/lib/versions.ts`. Update the comment there (who, when) if it changes.

### When a version is picked

1. Make it the default in `src/lib/versions.ts` and tag the commit (`redesign-<version>-option` for each
   one being removed) so the others can come back.
2. Move the winner's routes from `src/app/(<v>)/<v>/` to the app root, delete the other versions'
   routes and `src/versions/<other>/`, any image folder no remaining version uses, `src/proxy.ts`, the
   switch and `src/lib/versions.ts`.
3. Update this list.

## D+ open menu layout (2026-12-10): decided

The owner said the open menu's links and photo sat too far apart. Four layouts were compared at
`?menu=close|split|rows|cover`; the owner picked **close** (links and arch photo side by side, centred
together on desktop; phones unchanged), now the only menu (`src/versions/dplus/site.css`, "menu on desktop").
The param is gone.

- **Kept for later**: `split` (links on the left half, photo filling the right half; on phones the photo
  fills the space between the links and the address). Tag `menu-split-option` (commit 4442935) has it, with
  `rows` and `cover` too, all behind `?menu=`.

## D+ home colour from Tatiana down: decided, photos (owner, 2026-12-11)

The tan starts halfway down the Instagram photos and runs into Before you book, then the cocoa footer: the page darkens
once, with no stripe. The `?flow=` switch and the `panels` option were removed; tag
`safe-2026-12-11-before-remove-switches` has them.

## D+ footer: decided, `centred` (owner, 2026-12-11)

The owner picked `centred` of four footer layouts (`split`, `columns`, `centred`, `index`, after details.so's Footer 1
but quieter: no marquee, the Lashed.Ink wordmark kept, the page links added). It is now the one footer on every D+
page, each keeping its own heading, note and buttons, with the current page's link in full cream. The `?footer`
switch is gone. The other three are kept at the tag `dplus-footer-four-options`.

**The reveal** (site.js) runs on every page but About: as the footer comes up, the page above it (`[data-foot-card]`:
Before you book on Home and Services, the main content on Info and Contact) draws in from both sides and rounds its
bottom corners, and the footer's content rises from under it. About keeps its own darker footer with no reveal.

