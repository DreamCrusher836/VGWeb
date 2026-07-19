import { media } from "@/lib/media";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ImageTextSplit } from "@/components/ui/ImageTextSplit";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { SketchTable } from "@/components/ui/SketchTable";
import { InView } from "@/components/ui/InView";

/**
 * OriginSection — company story. Same cream surface as ValueSection (visually
 * continuous), separated by a short centered rule. Image left / text right on lg
 * (reverse), with an original trestle-table line-art tucked into the text
 * column's lower-right on lg. Content + sketch reveal once on scroll via InView.
 */
export function OriginSection() {
  return (
    <Section bg="cream-50" className="overflow-x-clip">
      {/* Separator between the two cream sections. */}
      <div className="mx-auto mb-16 h-0.5 w-24 bg-sage-300/40" />

      <InView>
        <ImageTextSplit
          reverse
          media={
            <ImageFrame
              src={media.origin.src}
              alt={media.origin.alt}
              className="reveal-up"
            />
          }
        >
          <div className="reveal-up relative">
            <SectionHeading
              eyebrow="The Story"
              title="A side project that outgrew the garage."
              tone="dark"
              align="left"
            />
            <p className="mt-6 font-body text-body-md text-ink-900/80">
              It began with a workbench for a neighbor and a set of benches
              donated to a school fundraiser. People asked who made them — then
              asked for their own. One garage and many sawdust-filled weekends
              later, we are a full shop building for homes and businesses
              nationwide.
            </p>
            <div className="mt-8">
              <Button variant="primary" size="md" href="/story">
                Read Our Story
              </Button>
            </div>

            {/* Decorative trestle-table sketch, lower-right (lg only). */}
            <SketchTable className="pointer-events-none absolute -bottom-6 right-0 hidden h-28 w-36 translate-y-1/2 lg:block" />
          </div>
        </ImageTextSplit>
      </InView>
    </Section>
  );
}
