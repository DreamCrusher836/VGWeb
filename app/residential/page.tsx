import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { media, video, residentialOg } from "@/lib/media";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { ChevronDivider } from "@/components/ui/ChevronDivider";
import { SketchArrow } from "@/components/ui/SketchArrow";
import { SketchCredenza } from "@/components/ui/SketchCredenza";
import { AnnotationNumber } from "@/components/ui/AnnotationNumber";
import { InView } from "@/components/ui/InView";
import { ImageTextSplit } from "@/components/ui/ImageTextSplit";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { AmbientVideo } from "@/components/ui/AmbientVideo";
import { FinalCta } from "@/components/sections/FinalCta";
import { cn } from "@/components/ui/cn";

const TITLE =
  "Residential — Custom Furniture for Your Home | Heartwood & Grain Co.";
const DESCRIPTION =
  "Heirloom dining tables, kitchen islands, built-ins, and live-edge pieces — designed around how you live and handcrafted by hand in our Columbus, Ohio shop.";

export const metadata: Metadata = {
  // Absolute so the layout's "%s — Heartwood & Grain Co." template isn't appended.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/residential" },
  openGraph: {
    type: "website",
    siteName: "Heartwood & Grain Co.",
    title: TITLE,
    description: DESCRIPTION,
    url: "/residential",
    images: [
      {
        url: residentialOg.url,
        width: residentialOg.width,
        height: residentialOg.height,
        alt: "A custom kitchen island by Heartwood & Grain Co.",
      },
    ],
  },
};

// ── B3 data ───────────────────────────────────────────────────────────────────

const SIGNATURE = [
  {
    slot: "resDiningTables",
    tag: "For Gathering",
    name: "Dining Tables",
    line: "Trestle, pedestal, or extension leaf — sized to your room and built to be leaned on for decades.",
  },
  {
    slot: "resKitchenIslands",
    tag: "The Working Heart",
    name: "Kitchen Islands",
    line: "A work surface, a gathering spot, and real storage, joined into one solid centerpiece.",
  },
  {
    slot: "resBuiltIns",
    tag: "Made To Fit",
    name: "Built-Ins & Shelving",
    line: "Bookcases, benches, and cabinetry scribed to your walls like they always belonged there.",
  },
  {
    slot: "resLiveEdge",
    tag: "One Of A Kind",
    name: "Live-Edge Pieces",
    line: "Single slabs kept in their natural shape and finished to show every year of grain.",
  },
] as const;

// ── B4 data ───────────────────────────────────────────────────────────────────

const PROCESS = [
  {
    n: 1,
    title: "Measure your space",
    line: "We come to you — measuring the room, the light, and the way you actually move through it.",
  },
  {
    n: 2,
    title: "Choose the wood together",
    line: "You pick the species and the board; we help you picture how the grain will read once it's built.",
  },
  {
    n: 3,
    title: "Built & delivered by us",
    line: "We build it in our Ohio shop and set it in place ourselves — no flat-pack, no freight company.",
  },
] as const;

// ── B3 card ───────────────────────────────────────────────────────────────────

function SignatureCard({
  item,
  index,
}: {
  item: (typeof SIGNATURE)[number];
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

export default function ResidentialPage() {
  return (
    <>
      {/* ── B1 · Sub-page hero ─────────────────────────────────────────────── */}
      {/*
        Mirrors the homepage hero: bleeds under the fixed nav (-mt-nav-h) with a
        matching pt so content clears it. Shorter (min-h 60vh). The scrim is heavier
        than the homepage's — resHero (#15409513) is a bright white kitchen, so the
        eyebrow/h1/body only clear WCAG AA against its brightest patch at /94→/88→/89
        (oak-300 eyebrow 4.68, white h1 7.81, white/80 body 5.54). Re-measure if the
        photo changes; a darker hero would let this lighten. See CREDITS.md.
      */}
      <section className="relative isolate -mt-[var(--nav-h)] flex min-h-[60vh] flex-col justify-center overflow-hidden bg-gradient-to-b from-pine-900 to-ink-900 pt-[var(--nav-h)]">
        <AmbientVideo
          hero
          sources={video.residentialHero.sources}
          poster={media.resHero.src}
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
              <Eyebrow tone="accent">Residential</Eyebrow>
            </div>
            <h1
              className="hero-rise mt-4 text-display-lg font-display uppercase tracking-display text-white"
              style={{ animationDelay: "80ms" }}
            >
              Furniture for the rooms you actually live in.
            </h1>
            <p
              className="hero-rise mt-6 max-w-[52ch] font-body text-body-lg text-white/80"
              style={{ animationDelay: "160ms" }}
            >
              Heirloom tables, islands, and built-ins — designed around how your
              home really works, then built by hand to outlast the mortgage.
            </p>
            <div
              className="hero-rise mt-8"
              style={{ animationDelay: "240ms" }}
            >
              <Button variant="accent" size="lg" href="/contact">
                Start Your Piece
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

      {/* ── B2 · Intro split ───────────────────────────────────────────────── */}
      <Section bg="cream-50" className="overflow-x-clip">
        <InView>
          <div className="relative">
            <ImageTextSplit
              media={
                <ImageFrame
                  src={media.resIntro.src}
                  alt={media.resIntro.alt}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="reveal-up"
                />
              }
            >
              <div className="reveal-up">
                <SectionHeading
                  eyebrow="Made For Home"
                  title="One of a kind, built around your life."
                  underlineWord="life"
                  tone="dark"
                  align="left"
                />
                <p className="mt-6 font-body text-body-md text-ink-900/80">
                  Every piece begins with your room — the light it gets, the way
                  your family gathers, the wood you keep coming back to. Nothing
                  here comes off a shelf. We measure, sketch, and build to fit the
                  life already happening under your roof.
                </p>
                <Link
                  href="/story"
                  className="mt-6 inline-flex rounded-none font-body text-body-md font-semibold text-pine-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-500"
                >
                  See how we work &rarr;
                </Link>
              </div>
            </ImageTextSplit>

            {/* Gutter arrow (lg only) — between the columns, never over text. */}
            <SketchArrow
              variant="curl"
              color="oak-500"
              className="pointer-events-none absolute left-[43%] top-[34%] hidden h-16 w-16 -rotate-12 lg:block"
            />
          </div>
        </InView>
      </Section>

      {/* ── B3 · Signature pieces ──────────────────────────────────────────── */}
      <Section bg="cream-100">
        <InView>
          <div className="reveal-up">
            <SectionHeading
              eyebrow="What We Make"
              title="Signature pieces for the home."
              tone="dark"
              align="left"
            />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SIGNATURE.map((item, i) => (
              <SignatureCard key={item.slot} item={item} index={i} />
            ))}
          </div>
        </InView>
      </Section>

      {/* ── B4 · Craft video band (tan centerpiece) ────────────────────────── */}
      {/*
        Mirrors Part 8's oak-500 band: cuts up into B3 and down into B5 with its
        own oak chevrons. Per the site's measured contrast rules, headings on tan
        are pine-900 (white fails AA on oak-500) and all body copy is full ink-900
        (ink-900/80 measures 3.94 and fails). The big step numerals are white and
        decorative (aria-hidden) — the visible label carries the meaning.
      */}
      <Section bg="oak-500" chevronTop chevronBottom className="overflow-x-clip">
        <div className="mx-auto max-w-2xl text-center">
          <InView>
            <div className="reveal-up">
              <SectionHeading
                eyebrow="The Craft"
                title="Watch the surface come to life."
                underlineWord="life"
                tone="tan"
                align="center"
              />
              <p className="mx-auto mt-5 max-w-[46ch] font-body text-body-md text-ink-900">
                A few passes with a sharp plane and rough-sawn lumber turns to
                glass. This is the part we love most.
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
                sources={video.craft.sources}
                poster={media.value.src}
                posterAlt=""
                posterSizes="(min-width: 1024px) 768px, 100vw"
              />
            </div>
          </div>
        </div>

        {/* Condensed 3-step process (echoes the homepage 5-step story). */}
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

      {/* ── B5 · Materials strip ───────────────────────────────────────────── */}
      <Section bg="cream-100" className="overflow-x-clip">
        <InView>
          <ImageTextSplit
            reverse
            media={
              <ImageFrame
                src={media.resMaterials.src}
                alt={media.resMaterials.alt}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="reveal-up"
              />
            }
          >
            <div className="reveal-up relative">
              <SectionHeading
                eyebrow="Materials"
                title="Walnut, oak, cherry, ash — sourced responsibly."
                underlineWord="responsibly"
                tone="dark"
                align="left"
              />
              <p className="mt-6 font-body text-body-md text-ink-900/80">
                We buy from mills that replant what they cut, and we pick our
                boards one at a time — never by the pallet. Mostly domestic
                hardwoods, sometimes a reclaimed beam with a past. If a tree came
                down in your own yard, bring it to us.
              </p>
              <ul className="mt-6 flex flex-wrap gap-3">
                {["Walnut", "White Oak", "Cherry", "Ash"].map((wood) => (
                  <li
                    key={wood}
                    className="rounded-full border-2 border-sage-300 px-4 py-1.5 font-body text-body-sm font-medium text-ink-900 transition-colors duration-base ease-craft hover:border-oak-500"
                  >
                    {wood}
                  </li>
                ))}
              </ul>

              {/* Decorative credenza line-art, lower-right (lg only, draws on scroll). */}
              <SketchCredenza className="pointer-events-none absolute -bottom-4 right-0 hidden h-24 w-40 translate-y-1/2 lg:block" />
            </div>
          </ImageTextSplit>
        </InView>
      </Section>

      {/* ── B6 · Testimonial ───────────────────────────────────────────────── */}
      <Section bg="cream-50">
        <InView>
          <figure className="reveal-up mx-auto max-w-2xl text-center">
            <Eyebrow>From Our Clients</Eyebrow>
            <span
              aria-hidden="true"
              className="mt-3 block font-hand text-6xl leading-none text-oak-500"
            >
              &ldquo;
            </span>
            <blockquote className="-mt-2 font-body text-body-lg italic text-ink-900/90">
              We didn&apos;t just want a dining table — we wanted the one our kids
              would remember. They listened to that, and now it&apos;s the first
              thing everyone crowds around.
            </blockquote>
            <figcaption className="mt-5 font-body text-body-sm font-semibold not-italic text-pine-700">
              &mdash; Elena R., Clintonville
            </figcaption>
          </figure>
        </InView>
      </Section>

      {/* ── B7 · Final CTA (shared pattern, residential copy) ──────────────── */}
      <FinalCta
        title="Your room is waiting on its centerpiece."
        body="Tell us about the space and how you use it — we'll take it from a sketch to your doorstep."
        primaryLabel="Start a Project"
        primaryHref="/contact"
        linkLabel="or browse our work →"
        linkHref="/our-work"
      />
    </>
  );
}
