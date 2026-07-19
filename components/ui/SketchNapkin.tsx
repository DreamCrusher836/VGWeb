import { cn } from "./cn";

/**
 * SketchNapkin — original, deliberately ROUGH napkin sketch of a shop counter
 * (as if drawn from memory over coffee). Wobbly quadratic lines, no rulers.
 * Not traced from anything. Sits on a white card; stroke ink-900 @ 40%.
 *
 * Each path: pathLength={1} + data-draw so it draws itself under `.js-inview`.
 * Decorative → aria-hidden.
 */
export interface SketchNapkinProps {
  className?: string;
}

// Hand-plotted wobbly paths (geometry — exempt from the tokens rule).
const PATHS = [
  "M20,58 Q80,52 132,57 T232,58", // counter top — front edge (wavy)
  "M22,68 Q92,63 140,66 T228,69", // top slab thickness
  "M24,67 Q21,112 27,158", // left side
  "M226,68 Q231,113 223,157", // right side
  "M27,158 Q100,163 160,159 T222,157", // bottom
  "M40,140 Q120,144 208,139", // brass footrail (roughed in)
  "M120,70 Q117,112 123,154", // front panel division
  "M55,88 Q86,85 116,89", // a rough drawer line
  "M150,92 Q180,89 210,93", // second rough drawer line
];

export function SketchNapkin({ className }: SketchNapkinProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 250 180"
      fill="none"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("stroke-ink-900/40", className)}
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
