"use client"; // client: media queries, IntersectionObserver, lazy <video> attach

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "./cn";
import { HERO_VIDEO_ENABLED } from "@/lib/media";

/**
 * AmbientVideo — a decorative, muted, looping background video that fades in over
 * a still photo, with the photo as a permanent underlay so there is zero risk if
 * the video never loads.
 *
 * The videos are HOTLINKED from Pexels' CDN — never hosted by us — so build size
 * and server bandwidth are unaffected. "Fast loading" is therefore purely about
 * WHEN and WHETHER the browser fetches the video; the poster photo always wins the
 * initial paint. Layers (fill the nearest positioned ancestor): photo · video.
 * The video fades OVER the photo only on `canplaythrough`; if it errors or is
 * skipped, the photo simply remains. It is `aria-hidden`, has no controls, and is
 * never keyboard-focusable.
 *
 * Two modes:
 *   - default (section bands): attach the src after mount; skip on reduced-motion
 *     or data-saver.
 *   - `hero` (Part 15 — one autoloading video per page): the same, PLUS the src is
 *     attached only after the `window` load event (never competes with first
 *     paint), and the video is skipped on save-data, `2g`/`slow-2g`, viewports
 *     < 768px (mobile gets the photo), or when `HERO_VIDEO_ENABLED` is false.
 *
 * In both modes an IntersectionObserver pauses the video off-screen and
 * `visibilitychange` pauses it in background tabs (battery). `sources` is tried in
 * order: on a load error it advances to the next, and if all fail the photo stays.
 *
 * NOTE ON CONTRAST: when this sits behind hero text, the overlay scrim must clear
 * WCAG AA against the BRIGHTEST frame in the text zone — measure the chosen video,
 * not just the poster. See components/sections/Hero.tsx.
 */
export interface AmbientVideoProps {
  /** Video URLs, most-preferred first (primary, then backups). */
  sources: string[];
  /** Poster/underlay photo URL (also the <video> poster attribute). */
  poster: string;
  /** Poster alt. Empty when the surrounding content carries the meaning. */
  posterAlt?: string;
  /** next/image sizes hint for the poster. */
  posterSizes?: string;
  /** Preload the poster (use only for an above-the-fold LCP poster). */
  posterPreload?: boolean;
  /** Extra classes on the poster <Image> (e.g. a Ken-Burns zoom). */
  imageClassName?: string;
  /** Extra classes on the layer wrapper (e.g. a z-index for the hero). */
  className?: string;
  /**
   * Hero mode: the single per-page autoloading video. Adds window-load gating and
   * the connection/viewport kill rules above. Section bands leave this false.
   */
  hero?: boolean;
}

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

/** Whether to skip loading the video at all, given the mode. */
function shouldSkipVideo(hero: boolean): boolean {
  if (typeof window === "undefined") return true;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return true;

  const conn = (navigator as Navigator & { connection?: NetworkInfo }).connection;
  if (conn?.saveData === true) return true;

  if (hero) {
    if (!HERO_VIDEO_ENABLED) return true;
    const et = conn?.effectiveType;
    if (et === "2g" || et === "slow-2g") return true;
    // Mobile: photo only (saves data, avoids autoplay quirks). matchMedia, not UA.
    if (window.matchMedia?.("(max-width: 767px)").matches) return true;
  }
  return false;
}

export function AmbientVideo({
  sources,
  poster,
  posterAlt = "",
  posterSizes = "100vw",
  posterPreload = false,
  imageClassName,
  className,
  hero = false,
}: AmbientVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false); // may the video load at all?
  const [ready, setReady] = useState(false); // canplaythrough → fade in
  const [srcIndex, setSrcIndex] = useState(0);

  // Decide whether/when to attach the src. Hero waits for the window `load` event
  // so the poster (the LCP) never competes; section bands attach after mount. The
  // flips are deferred to a rAF / event callback, never a synchronous effect body.
  useEffect(() => {
    if (shouldSkipVideo(hero)) return;
    let raf = 0;
    const activate = () => {
      raf = requestAnimationFrame(() => setActive(true));
    };
    if (!hero || document.readyState === "complete") {
      activate();
      return () => cancelAnimationFrame(raf);
    }
    window.addEventListener("load", activate, { once: true });
    return () => {
      window.removeEventListener("load", activate);
      cancelAnimationFrame(raf);
    };
  }, [hero]);

  // Pause off-screen (IntersectionObserver) and in background tabs
  // (visibilitychange). Re-runs if the source changes.
  useEffect(() => {
    const el = videoRef.current;
    if (!active || !el) return;

    let onScreen = true;
    const sync = () => {
      if (onScreen && !document.hidden) el.play().catch(() => {});
      else el.pause();
    };

    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        ([entry]) => {
          onScreen = entry.isIntersecting;
          sync();
        },
        { threshold: 0.1 },
      );
      io.observe(el);
    }
    document.addEventListener("visibilitychange", sync);
    return () => {
      io?.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [active, srcIndex]);

  const src = sources[srcIndex];

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <Image
        src={poster}
        alt={posterAlt}
        fill
        sizes={posterSizes}
        preload={posterPreload}
        className={cn("object-cover", imageClassName)}
      />

      {active && src ? (
        <video
          key={src}
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onCanPlayThrough={() => setReady(true)}
          onError={() =>
            setSrcIndex((i) => {
              setReady(false);
              return i + 1 < sources.length ? i + 1 : i;
            })
          }
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-slow ease-craft",
            ready ? "opacity-100" : "opacity-0",
          )}
        />
      ) : null}
    </div>
  );
}
