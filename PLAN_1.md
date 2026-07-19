# PLAN.md — Restructure to a 4-Page Client Site

> **Read `knowMe.md` first.** That file is the source of truth for what exists, how it's built,
> and why. This file is the source of truth for *what happens next*.
>
> **This is a consolidation, not a rebuild.** Almost nothing gets written from scratch and almost
> nothing gets deleted. Existing pages get merged into fewer pages, and their sections are
> **moved, not recreated**. Every component in `components/` stays. The design system stays
> untouched.

---

## 0. Non-negotiable rules for any AI working in this repo

These override any instinct to "clean up" or "modernise". Breaking them is the main way this
project can go backwards.

### Content preservation

1. **Never delete a section to make room for a new one.** If a section is leaving a page, it is
   *moving* to another page. Cut and paste the JSX, don't rewrite it.
2. **Before removing any file, confirm its sections have landed somewhere else.** `/story`,
   `/residential`, and `/commercial` are all being absorbed — they get deleted only in Step 9,
   after their content is verifiably living on the new pages.
3. **Placeholder copy is still content.** Fictional copy stays in place until real client copy
   replaces it, so the site always renders. Never leave a page empty "pending content".
4. **Photos stay wired.** Every section that moves keeps its `lib/media.ts` slot reference. Don't
   re-point a slot while moving it — those are two separate steps.

### Style preservation

The look is the product. It's documented in `knowMe.md` §4 and enforced by tokens. Restate these
before touching any component:

5. **Never hardcode a colour, size, spacing value, or duration.** Use the tokens in
   `app/globals.css` / `tailwind.config.ts`. SVG path coordinates are the only exception.
6. **Squared corners are a brand rule.** `borderRadius.DEFAULT = 0`. `sm: 2px` is form fields
   only. `full` is pills only. Never introduce rounded cards.
7. **Cream, not white.** `cream-50` is the page background everywhere.
8. **Keep the chevron dividers.** Every background-colour change between sections is joined by a
   `ChevronDivider`. Two adjacent dark bands cannot both carry a chevron at the same seam.
9. **Keep the band rhythm:** cream-50 → cream-100 → oak-500 (tan feature band) → pine-700 (dark
   band) → cream. When merging pages, re-check the rhythm still alternates — merging two pages
   naively will often produce two identical backgrounds in a row.
10. **Keep the hand-drawn SVG line art** (`SketchArrow`, `SketchTable`, `SketchCredenza`,
    `SketchNapkin`, `SketchCounterPlan`, the three story glyphs) and the `[data-draw]` scroll
    system. Do not swap them for an icon library.
11. **Keep `HandUnderline`** on one key word per major heading.
12. **Typography stays:** Saira Stencil One display (always uppercase), Work Sans body,
    Caveat for hand annotations and step numbers.
13. **One `h1` per page, one `h2` per section, `h3` in cards.** Merging pages means demoting the
    absorbed page's `h1` to an `h2`. Do this deliberately every time.
14. **Server components by default.** The only client components are `Navbar`, `InView`,
    `FeaturedProjects`, `AmbientVideo`, `WorkGrid`, `StatStrip`. Adding a new one requires a
    justifying comment in-file.
15. **Accessibility is already measured — protect it.** See `ACCESSIBILITY.md`. In particular:
    `sage-300` is never text; on oak-500 bands headings are `pine-900` and body is full `ink-900`;
    **swapping any hero photo or video requires re-measuring the scrim.**
16. **Read `node_modules/next/dist/docs/` before writing Next.js code.** This is Next 16 with
    breaking changes from Next 13/14/15 conventions.

---

## 1. Target structure

**Four pages in the nav. Project details are children of Our Work. Privacy is footer-only.**

| # | Page | URL | Absorbs |
|---|---|---|---|
| 1 | Home | `/` | The About/story content, reviews, service overview, how-it-works |
| 2 | Services | `/services` | `/residential` + `/commercial`, split by service type, plus the FAQ content |
| 3 | Our Work | `/our-work` | Existing grid + new `/our-work/[slug]` detail pages |
| 4 | Contact | `/contact` | Service area, hours, privacy summary |

Footer-only: `/privacy`. Plus a `not-found.tsx`.

Navbar links become: **Services · Our Work · About-anchor-on-home (optional) · Contact CTA**

### Where every existing section goes

Nothing in this table is deleted. Everything is relocated.

| Currently on | Section | Moves to |
|---|---|---|
| `/` | Hero | Stays — `/` |
| `/` | ValueSection | Stays — `/` |
| `/` | OriginSection | Stays — `/`, becomes the "who you're hiring" block |
| `/` | ServicesSection | Stays — `/`, now links to `/services#kitchens` etc. |
| `/` | FeaturedProjects | Stays — `/` |
| `/` | CaseStudyFeature | Stays — `/` (or moves to the flagship project detail page) |
| `/` | CaseStudiesGrid | Stays — `/` |
| `/` | FinalCta | Stays — `/` |
| `/story` | S2 origin split | → `/` as the "who you're hiring" block (merge with OriginSection) |
| `/story` | S3 Timeline | → `/` , compressed, **or** retire the component but keep the file |
| `/story` | S4 values band (oak-500) | → `/` as the trust band |
| `/story` | S5 shop video + marquee | → `/services` as a band, or `/` |
| `/story` | S6 community split | → `/` , optional |
| `/residential` | B2 intro split | → `/services` intro |
| `/residential` | B3 four signature cards | → `/services` — becomes the four service blocks |
| `/residential` | B4 oak-500 craft video band | → `/services` mid-page band |
| `/residential` | B5 materials strip | → `/services` shared materials section |
| `/residential` | B6 testimonial | → `/services`, attached to the relevant service block |
| `/commercial` | C2 capabilities split | → `/services`, folded into the intro |
| `/commercial` | C3 four sector cards | → `/services`, merged with B3's cards |
| `/commercial` | C4 pine-700 stat band | → `/` as the trust band, **or** `/services` |
| `/commercial` | C5 production video band | → `/services` |
| `/commercial` | C6 process assurance | → `/` how-it-works, or `/contact` |
| `/commercial` | C7 testimonial | → `/services` |
| `/our-work` | All sections | Stay — `/our-work` |
| `/contact` | Placeholder | Replaced by the real page in Step 2 |

---

## 2. Page content specs

### `/` — Home

| Order | Section | Background | Content |
|---|---|---|---|
| 1 | Hero | pine-900 + video | What they build, where, primary CTA + phone |
| 2 | Service cards ×4 | cream-100 | Kitchens · Wardrobes · Stairs · Doors → `/services#slug` |
| 3 | Featured work | cream-50 | 4–6 best photos → `/our-work` |
| 4 | How it works | cream-50 | Consult → design & quote → build → fit. Uses `ProcessStep` |
| 5 | Who you're hiring | cream-100 | One real photo, 3–4 sentences. **This replaces the entire `/story` page.** |
| 6 | Trust band | pine-700 | Stats or the three principles from `/story` S4 |
| 7 | Reviews | cream-50 | 2–3 real Google reviews |
| 8 | Service area | cream-100 | The towns/counties covered |
| 9 | FinalCta | cream-100 | Existing component |

### `/services`

One page, four anchored blocks, plus shared closing content. Jump links at the top.

Per service block (`#kitchens`, `#wardrobes`, `#stairs`, `#doors`):
- H2 with the service name
- What's included / what's not
- 3–4 photos of that service only
- Materials and finish options
- "From €X" or a range
- Typical timeline
- One review specific to that service

Shared, after the four blocks:
- Materials strip (from `/residential` B5)
- oak-500 or pine-700 video band (from B4 / C5)
- **Common questions** — plain Q&A block, no separate FAQ page. Cover: do you fit it yourself,
  do you supply materials, what areas do you cover, is there a guarantee, what deposit is needed
- FinalCta

### `/our-work`

Existing page, two changes:
1. Filter pills change from `Residential | Commercial | Hospitality` to service types:
   `Kitchens | Wardrobes | Stairs | Doors`
2. Cards become links to `/our-work/[slug]` instead of lightbox triggers. **Keep the lightbox
   code** — it may still be used for the photo galleries on the detail pages.

### `/our-work/[slug]` — project detail (6–9 pages, not in nav)

- Hero photo
- One line: what the customer wanted
- Facts box: room, materials, timeframe, town
- 6–10 photos, including in-progress and before/after
- That customer's quote
- CTA

Generated from `lib/projects.ts`. Extend `WorkItem` with `gallery: string[]`, `facts`, and
`quote` fields. Preserve existing slugs — `/our-work#slug` deep links may be live.

### `/contact`

- Phone, tap-to-call on mobile
- Email
- Form: name, phone, email, project type, budget range, timeframe, message, photo upload
- Service area — list the towns
- Hours + "we reply within one working day"
- One line under the form: *"We only use your details to reply to your enquiry"* → `/privacy`

Use the `success` / `warning` / `error` tokens already reserved in `globals.css` for validation
states. Form fields are the one place `rounded-sm` (2px) is allowed.

### `/privacy` (footer-only)

Standard GDPR text: what's collected, why, how long it's kept, who to contact.

---

## 3. Progress tracker

Work one step at a time. Mark the box, update the bar, commit.

```
Progress  [          ]  0 / 10
```

- [ ] **Step 1 — Set up safety net.** `git init`, first commit of the current working state.
      Confirm `npm run build`, `npx tsc --noEmit`, `npm run lint` are all clean before any
      changes. Nothing else in this plan is safe without this.

- [ ] **Step 2 — Build `/contact`.** The biggest gap: every CTA on the site currently dead-ends.
      Full form, validation, phone, email, hours, service area, privacy line. Placeholder
      contact details are fine for now — real ones land in Step 6.

- [ ] **Step 3 — Build `/our-work/[slug]`.** Extend the `WorkItem` type in `lib/projects.ts`
      with `gallery`, `facts`, and `quote`. Generate one page per project. Convert the Our Work
      cards from lightbox triggers to links. Keep the lightbox component. Add the new routes to
      `sitemap.ts`.

- [ ] **Step 4 — Build `/services`.** Create the page, then **move** the sections listed in §1
      out of `/residential` and `/commercial` into it. Merge the two card grids into four
      service blocks. Add jump links and the Common Questions block. Re-check the band rhythm
      alternates and demote the absorbed `h1`s to `h2`s. **Do not delete the old pages yet.**

- [ ] **Step 5 — Consolidate Home.** Move the `/story` sections listed in §1 into `/`. Merge
      `OriginSection` with the story origin split into one "who you're hiring" block. Add the
      how-it-works, reviews, and service-area sections. Update `ServicesSection` links to point
      at `/services#slug`. Update the Navbar to the four-page structure.

- [ ] **Step 6 — Real client content.** Replace all fictional copy: business name, location,
      service list, project names, testimonials, stats, timeline. Fix `metadataBase`,
      `sitemap.ts`, `robots.ts`, and the **JSON-LD NAP** — the fictional Columbus address is
      actively harmful for local SEO. Update the footer wordmark and legal bar.

- [ ] **Step 7 — Real photography.** Replace every stock slot in `lib/media.ts` with the
      client's own photos. **Download and self-host into `public/`** — stop hotlinking Pexels.
      Prioritise killing the flagged slots with third-party logos and identifiable faces
      (`caseStep1`, `caseStep4`, `workCedarVine`). **Re-measure every hero scrim** against the
      new photos and videos. Update `ACCESSIBILITY.md`.

- [ ] **Step 8 — Branding.** Real logo/wordmark, favicon, OG image. If the client has brand
      colours, swap the tokens in `globals.css` — it's a ~12-line edit and every component
      follows. Verify contrast still passes AA afterwards.

- [ ] **Step 9 — Clean up.** Only now: delete `/residential`, `/commercial`, `/story`,
      `/media-review`, `public/images/`, `scripts/`, and the `part-*-prompt.md` files. Add
      `/privacy` and `not-found.tsx`. Fix every dead footer link — build the page or remove the
      link. Add real social URLs.

- [ ] **Step 10 — Ship.** Add analytics and a cookie/consent banner if analytics needs one.
      Deploy to Vercel. Set the real production origin in `metadataBase`. Final pass:
      `npm run build`, `npx tsc --noEmit`, `npm run lint`, Lighthouse, and a manual keyboard-only
      run through every page.

### Bar reference

Update the bar in place as steps complete.

```
[          ]  0 / 10        [#####     ]  5 / 10
[#         ]  1 / 10        [######    ]  6 / 10
[##        ]  2 / 10        [#######   ]  7 / 10
[###       ]  3 / 10        [########  ]  8 / 10
[####      ]  4 / 10        [#########]   9 / 10
                            [##########] 10 / 10  ✅ client-ready
```

---

## 4. Definition of done for every step

Before marking a box:

- [ ] `npm run build` clean
- [ ] `npx tsc --noEmit` clean
- [ ] `npm run lint` clean
- [ ] No hardcoded colours, sizes, or durations introduced
- [ ] No rounded corners introduced outside form fields and pills
- [ ] Band rhythm still alternates; no two identical backgrounds adjacent
- [ ] Exactly one `h1` on each affected page
- [ ] Every relocated section renders on its new page with its photo intact
- [ ] Committed to git with a message naming the step

---

## 5. Client content checklist

Steps 6, 7, and 8 are blocked until the client supplies:

1. Business name, phone, email, service area (list the towns), hours, VAT/registration number
2. **6–9 completed jobs.** For each: what it was, what room, what materials, roughly how long it
   took, and every photo they have — including phone photos taken mid-build
3. Before/after pairs wherever they exist
4. 3–6 real reviews (copy from their Google Business Profile)
5. One good photo of them at work
6. Written answers to: what does a typical kitchen / wardrobe / staircase cost, how long does it
   take, do you fit it yourself, do you supply materials, what areas do you cover, is there a
   guarantee, what deposit do you take
7. Logo files if any, plus Instagram/Facebook URLs

---

## 6. Known tradeoff, recorded deliberately

**Services is one page instead of four.** A dedicated page titled "Fitted Wardrobes in [town]"
ranks better for that phrase than a section inside a general services page. This structure is
the right call for launch — fewer pages to fill, easier for the client to maintain. If they later
want to compete on Google for a specific service, splitting `/services#kitchens` out into
`/kitchens` is the first move, and the content is already written in blocks that lift out cleanly.
