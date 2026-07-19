"use client"; // client: useState tracks the hovered/focused row to swap the image

import { useState } from "react";
import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { InView } from "@/components/ui/InView";
import { cn } from "@/components/ui/cn";
import { projects } from "@/lib/projects";

/**
 * FeaturedProjects — editorial project index (Part 7). Client component: the
 * desktop list tracks an `active` row that hover OR keyboard-focus swaps into a
 * sticky image panel (crossfade). Below lg it drops the interaction entirely and
 * renders honest stacked cards instead.
 *
 * Heading is rendered once (single h2) inside the left column. Rows are real
 * links to /our-work#slug, ≥44px tall, full-row hit area, visible focus ring;
 * names never wrap into the arrow (fixed pl-8 arrow slot → no CLS).
 */
export function FeaturedProjects() {
  const [active, setActive] = useState(0);
  const current = projects[active];

  return (
    <Section bg="cream-100">
      <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">
        {/* Left column — heading + list (lg) / heading + cards (mobile) */}
        <div className="lg:col-span-6">
          <InView>
            <div className="reveal-up">
              <SectionHeading
                eyebrow="Selected Work"
                title="Recent commissions."
                tone="dark"
                align="left"
              />
            </div>

            {/* Desktop interactive index */}
            <ul className="mt-10 hidden lg:block">
              {projects.map((p, i) => {
                const isActive = i === active;
                return (
                  <li
                    key={p.slug}
                    className="reveal-up"
                    style={{ transitionDelay: `${i * 60}ms` }}
                  >
                    <a
                      href={`/our-work#${p.slug}`}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      aria-current={isActive ? true : undefined}
                      className={cn(
                        "group relative block border-b-2 py-5 pl-8 transition-colors duration-base ease-craft",
                        "rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-500",
                        isActive
                          ? "border-oak-500"
                          : "border-sage-300/40 hover:border-oak-500",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute left-0 top-[1.375rem] font-body text-xl leading-none text-oak-500 transition-opacity duration-base ease-craft",
                          isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100",
                        )}
                      >
                        &rarr;
                      </span>
                      <span
                        className={cn(
                          "block font-display text-xl uppercase leading-none tracking-display text-pine-700 transition-transform duration-base ease-craft",
                          isActive ? "translate-x-2" : "group-hover:translate-x-2",
                        )}
                      >
                        {p.name}
                      </span>
                      <span className="mt-1 block font-body text-body-sm text-ink-900/70">
                        {p.detail}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </InView>

          {/* Mobile stacked cards (no swap, no sticky) */}
          <div className="mt-8 flex flex-col gap-8 lg:hidden">
            {projects.map((p) => (
              <a
                key={p.slug}
                href={`/our-work#${p.slug}`}
                className="group block rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-oak-500"
              >
                <ImageFrame src={p.image} alt={p.alt} ratio="aspect-[4/5]" sizes="100vw" />
                <span className="mt-5 block font-display text-xl uppercase leading-none tracking-display text-pine-700">
                  {p.name}
                </span>
                <span className="mt-2 block font-body text-body-sm text-ink-900/70">
                  {p.detail}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Right column — sticky image panel (lg only) */}
        <div className="hidden lg:col-span-5 lg:col-start-8 lg:block lg:self-start lg:sticky lg:top-[calc(var(--nav-h)_+_2rem)]">
          <div className="relative">
            {/* Offset registration border. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-none border-2 border-oak-500"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-none">
              {projects.map((p, i) => (
                <Image
                  key={p.slug}
                  src={p.image}
                  alt="" /* decorative here — the aria-live caption names the active project */
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className={cn(
                    "object-cover transition-opacity duration-300 ease-craft motion-reduce:transition-none",
                    i === active ? "opacity-100" : "opacity-0",
                  )}
                />
              ))}
            </div>

            {/* Caption — announces the active project to screen readers. */}
            <p aria-live="polite" className="mt-4 font-body text-body-sm text-ink-900/60">
              {current.name} — {current.detail}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
