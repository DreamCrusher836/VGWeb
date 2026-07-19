"use client"; // client: IntersectionObserver + useState to toggle the reveal class

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "./cn";

/**
 * InView — reveals its content once when scrolled into view.
 *
 * Adds the `.js-inview` class to its wrapper the first time it crosses the
 * viewport (IntersectionObserver, threshold 0.25), then disconnects so the
 * entrance fires exactly once (no observer leak). `.js-inview` drives the
 * `.reveal-up` / `.reveal-pop` entrances and any `data-draw` SVG strokes inside.
 *
 * Progressive enhancement: the `.reveal-*` hidden state is gated behind the `.js`
 * class (set before paint in the layout), so without JS everything is visible.
 * If JS runs but IntersectionObserver is missing, we reveal on the next frame.
 * The wrapped content stays a server component — only this thin shell is client.
 */
export interface InViewProps {
  children: ReactNode;
  className?: string;
  /** Fraction visible before revealing (default 0.25). */
  threshold?: number;
}

export function InView({ children, className, threshold = 0.25 }: InViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      // No IO (very old/edge runtime): reveal on the next frame — deferred, so it
      // isn't a synchronous state update in the effect body.
      const raf = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect(); // fire once
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div ref={ref} className={cn(className, inView && "js-inview")}>
      {children}
    </div>
  );
}
