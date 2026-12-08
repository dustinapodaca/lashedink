---
name: client-options
description: How the Lashed.Ink site keeps design and copy alternatives side by side for the owner and the client to compare on the real site. Covers URL switches like /?hero=b, whole-page previews like /home-next, switching the default, and retiring the losers. Use when asked for options, variants, alternatives, "try a few versions", "show me A vs B", "let the client compare", "make X the default", "she picked B", "remove the other options", or before changing any option's default.
---

# Client options

The owner often wants several versions of a piece live at once, so they and the client can
compare them on the real site before choosing. Follow this so every option is discoverable,
the default is always clear, and nothing is lost when a choice is made.

**The list of what's live: `docs/options.md`.** Create it with the first option. Read it first and
update it with every change. If the code and the list disagree, the code wins: fix the list and say so.

## Three kinds of option

1. **A query switch** (most options): one component, a map of versions, and a URL parameter.
   Use it for copy, a section's form, or a hero.
2. **A whole-page preview**: a separate route (`/home-next` -> `src/Pages/HomeNext/`), kept out of
   navigation and marked `noindex`, plus a git tag (`home-next-option`) so it survives cleanups. Use it
   when the alternative changes the layout of the whole page.
3. **A tag only**: when an option is dropped but might come back, tag the commit before removing it
   (`git tag <area>-<name>-option`) and note the tag in `docs/options.md`.

## Adding a query switch

```tsx
// <What this is> (<date>), for the owner to compare at /<page>?<param>=<a>|<b>|<c>.
// <Default> is the default (<who chose it>, <date>).
const OPTIONS = {
  a: { title: '…', lead: '…' },
  b: { title: '…', lead: '…' },
} as const;

const [params] = useSearchParams();
const asked = params.get('<param>');
const opt = OPTIONS[(asked && asked in OPTIONS ? asked : '<default>') as keyof typeof OPTIONS];
```

- **The default is always a real, shippable version.** An unknown or missing value falls back to it.
- **Parameter names say what they switch**, not "v" or "variant". Keys are short and stable (`a`,
  `b2`, `split`), because the owner quotes them back ("go with b2"). Keep `current` for what was live
  before the round started.
- **The comment above the map names the default, who chose it, and when.** Update it whenever the
  default changes.
- One component owns one parameter. Prefix if two sections on a page need the same name.

## Options are whole versions

Each option is a complete version with its own desktop and phone layout, on one param. Never answer
"looks bad on mobile" with phone-only variants under a separate param. Keep the previous version as
one more value.

## Running a round

- Four options at most per round. Lead with the calmest credible forms; give your pick and why.
- Keep the owner's kept forms alongside the new ones in the next round.
- Give every link in the reply (full local URL with the param).
- If an instruction could mean two sets of options, ask in one line before building.

## When the owner picks

1. Make the pick the default and update the comment (who, when).
2. Tag the commit before removing the others if they might come back.
3. Remove the losers and the param if the owner says so; update `docs/options.md`.
