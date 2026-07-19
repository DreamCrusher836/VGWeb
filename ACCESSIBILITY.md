# Accessibility — Heartwood & Grain Co.

Result of the Part 10 accessibility audit. Verified with headless Chrome + the
Chrome DevTools Protocol; contrast computed with the WCAG relative-luminance
formula against the design tokens.

## Landmarks & structure

- Exactly one `<main id="main-content">` (the layout owns it; pages render into it).
- `<nav aria-label="Primary">` (desktop) and `<nav aria-label="Mobile">` (drawer).
- `<footer>` at body level → `contentinfo` landmark.
- **Skip link** is the first focusable element: visually hidden until focused,
  then a pine-900 pill top-left (`focus-visible:not-sr-only … left-4 top-4`).

## Headings

Single `<h1>` (hero). One `<h2>` per section (7 total). `<h3>` for the two
closing/finale lines and the three case-study card titles. No skipped levels:
`h1 → h2 → (h3)`.

## Keyboard

- Full tab-through in visual order: skip link → nav wordmark → nav links → nav CTA
  → hero CTAs → service card links → project rows → case cards → final CTA + text
  link → footer links.
- **Mobile drawer** traps focus, is dismissed by Esc / backdrop / route change,
  locks body scroll, focuses the first link on open, and restores focus to the
  hamburger on close (verified via CDP in Part 3).
- Project index rows swap the image on hover **and** keyboard focus; the caption
  is `aria-live="polite"`.
- No `div`-buttons: everything interactive is a native `<button>` or a `<Link>`/`<a>`.

## Focus-visible

Consistent **oak-500, 2px, 2–4px offset** ring on every interactive element —
audited across the skip link, wordmark, nav links, nav CTA, hero CTAs, project
rows, case cards, final CTA, and footer links (all ✅).

## Images & decorative SVGs

- Every meaningful `<Image>` has descriptive `alt` describing the actual
  photograph on file (see `CREDITS.md`). Decorative swap images use `alt=""` with
  the `aria-live` caption as the accessible source; the hero photo is a background
  (`alt=""`) since the h1 carries the meaning.
- All sketch/arrow/chevron/glyph SVGs are `aria-hidden="true"` (+ `focusable="false"`).

## Motion

- Every entrance is gated behind a `.js` class set before paint → **content is
  visible with JS off** (progressive enhancement; animation is additive).
- `InView` fires once and disconnects (no observer leak).
- `prefers-reduced-motion: reduce`: no transforms, no SVG draws, no zoom, no pulse
  — instant opacity only. Verified via emulated media.

## Color contrast (WCAG AA: text ≥ 4.5:1, large/display ≥ 3:1)

Every text/background token pair used on the page:

| Foreground | Background | Ratio | Needs | Result |
|---|---|---|---|---|
| ink-900 | cream-50 | 13.48:1 | 4.5 | ✅ body text |
| ink-900 | cream-100 | 12.15:1 | 4.5 | ✅ body on services/cards |
| pine-700 | cream-50 | 8.70:1 | 3.0 | ✅ display headings / links |
| pine-700 | cream-100 | 7.85:1 | 3.0 | ✅ display headings |
| pine-500 | cream-50 | 5.26:1 | 4.5 | ✅ eyebrow / secondary |
| pine-500 | cream-100 | 4.75:1 | 4.5 | ✅ eyebrow |
| ink-900 | oak-500 | 5.58:1 | 4.5 | ✅ body + eyebrow on tan |
| pine-900 | oak-500 | 4.20:1 | 3.0 | ✅ display headings on tan |
| ink-900 | oak-500 | 5.58:1 | 4.5 | ✅ accent button label |
| white | pine-700 | 9.31:1 | 4.5 | ✅ button label / nav link / tag pill |
| white @85% | pine-700 | 7.29:1 | 4.5 | ✅ nav + footer links |
| cream-100 | pine-700 | 7.85:1 | 4.5 | ✅ footer headers / tagline |
| white | pine-900 | 10.85:1 | 4.5 | ✅ footer bar |
| cream-100 @80% | pine-900 | 6.54:1 | 4.5 | ✅ footer legal bar (lifted from sage-300 = 4.49) |
| oak-300 | pine-900 | 6.08:1 | 4.5 | ✅ eyebrow on flat pine-900 |

### Hero text over the photograph (Part 11)

The hero is no longer flat pine-900 — it's `hero.jpg` under a pine-900 scrim, so
the rows above no longer describe it. Real photos carry highlights, so these are
measured against the **brightest patch** behind each line, not the average.

Current hero is Pexels **#5974285**, a bright hands-and-saw close-up. It needs
`/90 → /80 → /82` to hold AA; at the previous `/85 → /73 → /77` (tuned for the
earlier hero) the 13px eyebrow measured 4.05:1 and failed.

| Foreground | Background | Ratio | Needs | Result |
|---|---|---|---|---|
| oak-300 | hero.jpg + /80 scrim | 4.56:1 | 4.5 | ✅ hero eyebrow (13px) |
| white | hero.jpg + /80 scrim | 6.81:1 | 3.0 | ✅ hero h1 (40–64px, large) |
| white @80% | hero.jpg + /80 scrim | 5.33:1 | 4.5 | ✅ hero body (18px) |

> **These three must be re-measured whenever the hero photo changes** — the scrim
> is load-bearing, not decorative. Stops live in `components/sections/Hero.tsx`;
> the photo id lives in `lib/media.ts`. Measured against the hotlinked bytes that
> actually render (Pexels' `fit=crop` output), not a local re-crop.
>
> A scrim at /90→/80 leaves only ~20% of the photograph visible. That is the cost
> of this particular hero being bright; a darker, calmer hero would let the stops
> drop and let the image actually read.

### Per-page hero videos over the poster (Part 15)

Every sub-page hero now also plays a muted background **video** over its poster
photo (desktop only; see the Part 15 note in `README`/`CREDITS.md`). A video is a
moving worst case, so each hero's scrim was re-measured against **actual video
frames** (grabbed with headless Chrome), taking the worst oak-300 eyebrow across
several frames. Videos ran brighter in the eyebrow zone than their posters, so the
our-work and story scrims were raised from /92 to /94.

| Hero | Scrim | oak-300 eyebrow (worst video frame) |
|---|---|---|
| homepage | /90→/80→/82 | 4.96 ✅ |
| residential | /94→/88→/89 | 5.11 ✅ |
| commercial | /90→/80→/82 | 4.58 ✅ |
| our-work | /94→/88→/89 | 4.68 ✅ (4.35 at /92 — failed) |
| story | /94→/88→/89 | 4.66 ✅ (4.33 at /92 — failed) |

> Re-measure the **video**, not just the poster, whenever a hero video id changes.
> Under mobile / reduced-motion / data-saver the video never loads, so the poster
> (already ≥ AA at the same scrim) is what's judged.

**Decorative, contrast-exempt** (`aria-hidden`, not read as text): the huge
handwritten case-study step numbers and the white connector arrows on the tan
band (`white on oak-500` ≈ 2.58:1); the pine-700 hand-drawn underline (graphical
accent, 3.60:1 ≥ 3:1); the ink-900 furniture sketches on white cards; and the
"DESIGN CO." wordmark sub-label (part of the logotype — WCAG contrast-exempt).

**Known deviations, all AA-driven** (documented in-file): the tan case-study band
uses pine-900 headings + full ink-900 body instead of the spec's white/muted text
(white on oak-500 = 2.58:1 fails); the footer legal bar was lifted from sage-300
(4.49) to cream-100/80 (6.54).
