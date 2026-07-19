"use client"; // client: IntersectionObserver + rAF count-up

import { useEffect, useRef, useState } from "react";
import { cn } from "./cn";

/**
 * StatStrip — a row of trust-signal numbers that count up once when scrolled into
 * view (Part 13, Commercial). Designed to sit inside a dark <Section> (pine-700):
 * each number is font-display oak-300 (5.21:1 on pine-700 — AA-large), each label
 * body-sm white/80 (6.67:1 — AA). Thin sage-300/30 rules divide the cells on lg.
 *
 * The count-up runs on requestAnimationFrame with an ease-out curve (~1.2s). It is
 * gated behind a single IntersectionObserver so it fires exactly once. Under
 * `prefers-reduced-motion: reduce` the numbers jump straight to their final value.
 * State only ever changes inside an observer callback or a rAF tick (never
 * synchronously in an effect body), matching InView/AmbientVideo.
 */
export interface Stat {
  /** The number that counts up. */
  value: number;
  /** Rendered before the number (e.g. "$"). */
  prefix?: string;
  /** Rendered after the number (e.g. "+", "-week"). */
  suffix?: string;
  /** Caption under the number. */
  label: string;
}

const DURATION_MS = 1200;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export function StatStrip({ stats }: { stats: Stat[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [progress, setProgress] = useState(0); // 0 → 1 across all numbers

  // Fire once when the strip scrolls into view.
  useEffect(() => {
    const el = ref.current;
    if (!el || started) return;
    if (typeof IntersectionObserver === "undefined") {
      const raf = requestAnimationFrame(() => setStarted(true));
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [started]);

  // Drive the count-up (or jump to the end under reduced motion).
  useEffect(() => {
    if (!started) return;
    const reduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      const raf = requestAnimationFrame(() => setProgress(1));
      return () => cancelAnimationFrame(raf);
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION_MS);
      setProgress(easeOut(p));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started]);

  return (
    <div
      ref={ref}
      className="grid grid-cols-2 gap-y-10 lg:grid-cols-4"
    >
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={cn(
            "px-4 text-center",
            // Vertical rules between cells on lg (not before the first).
            i > 0 && "lg:border-l lg:border-sage-300/30",
          )}
        >
          <p className="font-display text-display-md uppercase tracking-display text-oak-300">
            {stat.prefix}
            {Math.round(progress * stat.value)}
            {stat.suffix}
          </p>
          <p className="mt-2 font-body text-body-sm text-white/80">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
