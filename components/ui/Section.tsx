import type { ReactNode } from "react";
import { cn } from "./cn";
import { Container } from "./Container";
import { ChevronDivider } from "./ChevronDivider";
import { BG_CLASS, type SurfaceToken } from "./surfaces";

/**
 * Section — a full-bleed colored band with token vertical padding (--section-y)
 * and content constrained by <Container>. Optional saw-cut dividers are rendered
 * automatically in the section's own color, so page assembly stays one-liner clean.
 *
 * Dividers are absolutely positioned (no layout shift) and raised above the
 * neighbouring section's padding zone:
 *   - chevronTop:    points UP into the previous section (sits above this one)
 *   - chevronBottom: points DOWN into the next section (sits below this one)
 * A 1px negative margin overlaps the flush edge to kill any sub-pixel seam.
 */
export interface SectionProps {
  children: ReactNode;
  /** Background surface token. Default cream-50 (page paper). */
  bg?: SurfaceToken;
  /** Render an upward saw-cut at the top edge (into the previous section). */
  chevronTop?: boolean;
  /** Render a downward saw-cut at the bottom edge (into the next section). */
  chevronBottom?: boolean;
  /** Point offset passed through to the dividers (0–0.5). */
  chevronOffset?: number;
  className?: string;
  containerClassName?: string;
  id?: string;
}

export function Section({
  children,
  bg = "cream-50",
  chevronTop = false,
  chevronBottom = false,
  chevronOffset,
  className,
  containerClassName,
  id,
}: SectionProps) {
  return (
    <section id={id} className={cn("relative", BG_CLASS[bg], className)}>
      {chevronTop && (
        <ChevronDivider
          fill={bg}
          direction="up"
          offset={chevronOffset}
          className="absolute inset-x-0 bottom-full -mb-px z-raised"
        />
      )}

      <Container className={cn("py-section", containerClassName)}>
        {children}
      </Container>

      {chevronBottom && (
        <ChevronDivider
          fill={bg}
          direction="down"
          offset={chevronOffset}
          className="absolute inset-x-0 top-full -mt-px z-raised"
        />
      )}
    </section>
  );
}
