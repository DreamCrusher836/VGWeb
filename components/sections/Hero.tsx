import { media, video } from "@/lib/media";
import { AmbientVideo } from "@/components/ui/AmbientVideo";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { SketchArrow } from "@/components/ui/SketchArrow";
import { ChevronDivider } from "@/components/ui/ChevronDivider";
import { HandUnderline } from "@/components/ui/HandUnderline";

/**
 * Hero — homepage opener. Server component (entrance is pure-CSS keyframes).
 *
 * Canvas bleeds to the viewport top under the fixed navbar (`-mt` cancels the
 * nav spacer) while a matching `pt` keeps the centered content clear of the nav.
 * Height is reserved via the --hero-h token → no CLS.
 *
 * Layers (back → front): CSS gradient fallback · AmbientVideo (photo poster +
 * ambient loop) · vertical pine-900 scrim · content. The video fades in over the
 * photo once it can play; if it errors, is skipped for reduced-motion/save-data,
 * or is still loading, the photo simply stays. The photo poster is the LCP.
 *
 * SCRIM STRENGTH is load-bearing, not decorative — it keeps the text legible over
 * whatever plays, so it must be re-measured whenever the hero photo OR video
 * changes. Stops are the lightest that hold AA against the BRIGHTEST patch behind
 * each line. Measured against both the photo (#5974285) and the video (#5972633),
 * the video's dark workshop text zone is the looser constraint:
 *   oak-300 eyebrow 13px ... photo 4.56 / video 4.96 ✅ (needs 4.5 — small text)
 *   white   H1 40-64px ..... photo 6.81 / video 8.57 ✅ (needs 3.0 — large text)
 *   white/80 body 18px ..... photo 5.33 / video 5.62 ✅ (needs 4.5 — small text)
 *
 * NOTE: /90→/80 is a heavy scrim — this photo is bright enough that the text can
 * only clear AA with the image ~80% occluded. A darker, calmer hero would let
 * these stops drop and let the media actually read.
 */
export function Hero() {
  return (
    <section className="relative isolate -mt-[var(--nav-h)] flex min-h-[var(--hero-h-mobile)] flex-col justify-center overflow-hidden bg-gradient-to-b from-pine-900 to-ink-900 pt-[var(--nav-h)] lg:min-h-[var(--hero-h)]">
      {/*
        Background media (hotlinked — see lib/media.ts). The photo poster is the
        preloaded LCP element; the ambient loop fades in over it. alt="" because
        the h1 carries the meaning. Sits at -z-10 so the scrim and content layer
        above it. hero-zoom keeps the slow Ken-Burns drift on the poster.
      */}
      <AmbientVideo
        hero
        sources={video.hero.sources}
        poster={media.hero.src}
        posterSizes="100vw"
        posterPreload
        imageClassName="hero-zoom"
        className="-z-10"
      />

      {/* Legibility scrim — full-cover gradient, not a boxed panel. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-pine-900/90 via-pine-900/80 to-pine-900/82"
      />

      <Container>
        <div className="max-w-3xl">
          <div className="hero-rise" style={{ animationDelay: "0ms" }}>
            <Eyebrow tone="accent">
              Custom Furniture &amp; Millwork — Columbus, OH
            </Eyebrow>
          </div>

          <h1
            className="hero-rise mt-4 text-display-xl font-display uppercase tracking-display text-white"
            style={{ animationDelay: "80ms" }}
          >
            Where solid wood meets serious{" "}
            {/* Keep "craft." together so the period never orphans to its own line. */}
            <span className="whitespace-nowrap">
              <HandUnderline>craft</HandUnderline>.
            </span>
          </h1>

          <p
            className="hero-rise mt-6 max-w-[52ch] font-body text-body-lg text-white/80"
            style={{ animationDelay: "160ms" }}
          >
            Heirloom-grade tables, built-ins, and commercial installations —
            designed with you, built by hand in our Ohio shop.
          </p>

          <div
            className="hero-rise mt-8 flex flex-wrap gap-4"
            style={{ animationDelay: "240ms" }}
          >
            <Button variant="accent" size="lg" href="/residential">
              For Your Home
            </Button>
            <Button
              variant="outline"
              size="lg"
              href="/commercial"
              className="text-white"
            >
              For Your Business
            </Button>
          </div>

          {/* Gestures down-right toward the scroll / first section. */}
          <SketchArrow
            variant="swoop"
            color="oak-500"
            className="mt-10 h-24 w-24 rotate-[30deg]"
          />
        </div>
      </Container>

      {/*
        Bottom saw-cut. fill=cream-50 rises into the hero and sits flush against
        the cream section below (gapless). NOTE: our ChevronDivider points along
        its `direction`; "up" is what makes the cream cut UP into the dark hero —
        the spec's literal "down" would point cream the other way (invisible on
        the cream section). Same intent, correct geometry.
      */}
      <ChevronDivider
        fill="cream-50"
        direction="up"
        className="absolute inset-x-0 bottom-0 -mb-px z-raised"
      />
    </section>
  );
}
