import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ChevronDivider } from "@/components/ui/ChevronDivider";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * Footer — server component. Opens with a pine-700 saw-cut that cuts UP into the
 * section above, then a 3-zone grid (brand / Explore / Resources) and a pine-900
 * legal strip.
 *
 * Color / contrast (surface = pine-700; small text needs ≥ 4.5:1):
 *   - Links: white/85 → white (7.29 / 9.31) ✅
 *   - Column headers + tagline: cream-100 (7.85) ✅  — the spec's "sage-300" for
 *     these small labels is only 3.85:1, so we use cream-100 to hold AA.
 *   - Legal bar (on pine-900): cream-100/80 (6.54) ✅ — sage-300 there was 4.49
 *     (a hair under AA), so it was lifted to a muted paper tone.
 *   - sage-300 kept only where it lands OK: the wordmark sub-label (logo/brand
 *     text, contrast-exempt), the decorative rule, and the Instagram glyph
 *     (graphical 3:1 → 3.85 ✅).
 */

const EXPLORE = [
  { label: "Commercial", href: "/commercial" },
  { label: "Residential", href: "/residential" },
  { label: "Our Work", href: "/our-work" },
  { label: "Story", href: "/story" },
  { label: "Contact", href: "/contact" },
];

// Future pages — placeholder anchors until they are built in later parts.
const RESOURCES = [
  { label: "Gallery", href: "#" },
  { label: "Testimonials", href: "#" },
  { label: "FAQs", href: "#" },
  { label: "Press", href: "#" },
];

const linkClasses =
  "group inline-flex font-body text-sm text-white/85 transition-colors duration-base ease-craft hover:text-white rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-500";

/** Original camera glyph (rounded square + circle + lens dot). Not from any set. */
function CameraGlyph() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FooterColumn({
  heading,
  links,
}: {
  heading: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <Eyebrow tone="light">{heading}</Eyebrow>
      <ul className="mt-4 flex flex-col gap-2">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className={linkClasses}>
              <span className="border-b border-transparent transition-colors duration-base ease-craft group-hover:border-white">
                {l.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-pine-700 text-white">
      {/* Saw-cut divider cutting up into the section above. */}
      <ChevronDivider
        fill="pine-700"
        direction="up"
        className="absolute inset-x-0 bottom-full -mb-px z-raised"
      />

      <Container className="py-section">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand block */}
          <div>
            <span className="font-display text-lg uppercase tracking-display text-white">
              Heartwood &amp; Grain
            </span>
            <div className="my-3 h-px w-40 bg-sage-300/60" />
            <span className="font-body text-wordmark uppercase text-sage-300">
              Design Co.
            </span>
            <p className="mt-4 max-w-[36ch] font-body text-sm text-cream-100">
              Built by hand. Made to gather around.
            </p>
            <a
              href="#"
              aria-label="Instagram"
              className="mt-6 inline-flex h-11 w-11 items-center justify-center rounded-none text-sage-300 transition-colors duration-base ease-craft hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-500"
            >
              <CameraGlyph />
            </a>
          </div>

          <FooterColumn heading="Explore" links={EXPLORE} />
          <FooterColumn heading="Resources" links={RESOURCES} />
        </div>
      </Container>

      {/* Legal bar */}
      <div className="bg-pine-900">
        <Container className="flex flex-col gap-2 py-4 text-xs text-cream-100/80 sm:flex-row sm:items-center sm:justify-between">
          <span>© Heartwood &amp; Grain Co. 2026</span>
          <Link
            href="#"
            className="rounded-none transition-colors duration-base ease-craft hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-500"
          >
            Privacy Policy
          </Link>
          <span>Site by You</span>
        </Container>
      </div>
    </footer>
  );
}
