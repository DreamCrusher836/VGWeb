import { cn } from "./cn";

/**
 * SketchArrow — original hand-drawn annotation arrows.
 *
 * Three from-scratch single-stroke arrows (curved body + a small open arrowhead),
 * stroke-width 3, round caps, no fill. Not traced from any existing artwork —
 * each is a hand-authored quadratic/cubic path plus two short barb strokes.
 *
 * Each path carries pathLength={1} + data-draw so Part 10 can animate the draw
 * on scroll (see the [data-draw] rules in globals.css). Decorative → aria-hidden.
 */
export type SketchArrowVariant = "curl" | "hook" | "swoop";

export type SketchArrowColor =
  | "oak-500"
  | "oak-300"
  | "pine-700"
  | "pine-900"
  | "ink-900"
  | "white"
  | "sage-300";

const STROKE_CLASS: Record<SketchArrowColor, string> = {
  "oak-500": "stroke-oak-500",
  "oak-300": "stroke-oak-300",
  "pine-700": "stroke-pine-700",
  "pine-900": "stroke-pine-900",
  "ink-900": "stroke-ink-900",
  white: "stroke-white",
  "sage-300": "stroke-sage-300",
};

// Original paths — body + arrowhead barbs merged into one stroke per variant.
const PATHS: Record<SketchArrowVariant, string> = {
  // Gentle curl sweeping down-right.
  curl: "M14,22 C8,52 26,74 54,70 M54,70 L42,66 M54,70 L50,80",
  // J-hook rising up-right.
  hook: "M22,78 C18,44 34,20 60,26 M60,26 L50,21 M60,26 L54,33",
  // Long shallow swoosh pointing right.
  swoop: "M10,60 C34,40 60,40 86,54 M86,54 L74,49 M86,54 L79,62",
};

export interface SketchArrowProps {
  variant: SketchArrowVariant;
  /** Token stroke color. Default oak-500 (craft accent). */
  color?: SketchArrowColor;
  /** Mirror horizontally. */
  flip?: boolean;
  /** Sizing / rotation classes (e.g. "h-16 w-16 rotate-12"). */
  className?: string;
}

export function SketchArrow({
  variant,
  color = "oak-500",
  flip = false,
  className,
}: SketchArrowProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 100 100"
      className={cn(flip && "-scale-x-100", className)}
    >
      <path
        d={PATHS[variant]}
        pathLength={1}
        data-draw=""
        fill="none"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={STROKE_CLASS[color]}
      />
    </svg>
  );
}
