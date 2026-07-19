import type { Metadata } from "next";
import Image from "next/image";
import { media, video, workOg } from "@/lib/media";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { ChevronDivider } from "@/components/ui/ChevronDivider";
import { SketchArrow } from "@/components/ui/SketchArrow";
import { InView } from "@/components/ui/InView";
import { ImageTextSplit } from "@/components/ui/ImageTextSplit";
import { AmbientVideo } from "@/components/ui/AmbientVideo";
import { WorkGrid } from "@/components/ui/WorkGrid";
import { Marquee } from "@/components/ui/Marquee";
import { FinalCta } from "@/components/sections/FinalCta";

const TITLE =
  "Our Work — Portfolio of Custom Furniture & Millwork | Heartwood & Grain Co.";
const DESCRIPTION =
  "Browse the full portfolio of Heartwood & Grain Co. — custom tables, kitchen islands, bars, and built-ins across residential, commercial, and hospitality work, filterable by sector.";

export const metadata: Metadata = {
  // Absolute so the layout's "%s — Heartwood & Grain Co." template isn't appended.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/our-work" },
  openGraph: {
    type: "website",
    siteName: "Heartwood & Grain Co.",
    title: TITLE,
    description: DESCRIPTION,
    url: "/our-work",
    images: [
      {
        url: workOg.url,
        width: workOg.width,
        height: workOg.height,
        alt: "Inside the Heartwood & Grain Co. workshop.",
      },
    ],
  },
};

export default function OurWorkPage() {
  return (
    <>
      {/* ── W1 · Sub-page hero (shorter — the grid is the point) ───────────── */}
      {/*
        Same treatment as the other sub-page heroes but min-h 55vh. Scrim raised to
        /94→/88→/89 for Part 15: the hero VIDEO (#6789896, a carpenter at work) is
        brighter in the eyebrow zone than the workHero photo — measured across 3
        frames the oak-300 eyebrow needs /94 (4.68; at /92 it was 4.35, a fail).
      */}
      <section className="relative isolate -mt-[var(--nav-h)] flex min-h-[55vh] flex-col justify-center overflow-hidden bg-gradient-to-b from-pine-900 to-ink-900 pt-[var(--nav-h)]">
        <AmbientVideo
          hero
          sources={video.ourWorkHero.sources}
          poster={media.workHero.src}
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
              <Eyebrow tone="accent">Our Work</Eyebrow>
            </div>
            <h1
              className="hero-rise mt-4 text-display-lg font-display uppercase tracking-display text-white"
              style={{ animationDelay: "80ms" }}
            >
              Every commission, documented.
            </h1>
            <p
              className="hero-rise mt-6 max-w-[48ch] font-body text-body-lg text-white/80"
              style={{ animationDelay: "160ms" }}
            >
              Homes, offices, and taprooms — the whole portfolio, in one place to
              browse.
            </p>
            {/* Gestures down toward the grid. */}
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

      {/* ── W2 · Filterable portfolio grid ─────────────────────────────────── */}
      <Section bg="cream-50">
        <InView>
          <div className="reveal-up mx-auto max-w-2xl text-center">
            <SectionHeading
              eyebrow="The Portfolio"
              title="Nine rooms we changed."
              tone="dark"
              align="center"
            />
            <p className="mx-auto mt-5 max-w-[46ch] font-body text-body-md text-ink-900/80">
              Filter by the kind of space, then open any piece to see how it came
              together.
            </p>
          </div>
        </InView>
        <div className="mt-12">
          <WorkGrid />
        </div>
      </Section>

      {/* ── W3 · Featured story band (tan) ─────────────────────────────────── */}
      {/*
        Cuts up into the cream grid and down into the cream video band with its own
        oak chevrons. Heading is pine-900 (white fails AA on oak-500); the primary
        button is pine-700/white (9.31:1). The photo sits in a slightly rotated
        white card for a pinned-print feel.
      */}
      <Section bg="oak-500" chevronTop chevronBottom className="overflow-x-clip">
        <InView>
          <div className="relative">
            <ImageTextSplit
              media={
                <div className="reveal-up mx-auto w-full max-w-md rotate-[-1deg] rounded-none bg-white p-3 shadow-deep">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-none">
                    <Image
                      src={media.workFeaturedStory.src}
                      alt={media.workFeaturedStory.alt}
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              }
            >
              <div className="reveal-up">
                <Eyebrow tone="tan">Featured Story</Eyebrow>
                <h2 className="mt-3 max-w-[18ch] font-display text-display-lg uppercase text-pine-900">
                  The bookshop counter, start to finish.
                </h2>
                <p className="mt-5 max-w-[46ch] font-body text-body-md text-ink-900">
                  One reception desk, five honest steps — from a café-napkin sketch
                  to the morning the doors opened. We wrote the whole thing down.
                </p>
                <div className="mt-8">
                  <Button variant="primary" size="lg" href="/#case-study">
                    Read the Five Steps
                  </Button>
                </div>
              </div>
            </ImageTextSplit>

            {/* Connector arrow, text → image (lg only). */}
            <SketchArrow
              variant="swoop"
              color="white"
              className="pointer-events-none absolute left-[46%] top-[40%] hidden h-16 w-16 -rotate-6 lg:block"
            />
          </div>
        </InView>
      </Section>

      {/* ── W4 · Shop reel video band ──────────────────────────────────────── */}
      <Section bg="cream-100">
        <div className="mx-auto max-w-2xl text-center">
          <InView>
            <div className="reveal-up">
              <SectionHeading
                eyebrow="Inside The Shop"
                title="Sawdust, daily."
                tone="dark"
                align="center"
              />
            </div>
          </InView>
        </div>
        <div className="mx-auto mt-12 max-w-3xl rounded-none bg-white p-2 shadow-deep">
          <div className="relative aspect-[16/9] overflow-hidden rounded-none">
            <AmbientVideo
              sources={video.shopReel.sources}
              poster={media.workHero.src}
              posterAlt=""
              posterSizes="(min-width: 1024px) 768px, 100vw"
            />
          </div>
        </div>
      </Section>

      {/* ── W5 · Detail marquee (full-bleed) ───────────────────────────────── */}
      <section className="bg-cream-50 py-16">
        <Container>
          <InView>
            <div className="reveal-up mx-auto max-w-2xl text-center">
              <SectionHeading
                eyebrow="In The Details"
                title="A closer look."
                tone="dark"
                align="center"
              />
            </div>
          </InView>
        </Container>
        <div className="mt-10">
          <Marquee />
        </div>
      </section>

      {/* ── W6 · Final CTA (shared pattern, portfolio copy) ────────────────── */}
      <FinalCta
        title="Your project belongs in this grid."
        body="Tell us what you're picturing — we'll help you shape it and then build it to last."
        primaryLabel="Start a Project"
        primaryHref="/contact"
        linkLabel="or see how we work →"
        linkHref="/story"
      />
    </>
  );
}
