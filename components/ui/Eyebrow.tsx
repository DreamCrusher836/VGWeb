import type { ReactNode } from "react";
import { cn } from "./cn";

/**
 * Eyebrow — the small uppercase Work Sans label above a heading (and used alone
 * in later parts). Tone picks a color that meets WCAG AA for SMALL text on its
 * surface (small text needs ≥ 4.5:1):
 *   - dark   → pine-500 on light/cream .. 5.26:1 ✅
 *   - light  → cream-100 on pine ........ ~8:1  ✅ (sage-300 would fail small text)
 *   - tan    → ink-900 on oak ........... 5.58:1 ✅
 *   - accent → oak-300 on dark (hero) ... 6.08:1 on pine-900 ✅
 */
export type EyebrowTone = "dark" | "light" | "tan" | "accent";

const TONE_CLASS: Record<EyebrowTone, string> = {
  dark: "text-pine-500",
  light: "text-cream-100",
  tan: "text-ink-900",
  accent: "text-oak-300",
};

export interface EyebrowProps {
  children: ReactNode;
  tone?: EyebrowTone;
  className?: string;
}

export function Eyebrow({ children, tone = "dark", className }: EyebrowProps) {
  return (
    <span
      className={cn(
        "text-eyebrow font-body font-semibold uppercase tracking-eyebrow",
        TONE_CLASS[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
