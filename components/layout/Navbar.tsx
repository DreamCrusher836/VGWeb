"use client"; // client: scroll listener + drawer open/focus-trap/scroll-lock state

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";

/**
 * Navbar — the sticky site header + full-screen mobile drawer.
 *
 * Client component (scroll listener + drawer state). Behavior:
 *   - Fixed pine-700 bar, z-sticky-nav; shrinks 80→72px and gains shadow-lift
 *     after scrolling > 24px (passive, rAF-throttled). A constant-height spacer
 *     keeps page content in place, so shrinking causes no layout shift.
 *   - < lg: hamburger → X toggles a bg-pine-900 overlay drawer with staggered
 *     links + CTA. Closes on Esc / backdrop / route change; focus is trapped,
 *     body scroll locked, first link focused on open; when open the header is
 *     raised above the drawer so the X stays clickable.
 *
 * All values come from Part 1/3 tokens (nav-h vars, pine/oak/sage, duration/ease).
 */

const NAV_LINKS = [
  { href: "/commercial", label: "Commercial" },
  { href: "/residential", label: "Residential" },
  { href: "/our-work", label: "Our Work" },
  { href: "/story", label: "Story" },
] as const;

const SCROLL_THRESHOLD = 24;

/** Two-line text wordmark; links home. */
function Wordmark() {
  return (
    <Link
      href="/"
      aria-label="Heartwood & Grain Co. — home"
      className="flex flex-col leading-none rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-oak-500"
    >
      <span className="font-display text-lg uppercase tracking-display text-white">
        Heartwood &amp; Grain
      </span>
      <span className="mt-1 font-body text-wordmark uppercase text-sage-300">
        Design Co.
      </span>
    </Link>
  );
}

/** Desktop nav link with an oak underline that scales in from the left. */
function NavLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative py-1 font-body text-sm font-medium uppercase tracking-wide",
        "text-white/85 transition-opacity duration-base ease-craft hover:text-white",
        "rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-oak-500",
      )}
    >
      {label}
      <span
        aria-hidden="true"
        className={cn(
          "absolute -bottom-0.5 left-0 h-0.5 w-full origin-left bg-oak-500",
          "transition-transform duration-base ease-craft",
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
        )}
      />
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const drawerRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  // Shrink-on-scroll — passive + rAF-throttled.
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > SCROLL_THRESHOLD);
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Close the drawer on route change (deferred to the next frame so it isn't a
  // synchronous state update in the effect body).
  useEffect(() => {
    const raf = requestAnimationFrame(() => setOpen(false));
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Esc to close + focus trap + focus the first link on open.
  useEffect(() => {
    if (!open) return;
    const drawer = drawerRef.current;
    if (!drawer) return;

    const getFocusable = () =>
      Array.from(
        drawer.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ),
      );

    getFocusable()[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const focusable = getFocusable();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Restore focus to the hamburger after the drawer closes (not on first mount).
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
    } else if (wasOpen.current) {
      wasOpen.current = false;
      hamburgerRef.current?.focus();
    }
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 bg-pine-700",
          open ? "z-modal" : "z-sticky-nav",
        )}
      >
        <div
          className={cn(
            "mx-auto flex w-full max-w-container items-center justify-between px-6 lg:px-10",
            "transition-[height,box-shadow] duration-base ease-craft",
            scrolled ? "h-[var(--nav-h-scrolled)] shadow-lift" : "h-[var(--nav-h)]",
          )}
        >
          <Wordmark />

          {/* Desktop nav */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.href}
                href={l.href}
                label={l.label}
                active={isActive(l.href)}
              />
            ))}
            <Button
              variant="accent"
              size="md"
              href="/contact"
              className="nav-cta-pulse"
            >
              Start a Project
            </Button>
          </nav>

          {/* Mobile hamburger → X */}
          <button
            ref={hamburgerRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="relative flex h-11 w-11 items-center justify-center rounded-none lg:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-500"
          >
            <span
              aria-hidden="true"
              className={cn(
                "absolute h-0.5 w-6 rounded-full bg-white transition-transform duration-base ease-craft",
                open ? "rotate-45" : "-translate-y-1",
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                "absolute h-0.5 w-6 rounded-full bg-white transition-transform duration-base ease-craft",
                open ? "-rotate-45" : "translate-y-1",
              )}
            />
          </button>
        </div>
      </header>

      {/* Constant-height spacer so fixed nav doesn't cover content (no CLS). */}
      <div aria-hidden="true" className="h-[var(--nav-h)]" />

      {/* Mobile drawer */}
      {open && (
        <div
          ref={drawerRef}
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
          className="fixed inset-0 z-overlay flex flex-col bg-pine-900 px-6 pb-10 pt-[var(--nav-h)] lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="flex flex-1 flex-col justify-center gap-4"
          >
            {NAV_LINKS.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
                style={{ animationDelay: `${i * 60}ms` }}
                className={cn(
                  "drawer-item font-display text-3xl uppercase tracking-display",
                  isActive(l.href) ? "text-oak-500" : "text-white/85 hover:text-white",
                  "rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-oak-500",
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <Button
            variant="accent"
            size="lg"
            href="/contact"
            onClick={() => setOpen(false)}
            style={{ animationDelay: `${NAV_LINKS.length * 60}ms` }}
            className="drawer-item w-full"
          >
            Start a Project
          </Button>
        </div>
      )}
    </>
  );
}
