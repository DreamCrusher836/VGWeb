"use client"; // client: filter state, URL sync, animated filtering, modal lightbox

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "./cn";
import { Button } from "./Button";
import { Eyebrow } from "./Eyebrow";
import { lightboxSrc } from "@/lib/media";
import { work, type WorkCategory, type WorkItem } from "@/lib/projects";

/**
 * WorkGrid — the filterable portfolio grid + lightbox (Part 14, Our Work).
 *
 * Filter bar is a radiogroup (roving tabindex, arrow-key selection) with a live
 * count per category; the active filter syncs to `?filter=…` via history so it's
 * shareable, and is read back (plus any `#slug`) on load. Each card carries
 * `id={slug}` so existing `/our-work#slug` links land — if the target would be
 * hidden by a shared filter link, the filter auto-clears to "All".
 *
 * Filtering is a two-phase CSS animation (exit fade+scale, then a keyed remount
 * with a staggered enter); the global reduce-motion reset collapses both to an
 * instant swap. Clicking a card opens a focus-trapped, Esc/backdrop-dismissable
 * modal (arrow keys move prev/next within the current filter); focus returns to
 * the originating card on close.
 */

const CATEGORIES: WorkCategory[] = ["Residential", "Commercial", "Hospitality"];
type Filter = "All" | WorkCategory;
const FILTERS: Filter[] = ["All", ...CATEGORIES];

const EXIT_MS = 220;

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

function filterFromParam(param: string | null): Filter {
  const match = CATEGORIES.find(
    (c) => c.toLowerCase() === param?.toLowerCase(),
  );
  return match ?? "All";
}

export function WorkGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const [exiting, setExiting] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const cardRefs = useRef<Map<string, HTMLButtonElement | null>>(new Map());
  const openerSlug = useRef<string | null>(null); // card that opened the lightbox
  const exitTimer = useRef<number | undefined>(undefined);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = {
      All: work.length,
      Residential: 0,
      Commercial: 0,
      Hospitality: 0,
    };
    for (const w of work) c[w.category] += 1;
    return c;
  }, []);

  const items = useMemo(
    () => (filter === "All" ? work : work.filter((w) => w.category === filter)),
    [filter],
  );

  // Read ?filter and #slug on load (deferred so it isn't a synchronous setState).
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      let next = filterFromParam(params.get("filter"));
      const hash = window.location.hash.slice(1);
      if (hash) {
        const target = work.find((w) => w.slug === hash);
        // Don't let a shared filter hide a directly-linked card.
        if (target && next !== "All" && target.category !== next) next = "All";
      }
      if (next !== "All") setFilter(next);
      if (hash) {
        requestAnimationFrame(() =>
          document.getElementById(hash)?.scrollIntoView({ block: "start" }),
        );
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => () => window.clearTimeout(exitTimer.current), []);

  const syncUrl = useCallback((next: Filter) => {
    const url = new URL(window.location.href);
    if (next === "All") url.searchParams.delete("filter");
    else url.searchParams.set("filter", next.toLowerCase());
    window.history.replaceState(null, "", url);
  }, []);

  const applyFilter = useCallback(
    (next: Filter) => {
      if (next === filter) return;
      syncUrl(next);
      if (prefersReducedMotion()) {
        setFilter(next);
        return;
      }
      setExiting(true);
      window.clearTimeout(exitTimer.current);
      exitTimer.current = window.setTimeout(() => {
        setFilter(next);
        setExiting(false);
      }, EXIT_MS);
    },
    [filter, syncUrl],
  );

  const onPillKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next = index;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % FILTERS.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (index - 1 + FILTERS.length) % FILTERS.length;
    else return;
    e.preventDefault();
    applyFilter(FILTERS[next]);
    pillRefs.current[next]?.focus();
  };

  const openLightbox = (index: number) => {
    openerSlug.current = items[index]?.slug ?? null;
    setLightbox(index);
  };
  const closeLightbox = useCallback(() => {
    const slug = openerSlug.current; // the card that opened it, not the current one
    setLightbox(null);
    if (slug) {
      // Return focus to the originating card (even after prev/next navigation).
      requestAnimationFrame(() => cardRefs.current.get(slug)?.focus());
    }
  }, []);

  const step = useCallback(
    (dir: 1 | -1) =>
      setLightbox((i) =>
        i === null ? i : (i + dir + items.length) % items.length,
      ),
    [items.length],
  );

  return (
    <div>
      {/* Filter bar — radiogroup with counts. */}
      <div
        role="radiogroup"
        aria-label="Filter projects by category"
        className="flex flex-wrap justify-center gap-3"
      >
        {FILTERS.map((option, i) => {
          const active = option === filter;
          return (
            <button
              key={option}
              ref={(el) => {
                pillRefs.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={active}
              tabIndex={active ? 0 : -1}
              onClick={() => applyFilter(option)}
              onKeyDown={(e) => onPillKeyDown(e, i)}
              className={cn(
                "rounded-full border-2 px-5 py-2 font-body text-body-sm font-medium uppercase tracking-wide",
                "transition-colors duration-base ease-craft",
                "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-500",
                active
                  ? "border-pine-700 bg-pine-700 text-white"
                  : "border-sage-300 text-ink-900 hover:border-oak-500",
              )}
            >
              {option}{" "}
              <span className={cn("font-semibold", active ? "text-oak-300" : "text-ink-900/50")}>
                {counts[option]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <ul
        key={filter}
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((item, i) => (
          <li
            key={item.slug}
            style={{ animationDelay: `${i * 40}ms` }}
            className={exiting ? "work-card-exit" : "work-card-enter"}
          >
            <WorkCard
              item={item}
              onOpen={() => openLightbox(i)}
              cardRef={(el) => cardRefs.current.set(item.slug, el)}
            />
          </li>
        ))}
      </ul>

      {lightbox !== null && items[lightbox] && (
        <Lightbox
          item={items[lightbox]}
          hasSiblings={items.length > 1}
          onClose={closeLightbox}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
        />
      )}
    </div>
  );
}

// ── Card ──────────────────────────────────────────────────────────────────────

function WorkCard({
  item,
  onOpen,
  cardRef,
}: {
  item: WorkItem;
  onOpen: () => void;
  cardRef: (el: HTMLButtonElement | null) => void;
}) {
  return (
    <button
      ref={cardRef}
      id={item.slug}
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className={cn(
        "group block w-full scroll-mt-28 rounded-none border-2 border-transparent bg-white text-left",
        "transition-[border-color,box-shadow] duration-base ease-craft",
        "hover:border-oak-500 hover:shadow-lift",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-oak-500",
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-none">
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-base ease-craft group-hover:scale-[1.04]"
        />
      </div>
      <div className="p-5">
        <Eyebrow>{item.category}</Eyebrow>
        <span className="mt-2 block font-display text-lg uppercase tracking-display text-pine-700">
          {item.title}
        </span>
        <span className="mt-2 block font-body text-body-sm text-ink-900/70">
          {item.detail}
        </span>
      </div>
    </button>
  );
}

// ── Lightbox ──────────────────────────────────────────────────────────────────

function Lightbox({
  item,
  hasSiblings,
  onClose,
  onPrev,
  onNext,
}: {
  item: WorkItem;
  hasSiblings: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const titleId = "lightbox-title";

  // Fade + scale in after mount (deferred so it isn't a synchronous setState).
  useEffect(() => {
    const raf = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  // Lock body scroll while open.
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  // Focus the panel on open; trap Tab; Esc closes; arrows navigate.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    panel.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        onPrev();
      } else if (e.key === "Tab") {
        const focusables = panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === first || active === panel)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose, onNext, onPrev]);

  return (
    <div
      className="fixed inset-0 z-modal flex items-center justify-center bg-ink-900/80 p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cn(
          "relative max-h-[90vh] w-full max-w-4xl overflow-auto rounded-none bg-cream-50 shadow-deep outline-none",
          "transition duration-base ease-craft",
          shown ? "scale-100 opacity-100" : "scale-[0.96] opacity-0",
        )}
      >
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-raised flex h-11 w-11 items-center justify-center rounded-none bg-cream-50/90 font-body text-2xl leading-none text-ink-900 hover:text-oak-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-500"
        >
          &times;
        </button>

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-pine-900">
          <Image
            src={lightboxSrc(item.photoId)}
            alt={item.alt}
            fill
            sizes="(min-width: 1024px) 56rem, 100vw"
            className="object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <Eyebrow>{item.category}</Eyebrow>
          <h3
            id={titleId}
            className="mt-2 font-display text-display-md uppercase tracking-display text-pine-700"
          >
            {item.title}
          </h3>
          <p className="mt-4 max-w-[60ch] font-body text-body-md text-ink-900/80">
            {item.blurb}
          </p>
          <div className="mt-6">
            <Button variant="primary" size="lg" href="/contact">
              Start Something Like This
            </Button>
          </div>
        </div>

        {hasSiblings && (
          <>
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous project"
              className="absolute left-3 top-[28%] flex h-11 w-11 items-center justify-center rounded-none bg-cream-50/90 font-body text-2xl leading-none text-ink-900 hover:text-oak-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-500"
            >
              &larr;
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next project"
              className="absolute right-3 top-[28%] flex h-11 w-11 items-center justify-center rounded-none bg-cream-50/90 font-body text-2xl leading-none text-ink-900 hover:text-oak-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-500"
            >
              &rarr;
            </button>
          </>
        )}
      </div>
    </div>
  );
}
