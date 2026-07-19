import type { ReactNode } from "react";
import Image from "next/image";
import { media } from "@/lib/media";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SketchArrow, type SketchArrowVariant } from "@/components/ui/SketchArrow";
import { SketchNapkin } from "@/components/ui/SketchNapkin";
import { SketchCounterPlan } from "@/components/ui/SketchCounterPlan";
import { ProcessStep } from "@/components/ui/ProcessStep";
import { InView } from "@/components/ui/InView";
import { cn } from "@/components/ui/cn";

/**
 * CaseStudyFeature — the page centerpiece: a fictional 5-step process story for a
 * reception desk built for "The Anders Room" (a fictional bookshop & café). Tan
 * (oak-500) band that CUTS UP into the cream above (chevronTop) and hands back
 * DOWN to cream below (chevronBottom).
 *
 * ── CONTRAST on oak-500 (#C29A6B) — measured, small text needs ≥ 4.5:1 ──────────
 *   ink-900   on oak-500 ...... 5.58:1  ✅ AA      → ALL body / eyebrow / copy
 *   pine-900  on oak-500 ...... 4.20:1  ✅ AA-large → display HEADINGS (h2, h3)
 *   pine-700  on oak-500 ...... 3.60:1  ⚠️ graphical → decorative underline (≥3:1 ok)
 *   white     on oak-500 ...... 2.58:1  ❌ FAIL     → decorative-only (aria-hidden
 *                                                     numbers + arrows), never text
 *   white     on pine-700 ..... 9.31:1  ✅ AA       → the primary CTA button
 *
 *   DEVIATION: the spec calls for white headings and ink-900/70–/80 body on the
 *   tan, but those measure 2.58 / 3.27 / 3.94 (all fail AA), and the spec itself
 *   asks to "verify ≥ 4.5:1". So headings use pine-900 (AA-large) and all body
 *   text uses full ink-900 (5.58). White is kept only for the decorative,
 *   aria-hidden step numbers and connector arrows.
 */

// ── Media helpers ────────────────────────────────────────────────────────────

function PhotoMedia({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-none shadow-lift">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 45vw, 100vw"
        className="object-cover"
      />
    </div>
  );
}

function SketchCard({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-none bg-white p-8 shadow-lift">
      <div className="mx-auto w-full max-w-[22rem]">{children}</div>
    </div>
  );
}

/** Connector arrow to the next step (lg only, decorative). */
function Connector({
  variant,
  side,
  flip,
  rotate,
}: {
  variant: SketchArrowVariant;
  side: "left" | "right";
  flip?: boolean;
  rotate: string;
}) {
  return (
    <SketchArrow
      variant={variant}
      color="white"
      flip={flip}
      className={cn(
        "pointer-events-none absolute -bottom-8 hidden h-14 w-14 lg:block",
        side === "left" ? "left-[16%]" : "right-[16%]",
        rotate,
      )}
    />
  );
}

// ── Section ──────────────────────────────────────────────────────────────────

export function CaseStudyFeature() {
  return (
    <Section
      id="case-study"
      bg="oak-500"
      chevronTop
      chevronBottom
      containerClassName="!py-[calc(var(--section-y)*1.25)]"
    >
      {/* Header */}
      <div className="mx-auto max-w-3xl text-center">
        <InView>
          <div className="reveal-up">
            <SectionHeading
              eyebrow="Process, Start to Finish"
              title="Anatomy of a commission."
              underlineWord="commission"
              tone="tan"
              align="center"
            />
            <p className="mx-auto mt-6 max-w-[46ch] font-body text-body-md text-ink-900">
              How one bookshop counter went from a napkin sketch to opening day —
              in five honest steps.
            </p>
          </div>
        </InView>
      </div>

      {/* The 5 steps */}
      <div className="mt-16 flex flex-col gap-y-16 lg:mt-24 lg:gap-y-24">
        <ProcessStep
          n={1}
          media={
            <PhotoMedia src={media.caseStep1.src} alt={media.caseStep1.alt} />
          }
          lead="It started with a feeling, not a drawing."
          body="The owners of The Anders Room wanted a desk that felt like it had always been there — something between a library counter and a workbench, ready to anchor the room from the first morning it opened."
          connector={<Connector variant="curl" side="right" rotate="rotate-[95deg]" />}
        />

        <ProcessStep
          n={2}
          reverse
          media={
            <SketchCard>
              <SketchNapkin className="w-full" />
            </SketchCard>
          }
          lead="One owner sketched her grandfather's shop counter from memory."
          body="It was loose and a little crooked, drawn on a café napkin over coffee. We took that honest little drawing and translated it into measured plans without losing what made it hers."
          connector={<Connector variant="hook" side="left" flip rotate="rotate-[80deg]" />}
        />

        <ProcessStep
          n={3}
          media={
            <SketchCard>
              <SketchCounterPlan className="w-full" />
            </SketchCard>
          }
          lead="Every detail was settled on paper before the first cut."
          body="Quartersawn white oak, hand-cut joinery, and a warm brass footrail — all drawn to scale, so the shop knew exactly what it was building and where each board would land."
          connector={<Connector variant="swoop" side="right" rotate="rotate-[70deg]" />}
        />

        <ProcessStep
          n={4}
          reverse
          media={
            <PhotoMedia src={media.caseStep4.src} alt={media.caseStep4.alt} />
          }
          lead="The clever parts are the ones you never notice."
          body="Bookmatched panels wrap the front, a cash drawer hides in plain sight, and every cable disappears into a chase cut through the leg — so the counter always reads calm and uncluttered."
          connector={<Connector variant="curl" side="left" flip rotate="rotate-[85deg]" />}
        />

        <ProcessStep
          n={5}
          media={
            <PhotoMedia src={media.caseStep5.src} alt={media.caseStep5.alt} />
          }
          lead="We set it in place overnight, in the dark and the quiet."
          body="By the time the doors opened the next morning, the counter looked like it had waited years for the room. The first customer set a coffee down on it without a second thought."
        />
      </div>

      {/* Finale */}
      <div className="mx-auto mt-20 max-w-2xl text-center lg:mt-28">
        <InView>
          <div className="reveal-up">
            <h3 className="font-display text-display-md uppercase tracking-display text-pine-900">
              The counter opened with the doors.
            </h3>
            <p className="mx-auto mt-4 max-w-[48ch] font-body text-body-md text-ink-900">
              That&apos;s how every commission goes here — one honest step at a
              time, until the piece belongs to the room.
            </p>
            <div className="mt-8">
              <Button variant="primary" size="lg" href="/our-work">
                See the Full Case Study
              </Button>
            </div>
          </div>
        </InView>
      </div>
    </Section>
  );
}
