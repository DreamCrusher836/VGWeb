import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Tell us about your space and timeline. Start a custom furniture or millwork project with Heartwood & Grain Co. in Columbus, Ohio.",
};

export default function ContactPage() {
  return (
    <Section bg="cream-50">
      <SectionHeading
        eyebrow="Start a project"
        title="Contact"
        underlineWord="Contact"
        tone="dark"
      />
      <p className="mt-6 max-w-[60ch] font-body text-body-lg text-ink-900">
        Placeholder page — tell us about your space and timeline. The enquiry
        form is built in a later part.
      </p>
    </Section>
  );
}
