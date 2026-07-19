import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SketchArrow } from "@/components/ui/SketchArrow";
import { SketchTable } from "@/components/ui/SketchTable";
import { InView } from "@/components/ui/InView";

/**
 * FinalCta — the pre-footer conversion block on a cream-100 band that cuts up
 * into the cream-50 grid above (chevronTop). Centered heading + line + CTA row,
 * with a flipped SketchTable as a faint background flourish on lg (aria-hidden,
 * pointer-events-none, ink-900/20 so it never reduces text contrast).
 *
 * Bottom edge is plain — the Footer's own upward chevron closes the page.
 *
 * `-mb-[var(--nav-h)]` closes the seam to the footer: the hero bleeds under the
 * fixed nav via `-mt-[var(--nav-h)]`, which shifts all of <main>'s content up by
 * nav-h and leaves an equal phantom band of body-cream at the bottom of <main>.
 * As a page's terminal section, FinalCta cancels that band so the footer's pine
 * chevron cuts directly into this cream-100 (gapless). It therefore only belongs
 * on pages whose hero uses `-mt-[var(--nav-h)]` (homepage, Residential).
 *
 * Copy is props with the homepage wording as defaults, so `<FinalCta />` renders
 * the homepage block unchanged while other pages pass their own strings.
 */
export interface FinalCtaProps {
  title?: string;
  body?: string;
  primaryLabel?: string;
  primaryHref?: string;
  linkLabel?: string;
  linkHref?: string;
}

export function FinalCta({
  title = "Got a room that needs a centerpiece?",
  body = "Tell us what you're dreaming up. We'll bring the sawdust.",
  primaryLabel = "Start a Project",
  primaryHref = "/contact",
  linkLabel = "or see how we work →",
  linkHref = "/story",
}: FinalCtaProps = {}) {
  return (
    <Section
      bg="cream-100"
      chevronTop
      className="-mb-[var(--nav-h)]"
      containerClassName="!py-[calc(var(--section-y)*1.15)]"
    >
      <div className="relative">
        {/* Background flourish (lg only) — beside the text, never over the words. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-1/2 hidden w-1/3 max-w-sm -translate-y-1/2 lg:block"
        >
          <SketchTable stroke="stroke-ink-900/20" className="w-full -scale-x-100" />
        </div>

        {/* Content */}
        <div className="relative mx-auto max-w-2xl text-center">
          <InView>
            <div className="reveal-up">
              <SketchArrow
                variant="curl"
                color="oak-500"
                className="mx-auto mb-2 h-12 w-12 rotate-[110deg]"
              />
              <SectionHeading title={title} tone="dark" align="center" />
              <p className="mx-auto mt-5 max-w-[46ch] font-body text-body-lg text-ink-900/80">
                {body}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button variant="primary" size="lg" href={primaryHref}>
                  {primaryLabel}
                </Button>
                <Link
                  href={linkHref}
                  className="rounded-none font-body text-body-md text-pine-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-500"
                >
                  {linkLabel}
                </Link>
              </div>
            </div>
          </InView>
        </div>
      </div>
    </Section>
  );
}
