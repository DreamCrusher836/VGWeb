import { cn } from "./cn";

/**
 * SketchTable — original hand-authored line-art of a trestle dining table in a
 * loose 3/4 (near-isometric) view. Not traced from any existing drawing: an iso
 * slab top (front / top / right faces), two end trestles (post + foot), a central
 * stretcher, and a couple of plank seams.
 *
 * Each path carries pathLength={1} + data-draw so Part 10 (and the current
 * InView) can animate the stroke via the `.js-inview [data-draw]` rule. Strokes
 * inherit from the <svg> (default ink-900 @ 30%, 2px, round). Decorative →
 * aria-hidden. `stroke` overrides the color/opacity (e.g. ink-900/20 as a faint
 * background flourish).
 */
export interface SketchTableProps {
  className?: string;
  /** Tailwind stroke utility (default ink-900/30). */
  stroke?: string;
}

// Hand-plotted paths (coordinates are geometry — exempt from the tokens rule).
const PATHS = [
  "M46,64 L150,64 L150,76 L46,76 Z", // slab — front face
  "M46,64 L68,50 L172,50 L150,64 Z", // slab — top face
  "M150,64 L172,50 L172,62 L150,76 Z", // slab — right face
  "M63,76 L71,76 L71,126 L63,126 Z", // left post
  "M52,126 L82,126 L82,132 L52,132 Z", // left foot
  "M145,62 L153,62 L153,112 L145,112 Z", // right post
  "M134,112 L164,112 L164,118 L134,118 Z", // right foot
  "M71,100 L145,86 L145,90 L71,104 Z", // central stretcher (beam)
  "M60,57 L164,57", // plank seam 1 (on top face)
  "M67,53 L171,53", // plank seam 2
];

export function SketchTable({
  className,
  stroke = "stroke-ink-900/30",
}: SketchTableProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 200 160"
      fill="none"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(stroke, className)}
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
