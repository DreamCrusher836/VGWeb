import { cn } from "./cn";

/**
 * SketchCounterPlan — original measured front-elevation drawing of the counter:
 * clean straight lines, a top cap, two front panels, a footrail, a base, and TWO
 * dimension lines (width below, height at the right) with end ticks. Not traced
 * from anything. Sits on a white card; stroke ink-900 @ 50%, 2px.
 *
 * Each path: pathLength={1} + data-draw so it draws itself under `.js-inview`.
 * Decorative → aria-hidden.
 */
export interface SketchCounterPlanProps {
  className?: string;
}

// Hand-plotted paths (geometry — exempt from the tokens rule).
const PATHS = [
  "M36,44 L224,44 L224,52 L36,52 Z", // top slab cap
  "M40,52 L220,52 L220,140 L40,140 Z", // counter body
  "M100,52 L100,140", // front panel division 1
  "M160,52 L160,140", // front panel division 2
  "M50,124 L210,124", // brass footrail
  "M40,140 L40,156", // left leg
  "M220,140 L220,156", // right leg
  "M36,156 L224,156", // base
  "M40,178 L220,178", // width dimension line
  "M40,172 L40,184", // width — left tick
  "M220,172 L220,184", // width — right tick
  "M242,52 L242,140", // height dimension line
  "M236,52 L248,52", // height — top tick
  "M236,140 L248,140", // height — bottom tick
];

export function SketchCounterPlan({ className }: SketchCounterPlanProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 260 200"
      fill="none"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("stroke-ink-900/50", className)}
    >
      {PATHS.map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          data-draw=""
          style={{ animationDelay: `${i * 60}ms` }}
        />
      ))}
    </svg>
  );
}
