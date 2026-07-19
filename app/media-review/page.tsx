/**
 * MEDIA REVIEW — temporary QA route (noindex) for the Part 11 media pass.
 *
 * The slot ids were pre-selected from search results, not chosen visually, so
 * this page renders every hotlinked photo at the aspect the site actually uses,
 * with its slot key, alt, and Pexels link, in one scroll.
 *
 * The hero appears twice — raw and under the real scrim — because it is the one
 * image whose legibility depends on the overlay.
 *
 * Delete this route once the picks are signed off.
 */

import type { Metadata } from "next";
import Image from "next/image";
import {
  media,
  video,
  marquee,
  storyMarquee,
  ogImage,
  type MediaKey,
  type VideoKey,
} from "@/lib/media";

export const metadata: Metadata = {
  title: "Media Review",
  description: "Internal QA sheet for hotlinked photography.",
  robots: { index: false, follow: false },
};

/** Where each slot renders, so a bad pick is easy to place. */
const USED_BY: Record<MediaKey, string> = {
  hero: "Homepage hero — background, under scrim",
  value: "Value section — “Built once. Built right.”",
  origin: "Origin section — “A side project that outgrew the garage.”",
  projectMapleRidge: "Featured projects — Maple Ridge Residence",
  projectFoundersHall: "Featured projects — Founders Hall Taproom",
  projectMeridian: "Featured projects — Meridian Workspace",
  projectLarkspur: "Featured projects — Larkspur Residence",
  caseStep1: "Case study feature — step 1",
  caseStep4: "Case study feature — step 4",
  caseStep5: "Case study feature — step 5",
  caseAndersRoom: "Case studies grid — The Anders Room",
  caseHollisHouse: "Case studies grid — Hollis House",
  caseNorthFork: "Case studies grid — North Fork Taproom",
  // Residential (Part 12)
  resHero: "Residential B1 — sub-page hero (bright; needs a heavy /94 scrim)",
  resIntro: "Residential B2 — intro split",
  resDiningTables: "Residential B3 — Dining Tables card",
  resKitchenIslands: "Residential B3 — Kitchen Islands card",
  resBuiltIns: "Residential B3 — Built-Ins card (photo is a kitchen, not shelving)",
  resLiveEdge: "Residential B3 — Live-Edge card (photo is an outdoor patio set)",
  resMaterials: "Residential B5 — materials strip",
  // Commercial (Part 13)
  comHero: "Commercial C1 — sub-page hero (dark; standard /90 scrim)",
  comCapabilities: "Commercial C2 — capabilities split (+ C5 video poster)",
  comOffices: "Commercial C3 — Offices card (photo reads as a dining/firewood setup)",
  comRestaurants: "Commercial C3 — Restaurants card",
  comHospitality: "Commercial C3 — Hospitality card",
  comRetail: "Commercial C3 — Retail card",
  comProcess: "Commercial C6 — process strip",
  // Our Work (Part 14)
  workHero: "Our Work W1 — sub-page hero (+ W4 video poster)",
  workCedarVine: "Our Work grid — Cedar & Vine Wine Bar (new)",
  workJuniperLane: "Our Work grid — Juniper Lane Study (new; photo leans kitchen)",
  workFeaturedStory: "Our Work W3 — featured story band (bookshop)",
  // Story (Part 15)
  storyHero: "Story S1 — sub-page hero (video poster)",
  storyOrigin: "Story S2 — origin split",
  storyTimeline2016: "Story S3 — timeline 2016",
  storyTimeline2018: "Story S3 — timeline 2018",
  storyTimeline2021: "Story S3 — timeline 2021",
  storyTimeline2024: "Story S3 — timeline 2024",
  storyCommunity: "Story S6 — community split (bookshop)",
};

/** Where each background video plays. */
const VIDEO_USED_BY: Record<VideoKey, string> = {
  hero: "Homepage hero — ambient loop under the scrim (poster: hero photo)",
  craft: "Residential B4 — craft band, in the white card (poster: value photo)",
  production: "Commercial C5 — production band, in the white card (poster: comCapabilities)",
  shopReel: "Our Work W4 — shop-reel band, in the white card (poster: workHero)",
  // Part 15 per-page hero videos (poster = each page's hero photo)
  residentialHero: "Residential hero — chisel handwork (hero-mode: desktop only)",
  commercialHero: "Commercial hero — circular saw (hero-mode: desktop only)",
  ourWorkHero: "Our Work hero — carpenter at work (hero-mode: desktop only)",
  storyHero: "Story hero — maker planning (hero-mode: desktop only)",
  storyShop: "Story S5 — inside-the-shop band (poster: value photo)",
};

const keys = Object.keys(media) as MediaKey[];
const videoKeys = Object.keys(video) as VideoKey[];

function Tile({ slot }: { slot: MediaKey }) {
  const m = media[slot];
  return (
    <li className="rounded-none border-2 border-sage-300/40 bg-white p-4">
      <div
        className="relative overflow-hidden rounded-none"
        style={{ aspectRatio: `${m.width} / ${m.height}` }}
      >
        <Image
          src={m.src}
          alt={m.alt}
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="mt-4 font-body text-body-sm text-ink-900">
        <p className="font-semibold">{slot}</p>
        <p className="mt-1 text-ink-900/70">{USED_BY[slot]}</p>
        <p className="mt-2 text-ink-900/80">“{m.alt}”</p>
        <p className="mt-2 text-ink-900/60">
          {m.width}×{m.height} ·{" "}
          <a
            href={m.page}
            target="_blank"
            rel="noreferrer"
            className="underline decoration-oak-500 underline-offset-4"
          >
            Pexels #{m.id}
          </a>
        </p>
        <p className="mt-1 font-mono text-[11px] text-ink-900/50">
          reserves in lib/media.ts → backup1 · backup2
        </p>
      </div>
    </li>
  );
}

export default function MediaReviewPage() {
  return (
    <main className="bg-cream-50 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <h1 className="font-display text-display-lg uppercase tracking-display text-pine-700">
          Media review
        </h1>
        <p className="mt-4 max-w-[62ch] font-body text-body-md text-ink-900/80">
          Every photo is hotlinked live from the Pexels CDN — nothing is stored in
          the repo. Each tile renders at the aspect the site uses. To swap one,
          change its <code>src</code> id in <code>lib/media.ts</code> to one of its
          two reserves.
        </p>

        <section className="mt-12">
          <h2 className="font-display text-display-md uppercase tracking-display text-pine-700">
            Hero — as it actually appears
          </h2>
          <p className="mt-2 max-w-[62ch] font-body text-body-sm text-ink-900/70">
            The hero sits under a pine-900 scrim tuned so the eyebrow, h1, and body
            text clear WCAG AA against this photo&apos;s brightest patches. Left is
            the raw crop; right is what visitors see.
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div>
              <div className="relative aspect-[16/9] overflow-hidden rounded-none">
                <Image src={media.hero.src} alt="" fill sizes="45vw" className="object-cover" />
              </div>
              <p className="mt-2 font-body text-body-sm text-ink-900/60">raw hero photo</p>
            </div>
            <div>
              <div className="relative aspect-[16/9] overflow-hidden rounded-none bg-pine-900">
                <Image src={media.hero.src} alt="" fill sizes="45vw" className="object-cover" />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-pine-900/90 via-pine-900/80 to-pine-900/82"
                />
                <p className="absolute inset-0 flex items-center px-6 font-display text-2xl uppercase tracking-display text-white">
                  Where solid wood meets serious craft.
                </p>
              </div>
              <p className="mt-2 font-body text-body-sm text-ink-900/60">
                under the live /90→/80→/82 scrim
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-display-md uppercase tracking-display text-pine-700">
            All {keys.length} slots
          </h2>
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {keys.map((slot) => (
              <Tile key={slot} slot={slot} />
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-display-md uppercase tracking-display text-pine-700">
            Background videos (muted preview)
          </h2>
          <p className="mt-2 max-w-[62ch] font-body text-body-sm text-ink-900/70">
            These autoplay muted here for review. On the site they lazy-load, fade
            in over a photo poster, pause off-screen, and never load under
            reduced-motion or data-saver. Swap an id in <code>lib/media.ts</code>.
          </p>
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {videoKeys.map((key) => {
              const v = video[key];
              return (
                <li
                  key={key}
                  className="rounded-none border-2 border-sage-300/40 bg-white p-4"
                >
                  <div className="relative aspect-[16/9] overflow-hidden rounded-none bg-pine-900">
                    <video
                      src={v.src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-4 font-body text-body-sm text-ink-900">
                    <p className="font-semibold">{key}</p>
                    <p className="mt-1 text-ink-900/70">{VIDEO_USED_BY[key]}</p>
                    <p className="mt-2 text-ink-900/60">
                      <a
                        href={v.page}
                        target="_blank"
                        rel="noreferrer"
                        className="underline decoration-oak-500 underline-offset-4"
                      >
                        Pexels video #{v.id}
                      </a>
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-ink-900/50">
                      reserves in lib/media.ts → backup1 · backup2
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-display-md uppercase tracking-display text-pine-700">
            Our Work detail marquee ({marquee.length} decorative photos)
          </h2>
          <p className="mt-2 max-w-[62ch] font-body text-body-sm text-ink-900/70">
            Auto-scrolls on the Our Work page; decorative (aria-hidden). Reserve
            pool if any 404s lives in <code>lib/media.ts</code>.
          </p>
          <ul className="mt-6 grid grid-cols-3 gap-4 sm:grid-cols-6">
            {marquee.map((photo) => (
              <li key={photo.id}>
                <div className="relative aspect-square overflow-hidden rounded-none border-2 border-sage-300/40">
                  <Image src={photo.src} alt="" fill sizes="120px" className="object-cover" />
                </div>
                <p className="mt-1 text-center font-mono text-[11px] text-ink-900/50">
                  #{photo.id}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-display-md uppercase tracking-display text-pine-700">
            Story shop marquee ({storyMarquee.length} decorative photos)
          </h2>
          <ul className="mt-6 grid grid-cols-3 gap-4 sm:grid-cols-5">
            {storyMarquee.map((photo) => (
              <li key={photo.id}>
                <div className="relative aspect-square overflow-hidden rounded-none border-2 border-sage-300/40">
                  <Image src={photo.src} alt="" fill sizes="120px" className="object-cover" />
                </div>
                <p className="mt-1 text-center font-mono text-[11px] text-ink-900/50">
                  #{photo.id}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-display-md uppercase tracking-display text-pine-700">
            Social share card
          </h2>
          <div className="mt-6 max-w-xl">
            <div className="relative aspect-[1200/630] overflow-hidden rounded-none border-2 border-sage-300/40">
              <Image src={ogImage.url} alt="" fill sizes="40vw" className="object-cover" />
            </div>
            <p className="mt-2 font-body text-body-sm text-ink-900/60">
              og:image — {ogImage.width}×{ogImage.height}, the hero photo re-cropped
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
