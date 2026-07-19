import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SketchArrow } from "@/components/ui/SketchArrow";
import { SketchCredenza } from "@/components/ui/SketchCredenza";
import { InView } from "@/components/ui/InView";

/**
 * ServicesSection — the centered "what we do" moment. A slightly darker cream-100
 * band (saw-cut from the cream-50 above), a centered heading + two service
 * mini-cards, an original credenza line-art that draws itself on scroll (flanked
 * by hand-drawn arrows on lg), and a closing display line.
 *
 * Each block is wrapped in its own InView so it reveals — and the credenza draws —
 * as it scrolls into view. Headings: this section's SectionHeading is the page's
 * fourth h2; the closing line is an h3.
 */

interface ServiceCardProps {
  label: string;
  line: string;
  linkLabel: string;
  href: string;
  delay: string;
}

function ServiceCard({ label, line, linkLabel, href, delay }: ServiceCardProps) {
  return (
    <div className="reveal-up" style={{ transitionDelay: delay }}>
      <div className="group h-full border border-sage-300/40 bg-cream-50 p-8 transition duration-base ease-craft hover:-translate-y-0.5 hover:border-oak-500 hover:shadow-lift">
        <Eyebrow tone="dark">{label}</Eyebrow>
        <p className="mt-3 font-body text-body-sm text-ink-900/80">{line}</p>
        <Link
          href={href}
          className="mt-4 inline-flex font-body text-body-sm font-medium text-pine-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-500"
        >
          {linkLabel}
        </Link>
      </div>
    </div>
  );
}

export function ServicesSection() {
  return (
    <Section bg="cream-100" chevronTop>
      <div className="mx-auto max-w-4xl">
        {/* 1 · Heading block */}
        <InView>
          <div className="reveal-up text-center">
            <SectionHeading
              eyebrow="What We Build"
              title="One shop. Two kinds of client. Zero shortcuts."
              align="center"
              tone="dark"
            />
            <p className="mx-auto mt-6 max-w-[58ch] font-body text-body-md text-ink-900/80">
              For homeowners, we build the one-of-a-kind: dining tables, kitchen
              islands, and built-ins made to fit a single room. For businesses, we
              take on full-scale commercial work — offices, restaurants, and
              hospitality spaces. Different scale, same hands, same standard on
              every joint.
            </p>
          </div>
        </InView>

        {/* 2 · Service split row */}
        <InView>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <ServiceCard
              label="Residential"
              line="Statement pieces for the rooms you live in."
              linkLabel="Explore residential →"
              href="/residential"
              delay="0ms"
            />
            <ServiceCard
              label="Commercial"
              line="Millwork and furnishings at fit-out scale."
              linkLabel="Explore commercial →"
              href="/commercial"
              delay="80ms"
            />
          </div>
        </InView>

        {/* 3 · Sketch centerpiece */}
        <InView>
          <div className="relative mt-16">
            {/* Left arrow points IN toward the sketch (lg only). */}
            <SketchArrow
              variant="hook"
              color="oak-500"
              className="pointer-events-none absolute left-0 top-1/2 hidden h-16 w-16 -translate-y-1/2 -rotate-12 lg:block"
            />
            <SketchCredenza className="reveal-up mx-auto w-[min(560px,80%)]" />
            {/* Right arrow points DOWN toward the closing line (lg only). */}
            <SketchArrow
              variant="swoop"
              color="oak-500"
              flip
              className="pointer-events-none absolute -bottom-4 right-0 hidden h-16 w-16 rotate-[70deg] lg:block"
            />
          </div>
        </InView>

        {/* 4 · Closing statement */}
        <InView>
          <h3 className="reveal-up mx-auto mt-16 max-w-[26ch] text-center font-display text-display-md uppercase tracking-display text-pine-700">
            Drawn by hand. Cut by hand. Delivered like it matters.
          </h3>
        </InView>
      </div>
    </Section>
  );
}
