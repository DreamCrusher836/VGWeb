import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { media, video, commercialOg } from "@/lib/media";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { ChevronDivider } from "@/components/ui/ChevronDivider";
import { SketchArrow } from "@/components/ui/SketchArrow";
import { SketchTable } from "@/components/ui/SketchTable";
import { AnnotationNumber } from "@/components/ui/AnnotationNumber";
import { InView } from "@/components/ui/InView";
import { ImageTextSplit } from "@/components/ui/ImageTextSplit";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { AmbientVideo } from "@/components/ui/AmbientVideo";
import { StatStrip, type Stat } from "@/components/ui/StatStrip";
import { FinalCta } from "@/components/sections/FinalCta";
import { cn } from "@/components/ui/cn";

const TITLE =
  "Commercial — Furniture & Millwork at Scale | Heartwood & Grain Co.";
const DESCRIPTION =
  "Commercial furniture and architectural millwork at fit-out scale — offices, restaurants, hospitality, and retail, designed with your team and built by hand in Ohio.";

export const metadata: Metadata = {
  // Absolute so the layout's "%s — Heartwood & Grain Co." template isn't appended.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/commercial" },
  openGraph: {
    type: "website",
    siteName: "Heartwood & Grain Co.",
    title: TITLE,
    description: DESCRIPTION,
    url: "/commercial",
    images: [
      {
        url: commercialOg.url,
        width: commercialOg.width,
        height: commercialOg.height,
        alt: "A commercial dining fit-out by Heartwood & Grain Co.",
      },
    ],
  },
};

// ── C3 data ───────────────────────────────────────────────────────────────────

const SECTORS = [
  {
    slot: "comOffices",
    tag: "Where Work Happens",
    name: "Offices & Workplaces",
    line: "Conference tables, workstations, and common-area pieces that take daily use in stride.",
  },
  {
    slot: "comRestaurants",
    tag: "Built For Service",
    name: "Restaurants & Cafés",
    line: "Counters, tabletops, and banquettes finished to survive a full house, every night.",
  },
  {
    slot: "comHospitality",
    tag: "Room To Gather",
    name: "Hospitality & Taprooms",
    line: "Communal tables, bar tops, and lounge pieces scaled to a crowd.",
  },
  {
    slot: "comRetail",
    tag: "Sells The Room",
    name: "Retail & Showrooms",
    line: "Counters, displays, and fixtures that make the product — and the space — look right.",
  },
] as const;

// ── C4 data (fictional but plausible) ─────────────────────────────────────────

const STATS: Stat[] = [
  { value: 120, suffix: "+", label: "commercial installs" },
  { value: 48, label: "states shipped" },
  { value: 14, suffix: "-week", label: "average lead time" },
  { value: 1, label: "shop, zero outsourcing" },
];

// ── C5 data ───────────────────────────────────────────────────────────────────

const PROCESS = [
  {
    n: 1,
    title: "Scope & site measure",
    line: "We walk the space, confirm dimensions, and pin down the deadline before anything is drawn.",
  },
  {
    n: 2,
    title: "Drawings & samples approved",
    line: "You sign off on shop drawings and real wood samples — no surprises on delivery day.",
  },
  {
    n: 3,
    title: "Fabrication & white-glove install",
    line: "We build it in Ohio, then our own crew installs around your operating hours.",
  },
] as const;

// ── C3 card (same pattern as Residential B3) ──────────────────────────────────

function SectorCard({
  item,
  index,
}: {
  item: (typeof SECTORS)[number];
  index: number;
}) {
  const m = media[item.slot];
  return (
    <Link
      href="/contact"
      style={{ transitionDelay: `${index * 80}ms` }}
      className={cn(
        "reveal-up group block rounded-none border-2 border-transparent bg-white",
        "transition-[border-color,box-shadow,opacity,transform] duration-base ease-craft",
        "hover:border-oak-500 hover:shadow-lift",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-oak-500",
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-none">
        <Image
          src={m.src}
          alt={m.alt}
          fill
          sizes="(min-width: 768px) 45vw, 100vw"
          className="object-cover transition-transform duration-base ease-craft group-hover:scale-[1.04]"
        />
      </div>
      <div className="p-5">
        <Eyebrow>{item.tag}</Eyebrow>
        <h3 className="mt-2 font-display text-xl uppercase tracking-display text-pine-700">
          {item.name}
        </h3>
        <p className="mt-2 font-body text-body-sm text-ink-900/70">{item.line}</p>
      </div>
    </Link>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function CommercialPage() {
  return (
    <>
      {/* ── C1 · Sub-page hero ─────────────────────────────────────────────── */}
      {/*
        Same treatment as the Residential hero: bleeds under the fixed nav
        (-mt-nav-h + matching pt), min-h 60vh. comHero (#31071253) is a dark
        restaurant interior, so the standard /90→/80→/82 scrim already clears AA
        with room to spare (eyebrow 5.26, h1 9.41, body 6.26) — the photo stays
        readable. Re-measure if the photo changes. See CREDITS.md.
      */}
      <section className="relative isolate -mt-[var(--nav-h)] flex min-h-[60vh] flex-col justify-center overflow-hidden bg-gradient-to-b from-pine-900 to-ink-900 pt-[var(--nav-h)]">
        <AmbientVideo
          hero
          sources={video.commercialHero.sources}
          poster={media.comHero.src}
          posterSizes="100vw"
          posterPreload
          imageClassName="hero-zoom"
          className="-z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-pine-900/90 via-pine-900/80 to-pine-900/82"
        />

        <Container>
          <div className="max-w-3xl">
            <div className="hero-rise" style={{ animationDelay: "0ms" }}>
              <Eyebrow tone="accent">Commercial</Eyebrow>
            </div>
            <h1
              className="hero-rise mt-4 text-display-lg font-display uppercase tracking-display text-white"
              style={{ animationDelay: "80ms" }}
            >
              Furniture and millwork at fit-out scale.
            </h1>
            <p
              className="hero-rise mt-6 max-w-[54ch] font-body text-body-lg text-white/80"
              style={{ animationDelay: "160ms" }}
            >
              Offices, restaurants, hospitality, retail — one shop, one standard,
              whatever the square footage.
            </p>
            <div
              className="hero-rise mt-8 flex flex-wrap gap-4"
              style={{ animationDelay: "240ms" }}
            >
              <Button variant="accent" size="lg" href="/contact">
                Scope Your Project
              </Button>
              <Button
                variant="outline"
                size="lg"
                href="/our-work"
                className="text-white"
              >
                See Case Studies
              </Button>
            </div>
          </div>
        </Container>

        <ChevronDivider
          fill="cream-50"
          direction="up"
          className="absolute inset-x-0 bottom-0 -mb-px z-raised"
        />
      </section>

      {/* ── C2 · Capabilities intro ────────────────────────────────────────── */}
      <Section bg="cream-50" className="overflow-x-clip">
        <InView>
          <div className="relative">
            <ImageTextSplit
              media={
                <ImageFrame
                  src={media.comCapabilities.src}
                  alt={media.comCapabilities.alt}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="reveal-up"
                />
              }
            >
              <div className="reveal-up">
                <SectionHeading
                  eyebrow="What We Deliver"
                  title="From a single statement desk to a full build-out."
                  underlineWord="build-out"
                  tone="dark"
                  align="left"
                />
                <p className="mt-6 font-body text-body-md text-ink-900/80">
                  We work from your architect&apos;s drawings or start from a napkin
                  sketch — then build the volume without dropping the hand-made
                  standard. Every joint is cut the same way, whether it&apos;s one
                  reception desk or two hundred tabletops, and we install on your
                  timeline instead of ours.
                </p>
                <Link
                  href="/story"
                  className="mt-6 inline-flex rounded-none font-body text-body-md font-semibold text-pine-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-500"
                >
                  How engagements work &rarr;
                </Link>
              </div>
            </ImageTextSplit>

            {/* Gutter arrow (lg only) — between the columns, never over text. */}
            <SketchArrow
              variant="hook"
              color="oak-500"
              className="pointer-events-none absolute left-[44%] top-[36%] hidden h-16 w-16 rotate-6 lg:block"
            />
          </div>
        </InView>
      </Section>

      {/* ── C3 · Sectors served ────────────────────────────────────────────── */}
      <Section bg="cream-100">
        <InView>
          <div className="reveal-up">
            <SectionHeading
              eyebrow="Sectors We Serve"
              title="Built for the room it works in."
              tone="dark"
              align="left"
            />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SECTORS.map((item, i) => (
              <SectorCard key={item.slot} item={item} index={i} />
            ))}
          </div>
        </InView>
      </Section>

      {/* ── C4 · Numbers band ──────────────────────────────────────────────── */}
      {/*
        pine-700 trust band. Enters AND exits with its own pine chevrons (up into
        the cream sectors above, down into the tan band below). The tan C5 below
        therefore carries only its BOTTOM chevron — this pine chevron already forms
        the C4/C5 seam, so C5 doesn't repeat it (two chevrons can't share a seam).
      */}
      <Section bg="pine-700" chevronTop chevronBottom>
        <div className="mx-auto max-w-2xl text-center">
          <InView>
            <div className="reveal-up">
              <SectionHeading
                eyebrow="Proof In Numbers"
                title="Scale you can plan around."
                tone="light"
                align="center"
              />
            </div>
          </InView>
        </div>
        <div className="mt-12">
          <StatStrip stats={STATS} />
        </div>
      </Section>

      {/* ── C5 · Production video band (tan centerpiece) ───────────────────── */}
      {/*
        Mirrors Part 12's craft band. Headings on tan are pine-900 and body is full
        ink-900 (white / ink-900-at-80% fail AA on oak-500). Only the bottom chevron
        here — the top seam is the pine chevron from C4 above.
      */}
      <Section bg="oak-500" chevronBottom className="overflow-x-clip">
        <div className="mx-auto max-w-2xl text-center">
          <InView>
            <div className="reveal-up">
              <SectionHeading
                eyebrow="Built In-House"
                title="Capacity without compromise."
                underlineWord="compromise"
                tone="tan"
                align="center"
              />
              <p className="mx-auto mt-5 max-w-[46ch] font-body text-body-md text-ink-900">
                One roof, our own crews, every board cut here. Scaling up has never
                meant shipping it out.
              </p>
            </div>
          </InView>
        </div>

        {/* Video in a white-card frame, flanked by two gesturing arrows (lg). */}
        <div className="relative mx-auto mt-12 max-w-3xl">
          <SketchArrow
            variant="swoop"
            color="white"
            className="pointer-events-none absolute -left-8 top-1/2 hidden h-16 w-16 -translate-y-1/2 rotate-6 lg:block"
          />
          <SketchArrow
            variant="swoop"
            color="white"
            flip
            className="pointer-events-none absolute -right-8 top-1/2 hidden h-16 w-16 -translate-y-1/2 -rotate-6 lg:block"
          />
          <div className="rounded-none bg-white p-2 shadow-deep">
            <div className="relative aspect-[16/9] overflow-hidden rounded-none">
              <AmbientVideo
                sources={video.production.sources}
                poster={media.comCapabilities.src}
                posterAlt=""
                posterSizes="(min-width: 1024px) 768px, 100vw"
              />
            </div>
          </div>
        </div>

        {/* Condensed 3-step process. */}
        <InView>
          <ol className="mx-auto mt-16 grid max-w-4xl gap-10 sm:grid-cols-3">
            {PROCESS.map((step, i) => (
              <li
                key={step.n}
                className="reveal-up text-center"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <span aria-hidden="true" className="block">
                  <AnnotationNumber n={step.n} tone="light" className="leading-none" />
                </span>
                <p className="mt-2 font-body text-body-md font-semibold text-pine-900">
                  {step.title}
                </p>
                <p className="mx-auto mt-1 max-w-[34ch] font-body text-body-sm text-ink-900">
                  {step.line}
                </p>
              </li>
            ))}
          </ol>
        </InView>
      </Section>

      {/* ── C6 · Process assurance strip ───────────────────────────────────── */}
      <Section bg="cream-100" className="overflow-x-clip">
        <InView>
          <ImageTextSplit
            reverse
            media={
              <ImageFrame
                src={media.comProcess.src}
                alt={media.comProcess.alt}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="reveal-up"
              />
            }
          >
            <div className="reveal-up relative">
              <SectionHeading
                eyebrow="How We Work"
                title="One point of contact, start to install."
                underlineWord="install"
                tone="dark"
                align="left"
              />
              <p className="mt-6 font-body text-body-md text-ink-900/80">
                You get one project manager from first estimate to final
                walk-through — not a relay of departments. We draw everything before
                we cut, and our install crews work clean and quiet around businesses
                that can&apos;t afford to close.
              </p>
              <ul className="mt-6 flex flex-wrap gap-3">
                {["Design", "Drawings", "Fabrication", "Install"].map((step) => (
                  <li
                    key={step}
                    className="rounded-full border-2 border-sage-300 px-4 py-1.5 font-body text-body-sm font-medium text-ink-900 transition-colors duration-base ease-craft hover:border-oak-500"
                  >
                    {step}
                  </li>
                ))}
              </ul>

              {/* Decorative table line-art, lower-right (lg only, draws on scroll). */}
              <SketchTable className="pointer-events-none absolute -bottom-4 right-0 hidden h-24 w-36 translate-y-1/2 lg:block" />
            </div>
          </ImageTextSplit>
        </InView>
      </Section>

      {/* ── C7 · Client voice ──────────────────────────────────────────────── */}
      <Section bg="cream-50">
        <InView>
          <figure className="reveal-up mx-auto max-w-2xl text-center">
            <Eyebrow>From Our Partners</Eyebrow>
            <span
              aria-hidden="true"
              className="mt-3 block font-hand text-6xl leading-none text-oak-500"
            >
              &ldquo;
            </span>
            <blockquote className="-mt-2 font-body text-body-lg italic text-ink-900/90">
              They hit a fourteen-week deadline two other shops called impossible,
              and the crew was out before we opened Monday morning. Two years and a
              few thousand pints later, not one joint on those communal tables has
              budged.
            </blockquote>
            <figcaption className="mt-5 font-body text-body-sm font-semibold not-italic text-pine-700">
              &mdash; Marcus T., Taproom Owner, Franklinton
            </figcaption>
          </figure>
        </InView>
      </Section>

      {/* ── C8 · Final CTA (shared pattern, commercial copy) ───────────────── */}
      <FinalCta
        title="Let's talk about your space and your deadline."
        body="Send us the drawings, the square footage, or just the idea — we'll scope it and come back with a real timeline."
        primaryLabel="Scope Your Project"
        primaryHref="/contact"
        linkLabel="or read a full case study →"
        linkHref="/our-work"
      />
    </>
  );
}
