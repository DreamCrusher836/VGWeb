import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { media, video, storyMarquee, storyOg } from "@/lib/media";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ChevronDivider } from "@/components/ui/ChevronDivider";
import { SketchArrow } from "@/components/ui/SketchArrow";
import { SketchCredenza } from "@/components/ui/SketchCredenza";
import { InView } from "@/components/ui/InView";
import { ImageTextSplit } from "@/components/ui/ImageTextSplit";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { AmbientVideo } from "@/components/ui/AmbientVideo";
import { Timeline, type Milestone } from "@/components/ui/Timeline";
import { Marquee } from "@/components/ui/Marquee";
import { FinalCta } from "@/components/sections/FinalCta";

const TITLE = "Our Story — From Fundraiser to Furniture Shop | Heartwood & Grain Co.";
const DESCRIPTION =
  "How Heartwood & Grain Co. grew from a set of donated fundraiser tables in a one-car garage into a custom furniture shop shipping nationwide — still built by hand in Ohio.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/story" },
  openGraph: {
    type: "website",
    siteName: "Heartwood & Grain Co.",
    title: TITLE,
    description: DESCRIPTION,
    url: "/story",
    images: [
      {
        url: storyOg.url,
        width: storyOg.width,
        height: storyOg.height,
        alt: "Inside the Heartwood & Grain Co. workshop.",
      },
    ],
  },
};

// ── S3 data ───────────────────────────────────────────────────────────────────

const MILESTONES: Milestone[] = [
  {
    year: "2016",
    title: "The Fundraiser Table",
    body: "The long tables that started it all — built over a few weekends in a borrowed garage, then given away to a neighborhood school. We had no idea they would change everything.",
    image: media.storyTimeline2016.src,
    alt: media.storyTimeline2016.alt,
  },
  {
    year: "2018",
    title: "First Commercial Commission",
    body: "A local café asked for a counter and a dozen tables. It was the first time we hired help to hit a deadline, and the first time we let ourselves call this a business.",
    image: media.storyTimeline2018.src,
    alt: media.storyTimeline2018.alt,
  },
  {
    year: "2021",
    title: "The Shop on Fifth",
    body: "We outgrew the garage for good and moved into a real shop on Fifth Street — room for long stock, proper machines, and a bench for every pair of hands.",
    image: media.storyTimeline2021.src,
    alt: media.storyTimeline2021.alt,
  },
  {
    year: "2024",
    title: "Shipping Nationwide",
    body: "These days our work leaves Ohio for homes and businesses across the country. Bigger reach, same rule: built by the same hands, one commission at a time.",
    image: media.storyTimeline2024.src,
    alt: media.storyTimeline2024.alt,
  },
];

// ── S4 value glyphs (original line-art, drawn on scroll) ──────────────────────

function Glyph({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="h-12 w-12 stroke-pine-700"
    >
      {children}
    </svg>
  );
}

/** A hand plane in side profile (material honesty). */
function PlaneGlyph() {
  const paths = [
    "M6,30 L42,30 L42,23 L27,23 L25,17 L20,17 L18,23 L6,23 Z", // body
    "M6,33 L42,33", // sole
    "M12,23 C11,18 16,18 15,23", // front knob
    "M34,23 C33,13 41,13 39,23", // rear tote
    "M22,30 L25,24", // blade
  ];
  return (
    <Glyph>
      {paths.map((d, i) => (
        <path key={i} d={d} pathLength={1} data-draw="" style={{ animationDelay: `${i * 60}ms` }} />
      ))}
    </Glyph>
  );
}

/** Two hands clasping (people first). */
function HandshakeGlyph() {
  const paths = [
    "M5,34 L20,27", // left forearm
    "M43,20 L28,27", // right forearm
    "M19,27 C23,22 25,22 29,27", // clasp top
    "M19,27 C23,31 25,31 29,27", // clasp bottom
    "M24,24 L24,30", // grip
  ];
  return (
    <Glyph>
      {paths.map((d, i) => (
        <path key={i} d={d} pathLength={1} data-draw="" style={{ animationDelay: `${i * 60}ms` }} />
      ))}
    </Glyph>
  );
}

/** Concentric tree rings, centre drifting for an organic feel (leave it better). */
function RingGlyph() {
  const rings = [
    { cx: 25, cy: 24, r: 3 },
    { cx: 24, cy: 24, r: 8 },
    { cx: 23, cy: 24, r: 13 },
    { cx: 22.5, cy: 24, r: 18 },
  ];
  return (
    <Glyph>
      {rings.map((c, i) => (
        <circle
          key={i}
          cx={c.cx}
          cy={c.cy}
          r={c.r}
          pathLength={1}
          data-draw=""
          style={{ animationDelay: `${i * 60}ms` }}
        />
      ))}
    </Glyph>
  );
}

const VALUES = [
  {
    glyph: <PlaneGlyph />,
    title: "Material Honesty",
    body: "Solid wood, always — no veneers pretending to be something they're not. If we build it from oak, it's oak all the way through.",
  },
  {
    glyph: <HandshakeGlyph />,
    title: "People First",
    body: "The relationship outlasts the build. We'd rather earn the next commission than win the argument on this one.",
  },
  {
    glyph: <RingGlyph />,
    title: "Leave It Better",
    body: "We donate our offcuts, buy local timber first, and plant more than we use. The forest was here before us; we'd like it here after.",
  },
];

// ── Page ──────────────────────────────────────────────────────────────────────

export default function StoryPage() {
  return (
    <>
      {/* ── S1 · Sub-page hero ─────────────────────────────────────────────── */}
      {/*
        Scrim /94→/88→/89: measured against the hero VIDEO (#6789904, a maker
        planning), which is brighter in the eyebrow zone than the storyHero photo.
        Across 3 frames the oak-300 eyebrow needs /94 (4.66; at /92 it was 4.33).
        Contextual hero video per Part 15 A1 (the photo poster is the LCP).
      */}
      <section className="relative isolate -mt-[var(--nav-h)] flex min-h-[60vh] flex-col justify-center overflow-hidden bg-gradient-to-b from-pine-900 to-ink-900 pt-[var(--nav-h)]">
        <AmbientVideo
          hero
          sources={video.storyHero.sources}
          poster={media.storyHero.src}
          posterSizes="100vw"
          posterPreload
          imageClassName="hero-zoom"
          className="-z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-pine-900/94 via-pine-900/88 to-pine-900/89"
        />

        <Container>
          <div className="max-w-3xl">
            <div className="hero-rise" style={{ animationDelay: "0ms" }}>
              <Eyebrow tone="accent">Our Story</Eyebrow>
            </div>
            <h1
              className="hero-rise mt-4 text-display-lg font-display uppercase tracking-display text-white"
              style={{ animationDelay: "80ms" }}
            >
              Built by neighbors, for neighbors.
            </h1>
            <p
              className="hero-rise mt-6 max-w-[50ch] font-body text-body-lg text-white/80"
              style={{ animationDelay: "160ms" }}
            >
              We started with one table for a school fundraiser. We never really
              planned the rest — it just kept coming.
            </p>
            {/* Gestures down toward the story. */}
            <SketchArrow
              variant="swoop"
              color="white"
              className="hero-rise mt-10 h-20 w-20 rotate-90"
            />
          </div>
        </Container>

        <ChevronDivider
          fill="cream-50"
          direction="up"
          className="absolute inset-x-0 bottom-0 -mb-px z-raised"
        />
      </section>

      {/* ── S2 · Origin narrative ──────────────────────────────────────────── */}
      <Section bg="cream-50" className="overflow-x-clip">
        <InView>
          <div className="relative">
            <ImageTextSplit
              media={
                <ImageFrame
                  src={media.storyOrigin.src}
                  alt={media.storyOrigin.alt}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="reveal-up"
                />
              }
            >
              <div className="reveal-up">
                <SectionHeading
                  eyebrow="Where It Started"
                  title="A garage, a fundraiser, and one very long table."
                  underlineWord="table"
                  tone="dark"
                  align="left"
                />
                <p className="mt-6 font-body text-body-md text-ink-900/80">
                  The first pieces we ever built weren&apos;t for clients — they
                  were a set of long tables donated to a neighborhood school
                  fundraiser. People asked who made them, and then they asked for
                  their own.
                </p>
                <p className="mt-4 font-body text-body-md text-ink-900/80">
                  The orders didn&apos;t stop. A one-car garage became a proper
                  shop, the shop became a company, and somewhere in there building
                  furniture went from a weekend habit to the whole point.
                </p>
              </div>
            </ImageTextSplit>

            <SketchArrow
              variant="curl"
              color="oak-500"
              className="pointer-events-none absolute left-[43%] top-[36%] hidden h-16 w-16 -rotate-12 lg:block"
            />
          </div>
        </InView>
      </Section>

      {/* ── S3 · Timeline ──────────────────────────────────────────────────── */}
      <Section bg="cream-50">
        <InView>
          <div className="reveal-up mx-auto max-w-2xl text-center">
            <SectionHeading
              eyebrow="The Long Way Here"
              title="From there to here."
              tone="dark"
              align="center"
            />
          </div>
        </InView>
        <div className="mt-16">
          <Timeline milestones={MILESTONES} />
        </div>
      </Section>

      {/* ── S4 · Values band (tan) ─────────────────────────────────────────── */}
      {/*
        Heading is pine-900 (white fails AA on oak-500). The value cards are white,
        so their pine-700 glyphs + headings and ink-900 body all clear AA.
      */}
      <Section bg="oak-500" chevronTop chevronBottom>
        <div className="mx-auto max-w-2xl text-center">
          <InView>
            <div className="reveal-up">
              <SectionHeading
                eyebrow="What We Believe"
                title="Three rules we never break."
                underlineWord="never"
                tone="tan"
                align="center"
              />
            </div>
          </InView>
        </div>

        <InView>
          <ul className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <li
                key={v.title}
                className="reveal-up rounded-none bg-white p-8 shadow-lift"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {v.glyph}
                <h3 className="mt-5 font-display text-lg uppercase tracking-display text-pine-700">
                  {v.title}
                </h3>
                <p className="mt-3 font-body text-body-sm text-ink-900/80">{v.body}</p>
              </li>
            ))}
          </ul>
        </InView>
      </Section>

      {/* ── S5 · Inside-the-shop video band ────────────────────────────────── */}
      <Section bg="cream-100">
        <div className="mx-auto max-w-2xl text-center">
          <InView>
            <div className="reveal-up">
              <SectionHeading
                eyebrow="The Shop Today"
                title="Same hands, bigger room."
                tone="dark"
                align="center"
              />
            </div>
          </InView>
        </div>
        <div className="mx-auto mt-12 max-w-3xl rounded-none bg-white p-2 shadow-deep">
          <div className="relative aspect-[16/9] overflow-hidden rounded-none">
            <AmbientVideo
              sources={video.storyShop.sources}
              poster={media.value.src}
              posterAlt=""
              posterSizes="(min-width: 1024px) 768px, 100vw"
            />
          </div>
        </div>
        <div className="mt-12">
          <Marquee photos={storyMarquee} label="A strip of workshop photographs" />
        </div>
      </Section>

      {/* ── S6 · Community thread ──────────────────────────────────────────── */}
      <Section bg="cream-50" className="overflow-x-clip">
        <InView>
          <ImageTextSplit
            reverse
            media={
              <ImageFrame
                src={media.storyCommunity.src}
                alt={media.storyCommunity.alt}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="reveal-up"
              />
            }
          >
            <div className="reveal-up relative">
              <SectionHeading
                eyebrow="Community"
                title="We still build for the block."
                underlineWord="block"
                tone="dark"
                align="left"
              />
              <p className="mt-6 font-body text-body-md text-ink-900/80">
                Success didn&apos;t move us out of the neighborhood — it dug us in.
                We still donate a piece to the same fundraiser every year, train
                apprentices from down the street, and throw the doors open on First
                Fridays.
              </p>
              <Link
                href="/our-work"
                className="mt-6 inline-flex rounded-none font-body text-body-md font-semibold text-pine-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-500"
              >
                See our work around town &rarr;
              </Link>

              <SketchCredenza className="pointer-events-none absolute -bottom-4 right-0 hidden h-24 w-40 translate-y-1/2 lg:block" />
            </div>
          </ImageTextSplit>
        </InView>
      </Section>

      {/* ── S7 · Final CTA ─────────────────────────────────────────────────── */}
      <FinalCta
        title="Come see what we're building next."
        body="There's always something on the bench. Tell us what you're dreaming up and we'll make room for it."
        primaryLabel="Start a Project"
        primaryHref="/contact"
        linkLabel="or browse the portfolio →"
        linkHref="/our-work"
      />
    </>
  );
}
