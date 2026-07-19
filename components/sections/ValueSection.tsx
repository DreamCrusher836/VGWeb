import { media } from "@/lib/media";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SketchArrow } from "@/components/ui/SketchArrow";
import { ImageTextSplit } from "@/components/ui/ImageTextSplit";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { InView } from "@/components/ui/InView";

/**
 * ValueSection — craftsmanship promise. Text left / image right on lg, image-first
 * when stacked. A curl sketch-arrow sits in the grid gutter (lg only), gesturing
 * from the headline toward the image. Content reveals once on scroll via InView.
 */
export function ValueSection() {
  return (
    <Section bg="cream-50" className="overflow-x-clip">
      <InView>
        <div className="relative">
          <ImageTextSplit
            media={
              <ImageFrame
                src={media.value.src}
                alt={media.value.alt}
                className="reveal-up"
              />
            }
          >
            <div className="reveal-up">
              <SectionHeading
                eyebrow="Our Standard"
                title="Built once. Built right."
                underlineWord="right"
                tone="dark"
                align="left"
              />
              <p className="mt-6 font-body text-body-md text-ink-900/80">
                We choose boards for grain and character, then join them the slow
                way — mortise, tenon, and dovetail — so nothing leans on glue
                alone. Every commission starts with a conversation and ends with a
                piece worth handing down. To us, that is a relationship, not a
                transaction.
              </p>
            </div>
          </ImageTextSplit>

          {/* Gutter arrow (lg only) — sits between the columns, never over text. */}
          <SketchArrow
            variant="curl"
            color="oak-500"
            className="pointer-events-none absolute left-[43%] top-[34%] hidden h-16 w-16 -rotate-12 lg:block"
          />
        </div>
      </InView>
    </Section>
  );
}
