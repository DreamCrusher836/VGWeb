# Heartwood & Grain Co. — Marketing Website

A premium marketing site for a fictional custom-furniture studio (custom
woodworking, Midwest USA, residential + commercial). Modern-craftsman aesthetic:
deep olive-green brand color, warm camel/tan accent, cream paper backgrounds,
stencil display headings, hand-drawn annotation arrows, technical furniture
line-art sketches, and angled "saw-cut" chevron section dividers.

Built in 11 parts; the homepage is complete and QA'd. **All copy and project data
are fictional and original.** Photography is real, licensed under the
[Pexels license](https://www.pexels.com/license/) (free commercial use) and
credited in `CREDITS.md`.

## Stack

- **Next.js 16** (App Router, `/app`, TypeScript, React 19)
- **Tailwind CSS v3.4** — config-based tokens (`tailwind.config.ts`), not v4 CSS-first
- **`next/font`** — Saira Stencil One (display), Work Sans (body), Caveat (hand),
  self-hosted with `display: swap`
- **sharp** (devDependency) — offline image pipeline: crops/encodes the Pexels
  photos in `scripts/fetch-images.mjs`. Not a runtime dependency.
- No UI libraries, no CSS-in-JS

## Getting started

```bash
npm install        # first time only
npm run dev         # http://localhost:3000
npm run build       # production build
npx tsc --noEmit    # typecheck
npm run lint        # eslint
```

The homepage `/` is the real site. `/styleguide` (noindex) is an internal token +
primitives reference. Five placeholder routes back the nav/footer links:
`/commercial`, `/residential`, `/our-work`, `/story`, `/contact`.

## Token philosophy

All visual values come from tokens in `app/globals.css` (CSS custom properties —
colors are stored as RGB channels so Tailwind opacity modifiers work) mapped into
Tailwind in `tailwind.config.ts`. Nothing is hardcoded in components (SVG path
coordinates are the only exception).

> **pine = brand green · oak = craft tan · cream = paper · ink = text**

| Family | Meaning | Key tokens |
|---|---|---|
| **pine** | brand green | `pine-900 / 700 / 500` |
| **oak** | craft tan (accent) | `oak-500 / 300` |
| **sage** | muted borders/dividers | `sage-300` (not body text) |
| **cream** | paper backgrounds | `cream-50` (page) / `cream-100` |
| **ink** | text | `ink-900` |
| status | feedback | `success / warning / error` |

Type: `font-display` / `font-body` / `font-hand`; scale `text-display-xl/lg/md`,
`text-body-lg/md/sm`, `text-eyebrow`. Squared corners are a brand rule
(`rounded-none` default; `rounded-full` only for pills). Two shadows
(`shadow-lift`, `shadow-deep`); motion tokens `duration-fast/base/slow/draw` +
`ease-craft`. See `/styleguide` for the living reference and `ACCESSIBILITY.md`
for the verified contrast table.

## Photography

All 14 image slots are **LIVE** — real Pexels photographs, no placeholders left.
Every id is logged in `CREDITS.md` as our audit trail.

**Images are hotlinked from the Pexels CDN.** Nothing is downloaded and nothing
lives in this repo; each `<Image>` renders straight from an `images.pexels.com`
URL at runtime. `next.config.ts` allow-lists that host so `next/image` can still
optimise the remote files (WebP, responsive `srcset`).

`lib/media.ts` is the single source of truth. One entry per slot:

```ts
media.hero.src      // live URL rendered by next/image
media.hero.backup1  // reserve — promote into src if the live photo 404s
media.hero.alt      // describes the photo actually behind src
```

**Swapping a photo is a one-line change:** replace the id in `lib/media.ts`
(and mirror it in `CREDITS.md`). Nothing else references image paths.

### Trade-off: hotlinked, not self-hosted

Honest accounting, because this is a real dependency:

| | |
|---|---|
| ✅ **Zero repo weight** | no binaries committed, no download step, no build script |
| ✅ **One-line swaps** | change an id in `lib/media.ts` |
| ✅ **Still optimised** | `next/image` proxies + re-encodes via `remotePatterns` |
| ⚠️ **Third-party runtime dependency** | every page load depends on Pexels' CDN being up |
| ⚠️ **Photos can disappear** | if Pexels removes a photo, that slot 404s in production |
| ⚠️ **URLs can change** | the `images.pexels.com/photos/{id}/…` pattern is not a contract |

**Mitigation:** every slot carries two reserve ids in `lib/media.ts` — promote one
into `src` to recover from a 404 (one line, no rebuild of any pipeline).

**Hardening step for later:** download the approved finals and serve them from
`public/`, keeping `lib/media.ts` as the map. That removes the runtime dependency
at the cost of ~2 MB of repo weight. Worth doing before this site carries real
traffic.

> **Not yet signed off.** These ids were pre-selected by search relevance, not
> visually. `/media-review` (noindex) renders all 14 on one screen. Several picks
> are off-brand and two carry visible third-party signage — see the "Picks needing
> review" table in `CREDITS.md`. That route stays until the picks are approved.

> **Swapping the hero:** the scrim stops in `Hero.tsx` are tuned to hold WCAG AA
> against the current hero's brightest highlights. A brighter photo breaks the 13px
> eyebrow and 18px body text — re-measure (see `ACCESSIBILITY.md`). The current
> hero needs `/90→/80→/82`, which occludes most of the photo; a darker hero would
> let those stops drop.

## Editing project & case-study data

Both data sets are typed exports in **`lib/projects.ts`**:

- `projects: Project[]` — the "Recent commissions" index (Part 7). Each:
  `{ slug, name, detail, image, alt }`. `slug` deep-links to `/our-work#slug`.
- `caseStudies: CaseStudy[]` — the case-studies grid (Part 9). Each:
  `{ slug, title, tag, image, alt }`. `tag` renders as the pill (e.g. Commercial /
  Residential / Hospitality).

Add or edit an entry there and the UI updates automatically. `image` and `alt` are
pulled from `lib/media.ts` rather than written inline — change the photo there, not
here.

## Project structure

```
app/            layout, homepage, 5 placeholder routes, /styleguide, sitemap, robots
                /media-review — temporary photo QA sheet (noindex)
components/
  layout/       Navbar (client), Footer
  sections/     Hero, Value, Origin, Services, FeaturedProjects (client), CaseStudy…
  ui/           primitives: Button, Section, ChevronDivider, SectionHeading, InView…
lib/media.ts    the photo map — every Pexels URL, alt, and reserve
lib/projects.ts project + case-study data (photos come from media.ts)
public/         icons + the legacy gradient placeholders (unused — photos are remote)
```

## Notes

- Client components (justified in-file): `Navbar` (scroll + drawer), `InView`
  (IntersectionObserver reveal), `FeaturedProjects` (hover/focus image switch).
- Scroll entrances are progressive-enhancement: hidden state is gated behind a
  `.js` class set before paint, so with JS off all content is visible.
- Respects `prefers-reduced-motion` (instant opacity only — no transforms/draws).
