import { cn } from "./cn";
import { FILL_CLASS, type SurfaceToken } from "./surfaces";

/**
 * ChevronDivider — the signature angled "saw-cut" section divider.
 *
 * A full-width SVG triangle whose long edge is flush against the section it
 * belongs to, tapering to an off-center point in the adjacent section: the
 * boundary runs from one edge → down to a point → back up to the other edge
 * (a wide, shallow ~7° chevron at container width).
 *
 * Rendered by <Section> as an ABSOLUTELY positioned element (see Section.tsx),
 * so it never affects layout — no CLS at any viewport width. Its single `fill`
 * is the section's own color; the transparent remainder reveals the neighbouring
 * section beneath it (the divider is raised via z-raised and overlaps 1px).
 *
 * Arbitrary values here are the ONLY allowed ones in Part 2 — pure SVG geometry
 * math (viewBox units), not design values.
 */
export type ChevronDirection = "down" | "up";

export interface ChevronDividerProps {
  /** Token color of the section this divider belongs to. */
  fill: SurfaceToken;
  /** "down" = point juts downward (default); "up" = inverted, points upward. */
  direction?: ChevronDirection;
  /** 0–0.5 horizontal position of the point. 0.5 = centered; default 0.42 (asymmetric). */
  offset?: number;
  /** Positioning / sizing classes supplied by the caller (usually <Section>). */
  className?: string;
}

export function ChevronDivider({
  fill,
  direction = "down",
  offset = 0.42,
  className,
}: ChevronDividerProps) {
  // Point X in the 0–100 viewBox; clamped to the left half so it stays asymmetric.
  const pointX = Math.min(Math.max(offset, 0), 0.5) * 100;

  // "down": flush full-width edge at TOP (y=0), point at BOTTOM (y=100).
  // "up":   flush full-width edge at BOTTOM (y=100), point at TOP (y=0).
  const d =
    direction === "down"
      ? `M0,0 H100 L${pointX},100 Z`
      : `M0,100 H100 L${pointX},0 Z`;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      shapeRendering="geometricPrecision"
      className={cn("pointer-events-none block h-chevron w-full", className)}
    >
      <path d={d} className={FILL_CLASS[fill]} />
    </svg>
  );
}
