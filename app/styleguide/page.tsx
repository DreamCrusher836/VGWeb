/**
 * STYLEGUIDE — permanent internal token & primitives reference (noindex).
 *
 * Moved here from the homepage in Part 4. Every visual value comes from a token
 * (Tailwind class backed by a CSS variable); the hex/px strings shown are LABELS
 * (content), not styling. Kept as our living design reference.
 */

import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SketchArrow, type SketchArrowVariant } from "@/components/ui/SketchArrow";
import { AnnotationNumber } from "@/components/ui/AnnotationNumber";
import { Eyebrow as UiEyebrow } from "@/components/ui/Eyebrow";

export const metadata: Metadata = {
  title: "Styleguide",
  description: "Internal design-token and primitives reference.",
  robots: { index: false, follow: false },
};

// ── Token catalogs (data used only to render labels) ────────────────────────

type Swatch = {
  name: string;
  className: string; // Tailwind bg utility (token-backed)
  hex: string; // label only
  usage: string;
  labelDark?: boolean; // true → use ink text on a light swatch
};

const brandColors: Swatch[] = [
  { name: "pine-900", className: "bg-pine-900", hex: "#33403A", usage: "Footer bottom bar · hero scrim" },
  { name: "pine-700", className: "bg-pine-700", hex: "#3D4A42", usage: "PRIMARY brand · nav · buttons" },
  { name: "pine-500", className: "bg-pine-500", hex: "#5C6B61", usage: "Hover · secondary text" },
  { name: "sage-300", className: "bg-sage-300", hex: "#9DAA9F", usage: "Borders · dividers", labelDark: true },
  { name: "oak-500", className: "bg-oak-500", hex: "#C29A6B", usage: "ACCENT · tan feature bg", labelDark: true },
  { name: "oak-300", className: "bg-oak-300", hex: "#D8BE9B", usage: "Accent hover · soft tint", labelDark: true },
];

const surfaceColors: Swatch[] = [
  { name: "cream-50", className: "bg-cream-50", hex: "#FAF7F1", usage: "Page background", labelDark: true },
  { name: "cream-100", className: "bg-cream-100", hex: "#F1EBE1", usage: "Alt surface · cards", labelDark: true },
  { name: "white", className: "bg-white", hex: "#FFFFFF", usage: "Cards on tan · text on dark", labelDark: true },
  { name: "ink-900", className: "bg-ink-900", hex: "#262B27", usage: "Primary body text" },
];

const statusColors: Swatch[] = [
  { name: "success", className: "bg-success", hex: "#4E7A5A", usage: "Form success" },
  { name: "warning", className: "bg-warning", hex: "#C08A3E", usage: "Warnings" },
  { name: "error", className: "bg-error", hex: "#A6473E", usage: "Form errors" },
];

const typeScale: { token: string; className: string; note: string; sample: string }[] = [
  { token: "display-xl", className: "text-display-xl", note: "clamp(2.5–4rem) / 1.05", sample: "Built to last" },
  { token: "display-lg", className: "text-display-lg", note: "clamp(2–2.75rem) / 1.1", sample: "Custom millwork" },
  { token: "display-md", className: "text-display-md", note: "clamp(1.5–2rem) / 1.15", sample: "Solid hardwood" },
];

const bodyScale: { token: string; className: string; note: string }[] = [
  { token: "body-lg", className: "text-body-lg", note: "1.125rem / 1.7" },
  { token: "body-md", className: "text-body-md", note: "1rem / 1.7 (default)" },
  { token: "body-sm", className: "text-body-sm", note: "0.875rem / 1.6" },
];

// Spacing samples (px value is a label; the bar width uses the token utility).
const spacingScale: { token: string; className: string; px: string }[] = [
  { token: "w-2", className: "w-2", px: "8px" },
  { token: "w-4", className: "w-4", px: "16px" },
  { token: "w-6", className: "w-6", px: "24px" },
  { token: "w-8", className: "w-8", px: "32px" },
  { token: "w-12", className: "w-12", px: "48px" },
  { token: "w-16", className: "w-16", px: "64px" },
  { token: "w-24", className: "w-24", px: "96px" },
];

// ── Small building blocks ───────────────────────────────────────────────────

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-eyebrow font-body font-semibold uppercase text-pine-500">
      {children}
    </p>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-3 text-display-md">{children}</h2>;
}

function SwatchCard({ s }: { s: Swatch }) {
  const label = s.labelDark ? "text-ink-900" : "text-white";
  return (
    <div className="overflow-hidden border shadow-lift">
      <div className={`flex h-24 items-end p-3 ${s.className}`}>
        <span className={`font-hand text-2xl leading-none ${label}`}>{s.hex}</span>
      </div>
      <div className="bg-cream-100 p-3">
        <p className="font-body text-body-sm font-semibold text-ink-900">{s.name}</p>
        <p className="font-body text-body-sm text-pine-500">{s.usage}</p>
      </div>
    </div>
  );
}

// ── Part 2: Primitives demo (full-bleed, below the token sheet) ─────────────

const arrowVariants: SketchArrowVariant[] = ["curl", "hook", "swoop"];

/** All button variants at both sizes; `outlineText` sets the outline's color. */
function ButtonSet({ outlineText }: { outlineText: string }) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button variant="primary" href="#">
        Request a quote
      </Button>
      <Button variant="accent">See the work</Button>
      <Button variant="outline" className={outlineText}>
        Our process
      </Button>
      <Button variant="primary" size="lg" href="#">
        Request a quote
      </Button>
      <Button variant="accent" size="lg">
        See the work
      </Button>
      <Button variant="outline" size="lg" className={outlineText}>
        Our process
      </Button>
    </div>
  );
}

function PrimitivesDemo() {
  return (
    <div>
      {/* A · cream — saw-cut DOWN into the pine section */}
      <Section bg="cream-50" chevronBottom>
        <SectionHeading
          eyebrow="Part 2 · Primitives"
          title="Shared building blocks"
          underlineWord="building"
          align="left"
          tone="dark"
        />
        <p className="mt-6 max-w-[60ch] font-body text-body-lg text-ink-900">
          Every primitive below pulls its color, type, spacing, and motion from
          the Part 1 tokens — nothing is hardcoded. The angled bands between these
          sections are the reusable saw-cut divider, stacking seamlessly in both
          directions.
        </p>
        <div className="mt-8">
          <ButtonSet outlineText="text-pine-700" />
        </div>
      </Section>

      {/* B · pine — bounded by A's downward cut above and C's upward cut below */}
      <Section bg="pine-700">
        <SectionHeading
          eyebrow="Saw-cut"
          title="Angled section dividers"
          align="center"
          tone="light"
        />
        <p className="mx-auto mt-6 max-w-[60ch] text-center font-body text-body-lg text-cream-100">
          A single SVG triangle, filled in the section&apos;s own color and
          positioned without affecting layout, so there is no shift at any width.
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonSet outlineText="text-white" />
        </div>

        {/* AnnotationNumber 1–5 (alternating tones) */}
        <div className="mt-12 flex flex-wrap items-end justify-center gap-8">
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n} className="flex flex-col items-center gap-1">
              <AnnotationNumber n={n} tone={n % 2 === 1 ? "accent" : "light"} />
              <span className="font-body text-body-sm text-cream-100">
                step {n}
              </span>
            </div>
          ))}
        </div>
      </Section>

      {/* C · oak/tan — UP cut into pine above, DOWN cut into cream below */}
      <Section bg="oak-500" chevronTop chevronBottom>
        <SectionHeading
          eyebrow="Craft tan"
          title="Feature surface & actions"
          align="left"
          tone="tan"
        />
        <p className="mt-6 max-w-[60ch] font-body text-body-lg text-ink-900">
          On the tan feature background, text and buttons switch to dark tones to
          hold WCAG AA contrast.
        </p>
        <div className="mt-8">
          <ButtonSet outlineText="text-ink-900" />
        </div>
      </Section>

      {/* D · cream — closing; sketch arrows + eyebrow tones */}
      <Section bg="cream-50">
        <SectionHeading
          eyebrow="Annotations"
          title="Hand-drawn arrow set"
          align="left"
          tone="dark"
        />

        {/* Arrows: 3 variants × 2 sizes + one flipped. `.js-inview` triggers the
            line-draw animation on load (static under prefers-reduced-motion). */}
        <div className="js-inview mt-8 flex flex-wrap items-center gap-x-10 gap-y-6">
          {arrowVariants.map((v) => (
            <div key={v} className="flex items-center gap-4">
              <SketchArrow variant={v} className="h-14 w-14" />
              <SketchArrow variant={v} className="h-24 w-24" />
              <span className="font-body text-body-sm text-pine-500">{v}</span>
            </div>
          ))}
          <div className="flex items-center gap-4">
            <SketchArrow variant="swoop" flip className="h-24 w-24" />
            <span className="font-body text-body-sm text-pine-500">swoop · flipped</span>
          </div>
        </div>

        {/* Eyebrow tones on their intended surfaces */}
        <div className="mt-12 flex flex-wrap items-center gap-3">
          <span className="bg-cream-100 px-3 py-2">
            <UiEyebrow tone="dark">Eyebrow · dark</UiEyebrow>
          </span>
          <span className="bg-pine-700 px-3 py-2">
            <UiEyebrow tone="light">Eyebrow · light</UiEyebrow>
          </span>
          <span className="bg-oak-500 px-3 py-2">
            <UiEyebrow tone="tan">Eyebrow · tan</UiEyebrow>
          </span>
          <span className="bg-pine-900 px-3 py-2">
            <UiEyebrow tone="accent">Eyebrow · accent</UiEyebrow>
          </span>
        </div>

        <p className="mt-12 font-body text-body-sm text-pine-500">
          Internal reference · lives at /styleguide (noindex). The public homepage
          is the real site.
        </p>
      </Section>
    </div>
  );
}

export default function StyleguidePage() {
  return (
    <>
      <div className="site-container py-section">
        {/* Masthead */}
        <header className="border-b-2 pb-8">
          <Eyebrow>Internal token reference · /styleguide</Eyebrow>
          <h1 className="mt-3 text-display-xl">Heartwood &amp; Grain Co.</h1>
          <p className="mt-4 max-w-[60ch] font-body text-body-lg text-ink-900">
            Design token preview. pine = brand green · oak = craft tan · cream =
            paper · ink = text. Every value below is driven by a token; kept as
            our living design reference.
          </p>
        </header>

        {/* COLORS */}
        <section className="pt-section">
          <Eyebrow>Color</Eyebrow>
          <SectionTitle>Palette</SectionTitle>

          <h3 className="mt-8 text-display-md">Brand &amp; accent</h3>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {brandColors.map((s) => (
              <SwatchCard key={s.name} s={s} />
            ))}
          </div>

          <h3 className="mt-10 text-display-md">Surfaces &amp; ink</h3>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {surfaceColors.map((s) => (
              <SwatchCard key={s.name} s={s} />
            ))}
          </div>

          <h3 className="mt-10 text-display-md">Status</h3>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {statusColors.map((s) => (
              <SwatchCard key={s.name} s={s} />
            ))}
          </div>
        </section>

        {/* TYPOGRAPHY */}
        <section className="pt-section">
          <Eyebrow>Typography</Eyebrow>
          <SectionTitle>Type scale</SectionTitle>

          {/* Display scale — Saira Stencil, uppercase. */}
          <div className="mt-8 space-y-6 border-t pt-8">
            {typeScale.map((t) => (
              <div key={t.token} className="flex flex-col gap-1">
                <span className="font-body text-body-sm text-pine-500">
                  {t.token} · {t.note}
                </span>
                <span className={`${t.className} font-display uppercase tracking-display text-pine-700`}>
                  {t.sample}
                </span>
              </div>
            ))}
          </div>

          {/* Body scale — Work Sans. */}
          <div className="mt-10 space-y-6 border-t pt-8">
            {bodyScale.map((t) => (
              <div key={t.token} className="flex flex-col gap-1">
                <span className="font-body text-body-sm text-pine-500">
                  {t.token} · {t.note}
                </span>
                <p className={`${t.className} max-w-[65ch] font-body text-ink-900`}>
                  We build heirloom furniture and architectural millwork from solid
                  hardwood — dovetailed drawers, hand-rubbed finishes, and joinery
                  meant to outlast its owners.
                </p>
              </div>
            ))}

            <div className="flex flex-col gap-1">
              <span className="font-body text-body-sm text-pine-500">
                eyebrow · 0.8125rem, tracking 0.14em, uppercase
              </span>
              <span className="text-eyebrow font-body font-semibold uppercase text-pine-500">
                Handcrafted in the Midwest
              </span>
            </div>
          </div>

          {/* Font families. */}
          <h3 className="mt-12 text-display-md">Font families</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div className="border bg-cream-100 p-6 shadow-lift">
              <p className="font-body text-body-sm text-pine-500">font-display · Saira Stencil One</p>
              <p className="mt-3 font-display text-display-md uppercase tracking-display text-pine-700">
                Grain &amp; Joinery
              </p>
            </div>
            <div className="border bg-cream-100 p-6 shadow-lift">
              <p className="font-body text-body-sm text-pine-500">font-body · Work Sans</p>
              <p className="mt-3 font-body text-body-lg text-ink-900">
                Sawn, planed, joined, and finished by hand.
              </p>
            </div>
            <div className="border bg-cream-100 p-6 shadow-lift">
              <p className="font-body text-body-sm text-pine-500">font-hand · Caveat</p>
              <p className="mt-3 font-hand text-3xl text-oak-500">
                step 01 — mill the stock
              </p>
            </div>
          </div>
        </section>

        {/* SPACING */}
        <section className="pt-section">
          <Eyebrow>Spacing</Eyebrow>
          <SectionTitle>8px grid</SectionTitle>
          <p className="mt-4 max-w-[60ch] font-body text-body-md text-pine-500">
            Layout rhythm follows an 8px grid. Section padding uses the
            <code className="mx-1 font-hand text-xl text-oak-500">--section-y</code>
            token: clamp(4rem, 8vw, 7.5rem).
          </p>
          <div className="mt-8 space-y-3 border-t pt-8">
            {spacingScale.map((s) => (
              <div key={s.token} className="flex items-center gap-4">
                <span className="w-16 shrink-0 font-body text-body-sm text-pine-500">
                  {s.px}
                </span>
                <span className={`${s.className} h-4 bg-pine-700`} />
                <span className="font-body text-body-sm text-ink-900">{s.token}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ELEVATION */}
        <section className="pt-section">
          <Eyebrow>Elevation</Eyebrow>
          <SectionTitle>Shadows</SectionTitle>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="bg-white p-8 shadow-lift">
              <p className="font-body text-body-sm font-semibold text-ink-900">shadow-lift</p>
              <p className="mt-1 font-body text-body-sm text-pine-500">
                0 4px 20px rgb(38 43 39 / 0.10) — cards, raised surfaces
              </p>
            </div>
            <div className="bg-white p-8 shadow-deep">
              <p className="font-body text-body-sm font-semibold text-ink-900">shadow-deep</p>
              <p className="mt-1 font-body text-body-sm text-pine-500">
                0 12px 40px rgb(38 43 39 / 0.18) — overlays, modals
              </p>
            </div>
          </div>
        </section>

        {/* Footer note */}
        <footer className="mt-section border-t-2 pt-8">
          <p className="font-body text-body-sm text-pine-500">
            Internal styleguide (noindex). Part 2 primitives are demonstrated
            full-bleed below.
          </p>
        </footer>
      </div>

      <PrimitivesDemo />
    </>
  );
}
