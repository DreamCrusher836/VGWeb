import type { Metadata } from "next";
import { ogImage } from "@/lib/media";
import { Hero } from "@/components/sections/Hero";
import { ValueSection } from "@/components/sections/ValueSection";
import { OriginSection } from "@/components/sections/OriginSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { CaseStudyFeature } from "@/components/sections/CaseStudyFeature";
import { CaseStudiesGrid } from "@/components/sections/CaseStudiesGrid";
import { FinalCta } from "@/components/sections/FinalCta";

const HOME_TITLE =
  "Heartwood & Grain Co. | Custom Furniture & Millwork in Columbus";
const HOME_DESCRIPTION =
  "Heirloom-grade custom furniture, built-ins, and commercial millwork — designed with you and built by hand in our Columbus, Ohio workshop.";

export const metadata: Metadata = {
  // Absolute title so the brand isn't duplicated by the layout's title template.
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Heartwood & Grain Co.",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "/",
    images: [
      { url: ogImage.url, width: ogImage.width, height: ogImage.height, alt: "Heartwood & Grain Co." },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [ogImage.url],
  },
};

// JSON-LD LocalBusiness schema (fictional data).
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  name: "Heartwood & Grain Co.",
  description: HOME_DESCRIPTION,
  url: "https://heartwoodandgrain.co",
  image: ogImage.url,
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1200 Grainmill Ave",
    addressLocality: "Columbus",
    addressRegion: "OH",
    postalCode: "43215",
    addressCountry: "US",
  },
  areaServed: "United States",
  knowsAbout: [
    "Custom furniture",
    "Architectural millwork",
    "Built-ins",
    "Commercial fit-outs",
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <Hero />
      {/* Full homepage flow — every color change is joined by a saw-cut chevron:
          hero(dark) → value/origin(cream-50) → services/projects(cream-100) →
          case-study(oak) → grid(cream-50) → CTA(cream-100) → footer(pine). */}
      <ValueSection />
      <OriginSection />
      <ServicesSection />
      <FeaturedProjects />
      <CaseStudyFeature />
      <CaseStudiesGrid />
      <FinalCta />
    </>
  );
}
