import type { ReactNode } from "react";
import { cn } from "./cn";

/**
 * HandUnderline — wraps a word/phrase and draws an original hand-drawn underline
 * beneath it (a single 3-point quadratic wave, Q + smooth T).
 *
 * Shared by SectionHeading's `underlineWord` and the Hero H1. Decorative →
 * the SVG is aria-hidden; the wrapped text stays in normal reading flow. `stroke`
 * is a Tailwind stroke utility (default oak-500; e.g. pine-700 on a tan surface
 * where oak would be invisible).
 */
export interface HandUnderlineProps {
  children: ReactNode;
  className?: string;
  /** Tailwind stroke color utility for the underline. */
  stroke?: string;
}

export function HandUnderline({
  children,
  className,
  stroke = "stroke-oak-500",
}: HandUnderlineProps) {
  return (
    <span className={cn("relative inline-block whitespace-nowrap", className)}>
      {children}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 100 12"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -bottom-1 h-[0.3em] w-full overflow-visible"
      >
        <path
          d="M2,8 Q26,2 50,7 T98,5"
          fill="none"
          className={stroke}
          strokeWidth={5}
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
