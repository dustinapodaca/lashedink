# Options that are live

## Redesign version: v2 or D (2026-12-07)

The whole site comes in two versions while the owner decides. Every page has both, on one URL
param: `?version=v2` or `?version=d`. The pick is remembered in a cookie (90 days), so links inside
the site stay on that version. **D is the default** (Claude's call on 2026-12-07 because it's the
newest; Dustin hasn't picked).

| Key | Version | Links (dev) |
| --- | --- | --- |
| `v2` | Lashed.Ink v2 ("The Arch"): Newsreader + Jost, pinned arch hero, service list that drives the photo, reviews carousel, "Before you book" dialog on Services | `http://localhost:3000/?version=v2` |
| `d` | D ("Hybrid" of v2 and C): Newsreader + Hanken Grotesk, the thread line and progress bar, v2's nav, typographic service rows, inline "Before you book" | `http://localhost:3000/?version=d` |

Same for `/services`, `/about`, `/info` and `/contact`.

- **The switch**: a small v2 | D control bottom right on every page (`src/components/VersionSwitch.tsx`)
  opens the same page in the other version. `?switch=off` hides it for the tab (to show Tati a clean
  page), `?switch=on` brings it back.
- **How it's wired**: `src/proxy.ts` rewrites the public URLs to `/v2/...` or `/d/...`. Each version
  has its own root layout (`src/app/(v2)/layout.tsx`, `src/app/(d)/layout.tsx`) so the two sets of CSS
  never mix. The `/v2` and `/d` paths still open directly but are kept out of search (robots, canonical).
- **Default**: `DEFAULT_VERSION` in `src/lib/versions.ts`. Update the comment there (who, when) if it changes.

### When a version is picked

1. Make it the default in `src/lib/versions.ts` and tag the commit (`redesign-v2-option` or
   `redesign-d-option`) so the other can come back.
2. Move the winner's routes from `src/app/(<v>)/<v>/` to the app root, delete the other version's
   routes, `src/versions/<other>/`, its images in `public/assets/<other>/`, `src/proxy.ts`, the switch
   and `src/lib/versions.ts`.
3. Update this list.
