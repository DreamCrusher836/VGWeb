import { cn } from "./cn";

/**
 * AnnotationNumber — a large handwritten step number (Caveat / font-hand) used
 * by the 5-step case study in Part 8. Size comes from the `annotation` type
 * token (--text-annotation: clamp(3rem, 6vw, 5rem)).
 *
 * Tone (large text needs ≥ 3:1):
 *   - accent → oak-500 (on pine ~3.4:1 large ✅ — the intended dark-surface use)
 *   - light  → white   (on pine 9.31:1 ✅)
 * Both are decorative-but-meaningful step markers, so they stay readable (not
 * aria-hidden); pair with a visible step label in context.
 */
export type AnnotationTone = "accent" | "light";

const TONE_CLASS: Record<AnnotationTone, string> = {
  accent: "text-oak-500",
  light: "text-white",
};

export interface AnnotationNumberProps {
  n: number;
  tone?: AnnotationTone;
  className?: string;
}

export function AnnotationNumber({
  n,
  tone = "accent",
  className,
}: AnnotationNumberProps) {
  return (
    <span
      className={cn(
        "font-hand text-annotation leading-none",
        TONE_CLASS[tone],
        className,
      )}
    >
      {n}
    </span>
  );
}
