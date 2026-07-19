import { cn } from "./cn";

/**
 * SketchCredenza — original hand-authored line-art of a mid-century credenza /
 * sideboard in a front 3/4 view. Not traced from anything: an iso cabinet body
 * (front / top / right faces), two sliding doors with vertical slat texture, an
 * open shelf on the right, and four splayed tapered legs.
 *
 * Each path carries pathLength={1} + data-draw so it draws itself when an
 * ancestor gains `.js-inview` (Part 2 CSS / InView). Strokes inherit from the
 * <svg> (ink-900 @ 35%, 2px, round). Decorative → aria-hidden.
 */
export interface SketchCredenzaProps {
  className?: string;
}

// Hand-plotted paths (coordinates are geometry — exempt from the tokens rule).
const PATHS = [
  // Cabinet body — iso box (front / top / right faces).
  "M30,50 L250,50 L250,120 L30,120 Z", // front face
  "M30,50 L60,32 L280,32 L250,50 Z", // top face
  "M250,50 L280,32 L280,102 L250,120 Z", // right face
  // Front divisions: two sliding doors (left) + open shelf (right).
  "M100,50 L100,120", // door 1 / door 2 divider
  "M170,50 L170,120", // doors / open-shelf divider
  "M170,86 L250,86", // shelf inside the open compartment
  // Vertical slat texture on the two doors.
  "M48,54 L48,116",
  "M66,54 L66,116",
  "M84,54 L84,116",
  "M118,54 L118,116",
  "M136,54 L136,116",
  "M154,54 L154,116",
  // Four splayed tapered legs.
  "M46,120 L37,163", // front-left
  "M234,120 L243,163", // front-right
  "M74,116 L67,152", // back-left (peeking)
  "M272,104 L281,148", // back-right
];

export function SketchCredenza({ className }: SketchCredenzaProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 320 180"
      fill="none"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("stroke-ink-900/35", className)}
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
