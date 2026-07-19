# Photo Credits

Every photograph on this site comes from [Pexels](https://www.pexels.com/).

> **Pexels License: free commercial use, no attribution required.**
> This file is our voluntary audit trail. It mirrors `lib/media.ts`, which is the
> single source of truth — if you change an id there, change it here.

Images are **hotlinked** from `images.pexels.com` at runtime; nothing is stored in
this repo. Each slot carries two reserve ids: if a live photo is ever removed by
Pexels and the slot 404s, promote a reserve into `src` in `lib/media.ts`.

## Live photos

| Slot | Used in | Live photo | Pexels License |
|---|---|---|---|
| `hero` | Hero (+ `og:image`) | [#5974285](https://www.pexels.com/photo/5974285/) | free commercial use, no attribution required |
| `value` | ValueSection | [#13005858](https://www.pexels.com/photo/13005858/) | free commercial use, no attribution required |
| `origin` | OriginSection | [#5865162](https://www.pexels.com/photo/5865162/) | free commercial use, no attribution required |
| `projectMapleRidge` | FeaturedProjects | [#7587864](https://www.pexels.com/photo/7587864/) | free commercial use, no attribution required |
| `projectFoundersHall` | FeaturedProjects | [#10877168](https://www.pexels.com/photo/10877168/) | free commercial use, no attribution required |
| `projectMeridian` | FeaturedProjects | [#5472818](https://www.pexels.com/photo/5472818/) | free commercial use, no attribution required |
| `projectLarkspur` | FeaturedProjects | [#37737840](https://www.pexels.com/photo/37737840/) | free commercial use, no attribution required |
| `caseStep1` | CaseStudyFeature | [#36150701](https://www.pexels.com/photo/36150701/) | free commercial use, no attribution required |
| `caseStep4` | CaseStudyFeature | [#10316634](https://www.pexels.com/photo/10316634/) | free commercial use, no attribution required |
| `caseStep5` | CaseStudyFeature | [#20843264](https://www.pexels.com/photo/20843264/) | free commercial use, no attribution required |
| `caseAndersRoom` | CaseStudiesGrid | [#3952090](https://www.pexels.com/photo/3952090/) | free commercial use, no attribution required |
| `caseHollisHouse` | CaseStudiesGrid | [#10117730](https://www.pexels.com/photo/10117730/) | free commercial use, no attribution required |
| `caseNorthFork` | CaseStudiesGrid | [#13926769](https://www.pexels.com/photo/13926769/) | free commercial use, no attribution required |

`og:image` reuses the `hero` photo (#5974285) re-cropped to 1200×630.

## Reserves

Not rendered. Promote into `src` in `lib/media.ts` if a live photo 404s.

| Slot | Reserve 1 | Reserve 2 |
|---|---|---|
| `hero` | [#6790098](https://www.pexels.com/photo/6790098/) | [#5974239](https://www.pexels.com/photo/5974239/) |
| `value` | [#6790066](https://www.pexels.com/photo/6790066/) | [#5711903](https://www.pexels.com/photo/5711903/) |
| `origin` | [#6748972](https://www.pexels.com/photo/6748972/) | [#7180275](https://www.pexels.com/photo/7180275/) |
| `projectMapleRidge` | [#37153440](https://www.pexels.com/photo/37153440/) | [#15409513](https://www.pexels.com/photo/15409513/) |
| `projectFoundersHall` | [#10751441](https://www.pexels.com/photo/10751441/) | [#24461264](https://www.pexels.com/photo/24461264/) |
| `projectMeridian` | [#7538106](https://www.pexels.com/photo/7538106/) | [#6908357](https://www.pexels.com/photo/6908357/) |
| `projectLarkspur` | [#34357853](https://www.pexels.com/photo/34357853/) | [#5998031](https://www.pexels.com/photo/5998031/) |
| `caseStep1` | [#6090226](https://www.pexels.com/photo/6090226/) | [#19377912](https://www.pexels.com/photo/19377912/) |
| `caseStep4` | [#5974237](https://www.pexels.com/photo/5974237/) | [#7109995](https://www.pexels.com/photo/7109995/) |
| `caseStep5` | [#19748171](https://www.pexels.com/photo/19748171/) | [#2221925](https://www.pexels.com/photo/2221925/) |
| `caseAndersRoom` | [#3952079](https://www.pexels.com/photo/3952079/) | [#2553425](https://www.pexels.com/photo/2553425/) |
| `caseHollisHouse` | [#18897327](https://www.pexels.com/photo/18897327/) | [#31737857](https://www.pexels.com/photo/31737857/) |
| `caseNorthFork` | [#28056054](https://www.pexels.com/photo/28056054/) | [#10907047](https://www.pexels.com/photo/10907047/) |

All 39 ids above were verified to return HTTP 200 with an `image/*` content-type
on 2026-07-15 — no slot fell back to a reserve.

## Picks needing review

These ids were pre-selected from search relevance, not chosen visually. Reviewed
against `/media-review`, the following don't match the brand or the slot, and are
the ones worth promoting a reserve for:

| Slot | Problem | Suggested reserve |
|---|---|---|
| `caseStep4` | Shows a **"Fego" brand logo** on the wall; a wide timber yard, not joinery detail | reserve 2 (#7109995 — hand-plane macro) |
| `caseStep1` | **"PAPERBACKS" / "SKOOBS" shopfront signage** and faces in the window; an exterior | reserve 1 (#6090226 — galleried bookshop interior) |
| `caseNorthFork` | A coffee shop, not a taproom; cool teal/blue accents | reserve 1 (#28056054 — warm timber counter) |
| `projectFoundersHall` | An outdoor table under palm trees, not a taproom | all three weak; reserve 1 (#10751441) is at least a communal table |
| `origin` | Overhead café shot on a black floor with teal accents | — |
| `projectMapleRidge` | The island is veined **stone**, not wood; grey/blue-toned | — |
| `projectLarkspur` | Green/blue upholstered chairs against a warm brand | — |
| `caseHollisHouse` | Teal cabinetry dominates | — |
| `caseAndersRoom` | A person is the prominent subject | — |

---

# Part 12 — Hero video + Residential page

## Background videos (hotlinked from the Pexels CDN)

Muted, looping, decorative. Fetched via `https://www.pexels.com/download/video/{id}/`
(redirects to the current mp4). Each carries two reserve ids.

| Slot | Used in | Live video | Reserve 1 | Reserve 2 |
|---|---|---|---|---|
| `video.hero` | Homepage hero (poster: hero photo) | [#5972633](https://www.pexels.com/video/5972633/) | [#5972632](https://www.pexels.com/video/5972632/) | [#5973225](https://www.pexels.com/video/5973225/) |
| `video.craft` | Residential craft band (poster: value photo) | [#28900302](https://www.pexels.com/video/28900302/) | [#18366463](https://www.pexels.com/video/18366463/) | [#6789569](https://www.pexels.com/video/6789569/) |

All six video URLs were verified on 2026-07-16 to return HTTP 206 `video/mp4`
with range support — no video fell back to a reserve. Pexels License: free
commercial use, no attribution required.

## Residential photos (live)

| Slot | Used in | Live photo |
|---|---|---|
| `resHero` | B1 sub-hero | [#15409513](https://www.pexels.com/photo/15409513/) |
| `resIntro` | B2 intro split | [#4030908](https://www.pexels.com/photo/4030908/) |
| `resDiningTables` | B3 card | [#7180275](https://www.pexels.com/photo/7180275/) |
| `resKitchenIslands` | B3 card | [#37153440](https://www.pexels.com/photo/37153440/) |
| `resBuiltIns` | B3 card | [#5008410](https://www.pexels.com/photo/5008410/) |
| `resLiveEdge` | B3 card | [#34357853](https://www.pexels.com/photo/34357853/) |
| `resMaterials` | B5 materials strip | [#12119223](https://www.pexels.com/photo/12119223/) |

The residential `og:image` reuses `resHero` (#15409513) re-cropped to 1200×630.
The B4 craft-band video poster reuses the already-approved `value` photo (#13005858).

### Residential reserves

| Slot | Reserve 1 | Reserve 2 |
|---|---|---|
| `resHero` | [#18897327](https://www.pexels.com/photo/18897327/) | [#10117721](https://www.pexels.com/photo/10117721/) |
| `resIntro` | [#7028067](https://www.pexels.com/photo/7028067/) | [#7710012](https://www.pexels.com/photo/7710012/) |
| `resDiningTables` | [#6908357](https://www.pexels.com/photo/6908357/) | [#4221404](https://www.pexels.com/photo/4221404/) |
| `resKitchenIslands` | [#31737857](https://www.pexels.com/photo/31737857/) | [#37153437](https://www.pexels.com/photo/37153437/) |
| `resBuiltIns` | [#12202394](https://www.pexels.com/photo/12202394/) | [#18285887](https://www.pexels.com/photo/18285887/) |
| `resLiveEdge` | [#5998031](https://www.pexels.com/photo/5998031/) | [#27897030](https://www.pexels.com/photo/27897030/) |
| `resMaterials` | [#5502219](https://www.pexels.com/photo/5502219/) | [#12700433](https://www.pexels.com/photo/12700433/) |

All 21 residential photo ids returned HTTP 200 `image/*` on 2026-07-16.

## Part 12 picks needing review

| Slot | Problem | Suggested reserve |
|---|---|---|
| `resHero` | A bright white kitchen — forces a near-opaque `/94` scrim, so the photo barely reads under the hero text. Both reserves (#18897327, #10117721) are darker and need only `/91`. | reserve 1 or 2 |
| `resBuiltIns` | The photo is a fitted **kitchen**, not built-ins/shelving | none is clearly shelving |
| `resLiveEdge` | The photo is an **outdoor patio dining set**, not a live-edge piece | reserve 2 (#27897030) |
| `video.craft` | An informal barefoot renovation scene (phone on floor, messy tile) — reads off-brand next to the polished site | reserve 1 (#18366463) or 2 (#6789569) |

---

# Part 13 — Commercial page

## Production video (hotlinked from the Pexels CDN)

Muted, looping, decorative — same rules as the Part 12 videos.

| Slot | Used in | Live video | Reserve 1 | Reserve 2 |
|---|---|---|---|---|
| `video.production` | Commercial C5 (poster: comCapabilities) | [#35170034](https://www.pexels.com/video/35170034/) | [#30914755](https://www.pexels.com/video/30914755/) | [#20374770](https://www.pexels.com/video/20374770/) |

All three URLs verified on 2026-07-16 to return HTTP 206 `video/mp4` with range
support — the primary is used, no fallback. Pexels License: free commercial use,
no attribution required.

## Commercial photos (live)

| Slot | Used in | Live photo |
|---|---|---|
| `comHero` | C1 sub-hero | [#31071253](https://www.pexels.com/photo/31071253/) |
| `comCapabilities` | C2 split (+ C5 video poster) | [#9250721](https://www.pexels.com/photo/9250721/) |
| `comOffices` | C3 card | [#7538106](https://www.pexels.com/photo/7538106/) |
| `comRestaurants` | C3 card | [#19748171](https://www.pexels.com/photo/19748171/) |
| `comHospitality` | C3 card | [#10751441](https://www.pexels.com/photo/10751441/) |
| `comRetail` | C3 card | [#3952079](https://www.pexels.com/photo/3952079/) |
| `comProcess` | C6 process strip | [#27658445](https://www.pexels.com/photo/27658445/) |

The commercial `og:image` reuses `comHero` (#31071253) re-cropped to 1200×630.
Several ids (7538106, 19748171, 10751441, 3952079…) are reserves of homepage
slots and render only on the Commercial page, so no photo is duplicated on screen.

### Commercial reserves

| Slot | Reserve 1 | Reserve 2 |
|---|---|---|
| `comHero` | [#14590691](https://www.pexels.com/photo/14590691/) | [#9773757](https://www.pexels.com/photo/9773757/) |
| `comCapabilities` | [#20142313](https://www.pexels.com/photo/20142313/) | [#31175427](https://www.pexels.com/photo/31175427/) |
| `comOffices` | [#6908357](https://www.pexels.com/photo/6908357/) | [#24461264](https://www.pexels.com/photo/24461264/) |
| `comRestaurants` | [#2221925](https://www.pexels.com/photo/2221925/) | [#12804574](https://www.pexels.com/photo/12804574/) |
| `comHospitality` | [#13926769](https://www.pexels.com/photo/13926769/) | [#10907047](https://www.pexels.com/photo/10907047/) |
| `comRetail` | [#6090226](https://www.pexels.com/photo/6090226/) | [#20434764](https://www.pexels.com/photo/20434764/) |
| `comProcess` | [#17614241](https://www.pexels.com/photo/17614241/) | [#13871340](https://www.pexels.com/photo/13871340/) |

All 21 commercial photo ids returned HTTP 200 `image/*` on 2026-07-16.

## Part 13 picks needing review

| Slot | Problem | Suggested reserve |
|---|---|---|
| `comOffices` | The photo reads as a **restaurant dining table beside firewood**, not an office/conference room | none of the three is clearly an office |
| `comCapabilities` | A kitschy **wagon-wheel** is the focal point — decorative, not "capability at scale" (works, but off-message) | reserve 1 (#20142313) or 2 (#31175427) |

Everything else is on-brand. The `comHero` (dark restaurant interior) reads well
under the standard `/90` scrim, and `video.production` (a planer in a warm shop)
is a strong fit — a marked improvement over the Part 12 craft video.

---

# Part 14 — Our Work page

## Shop-reel video (hotlinked from the Pexels CDN)

| Slot | Used in | Live video | Reserve 1 | Reserve 2 |
|---|---|---|---|---|
| `video.shopReel` | Our Work W4 (poster: workHero) | [#35222303](https://www.pexels.com/video/35222303/) | [#6789896](https://www.pexels.com/video/6789896/) | [#5972642](https://www.pexels.com/video/5972642/) |

All three URLs verified on 2026-07-17 to return HTTP 206 `video/mp4` with range
support — the primary is used, no fallback. Pexels License: free commercial use,
no attribution required.

## Our Work photos (live)

The grid reuses the existing homepage/case-study photos for the 7 returning
projects; only the entries below are new.

| Slot | Used in | Live photo |
|---|---|---|
| `workHero` | W1 sub-hero (+ W4 video poster) | [#5974301](https://www.pexels.com/photo/5974301/) |
| `workCedarVine` | Grid — Cedar & Vine Wine Bar (new) | [#18617711](https://www.pexels.com/photo/18617711/) |
| `workJuniperLane` | Grid — Juniper Lane Study (new) | [#4800175](https://www.pexels.com/photo/4800175/) |
| `workFeaturedStory` | W3 featured story band | [#3952076](https://www.pexels.com/photo/3952076/) |

The Our Work `og:image` reuses `workHero` (#5974301) re-cropped to 1200×630. The
lightbox re-crops each grid photo to 1600×1000 (`lightboxSrc`).

### Detail marquee (W5) — decorative, aria-hidden

6 live photos: [#5466229](https://www.pexels.com/photo/5466229/),
[#13575766](https://www.pexels.com/photo/13575766/),
[#34216005](https://www.pexels.com/photo/34216005/),
[#30479386](https://www.pexels.com/photo/30479386/),
[#10827305](https://www.pexels.com/photo/10827305/),
[#9899869](https://www.pexels.com/photo/9899869/). Reserve pool if any 404s:
#5973848, #14339220, #2867885.

### New-item reserves

| Slot | Reserve 1 | Reserve 2 |
|---|---|---|
| `workHero` | [#6790760](https://www.pexels.com/photo/6790760/) | [#5973992](https://www.pexels.com/photo/5973992/) |
| `workCedarVine` | [#34216005](https://www.pexels.com/photo/34216005/) | [#3285137](https://www.pexels.com/photo/3285137/) |
| `workJuniperLane` | [#7167061](https://www.pexels.com/photo/7167061/) | [#10827305](https://www.pexels.com/photo/10827305/) |
| `workFeaturedStory` | [#3952078](https://www.pexels.com/photo/3952078/) | [#28845803](https://www.pexels.com/photo/28845803/) |

All 22 Our Work photo ids returned HTTP 200 `image/*` on 2026-07-17.

## Part 14 picks needing review

| Slot | Problem | Suggested reserve |
|---|---|---|
| `workJuniperLane` | Reads mostly as a **kitchen** with a book wall, not floor-to-ceiling walnut built-ins | reserve 1 (#7167061) |
| `workCedarVine` | A **café** counter (minor "HUB"/equipment branding on the bar), not clearly a white-oak wine bar | reserve 2 (#3285137) |

Everything else is on-brand — `workHero` (a workshop scene) and `video.shopReel`
(warm craftsmanship) are strong fits.

_Last verified: 2026-07-17_

---

# Part 15 — Hero videos everywhere + Story page

## Per-page hero background videos (hotlinked; hero-mode: desktop only)

Each fades in over its page's existing hero photo. Loaded only after `window` load,
and skipped on mobile (< 768px), save-data, `2g`/`slow-2g`, or reduced-motion.
Kill all of them with `HERO_VIDEO_ENABLED = false` in `lib/media.ts`.

| Page | Live video | Reserve 1 | Reserve 2 |
|---|---|---|---|
| / (homepage, from Part 12) | [#5972633](https://www.pexels.com/video/5972633/) | #5972632 | #5973225 |
| /residential | [#4480557](https://www.pexels.com/video/4480557/) | #5895456 | #6789574 |
| /commercial | [#30914755](https://www.pexels.com/video/30914755/) | #27876376 | #7492603 |
| /our-work | [#6789896](https://www.pexels.com/video/6789896/) | #35323776 | #5967509 |
| /story | [#6789904](https://www.pexels.com/video/6789904/) | #5895470 | #6790016 |

## Story section video (lazy, not hero rules)

| Slot | Used in | Live video | Reserve 1 | Reserve 2 |
|---|---|---|---|---|
| `video.storyShop` | Story S5 (poster: value photo) | [#4957773](https://www.pexels.com/video/4957773/) | #17658002 | #5089239 |

All 18 Part 15 video URLs verified on 2026-07-17 as HTTP 206 `video/mp4` — every
hero uses its primary, no fallback.

## Story photos (live)

| Slot | Used in | Live photo |
|---|---|---|
| `storyHero` | S1 sub-hero (+ OG) | [#5466227](https://www.pexels.com/photo/5466227/) |
| `storyOrigin` | S2 origin split | [#1094770](https://www.pexels.com/photo/1094770/) |
| `storyTimeline2016` | S3 timeline | [#5466150](https://www.pexels.com/photo/5466150/) |
| `storyTimeline2018` | S3 timeline | [#5974413](https://www.pexels.com/photo/5974413/) |
| `storyTimeline2021` | S3 timeline | [#5974237](https://www.pexels.com/photo/5974237/) |
| `storyTimeline2024` | S3 timeline | [#30336909](https://www.pexels.com/photo/30336909/) |
| `storyCommunity` | S6 community split | [#2553425](https://www.pexels.com/photo/2553425/) |

Story S5 shop marquee (decorative, aria-hidden): #5466228, #6790966, #5973992,
#7109995, #5711903 (reserve pool: #6790066, #5974237). Story `og:image` reuses
`storyHero` (#5466227) at 1200×630. All 24 Story photo ids returned HTTP 200 on
2026-07-17.

### Story reserves

| Slot | Reserve 1 | Reserve 2 |
|---|---|---|
| `storyHero` | #5710910 | #5973848 |
| `storyOrigin` | #313776 | #5059649 |
| `storyTimeline2016` | #5466228 | #6790966 |
| `storyTimeline2018` | #5973992 | #6790760 |
| `storyTimeline2021` | #7109995 | #5711903 |
| `storyTimeline2024` | #8113029 | #36689494 |
| `storyCommunity` | #28845803 | #8473699 |

## Part 15 hero-video contrast (measured on real frames)

Hero videos are brighter in the eyebrow zone than their posters, so each hero's
scrim was re-measured against actual video frames (grabbed via headless Chrome).
The our-work and story scrims were raised from /92 to **/94→/88→/89** to hold AA:

| Hero | Scrim | oak-300 eyebrow (worst frame) |
|---|---|---|
| /residential | /94/88/89 | 5.11 ✅ |
| /commercial | /90/80/82 | 4.58 ✅ |
| /our-work | /94/88/89 (was /92) | 4.68 ✅ (4.35 at /92 — failed) |
| /story | /94/88/89 (was /92) | 4.66 ✅ (4.33 at /92 — failed) |

_Last verified: 2026-07-17_
