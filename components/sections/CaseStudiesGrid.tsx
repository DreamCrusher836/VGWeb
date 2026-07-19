import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CaseCard } from "@/components/ui/CaseCard";
import { InView } from "@/components/ui/InView";
import { caseStudies } from "@/lib/projects";

/**
 * CaseStudiesGrid — heading rail + 3 linked case-study cards in an asymmetric
 * editorial layout (first card full width of the right zone, cards 2–3 side by
 * side below at md+). Receives the tan feature's downward saw-cut into cream-50.
 * Cards stagger in on scroll.
 */
export function CaseStudiesGrid() {
  const [first, ...rest] = caseStudies;

  return (
    <Section bg="cream-50">
      <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">
        {/* Left rail */}
        <div className="lg:col-span-4">
          <InView>
            <div className="reveal-up">
              <SectionHeading
                eyebrow="Case Studies"
                title="Every piece has a paper trail."
                tone="dark"
                align="left"
              />
              <p className="mt-6 max-w-[42ch] font-body text-body-md text-ink-900/80">
                Every commission is documented from the first sketch to the final
                install — so the story behind each piece stays as clear as the
                joinery that holds it together.
              </p>
              <div className="mt-8">
                <Button
                  variant="outline"
                  size="md"
                  href="/our-work"
                  className="text-pine-700"
                >
                  Browse All Case Studies
                </Button>
              </div>
            </div>
          </InView>
        </div>

        {/* Right zone — asymmetric card grid */}
        <div className="mt-12 lg:col-span-8 lg:mt-0">
          <InView>
            <div className="grid gap-6">
              <div className="reveal-up" style={{ transitionDelay: "0ms" }}>
                <CaseCard study={first} sizes="(min-width: 1024px) 62vw, 100vw" />
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {rest.map((study, i) => (
                  <div
                    key={study.slug}
                    className="reveal-up"
                    style={{ transitionDelay: `${(i + 1) * 80}ms` }}
                  >
                    <CaseCard
                      study={study}
                      sizes="(min-width: 1024px) 31vw, (min-width: 768px) 50vw, 100vw"
                    />
                  </div>
                ))}
              </div>
            </div>
          </InView>
        </div>
      </div>
    </Section>
  );
}
