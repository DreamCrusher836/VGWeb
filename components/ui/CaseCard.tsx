import Link from "next/link";
import Image from "next/image";
import { cn } from "./cn";
import type { CaseStudy } from "@/lib/projects";

/**
 * CaseCard — one case study as a whole-card link (a single tab stop; no nested
 * links). 3:2 image with a tag pill (the one rounded-full exception), then title
 * and a "Read the study →" cue. On hover: the image scales inside overflow-hidden,
 * the card lifts (shadow-lift), and the title/cue gain underlines. Focus-visible
 * ring on the whole card.
 */
export interface CaseCardProps {
  study: CaseStudy;
  /** Responsive sizes hint (varies by grid slot). */
  sizes?: string;
  className?: string;
}

export function CaseCard({ study, sizes = "(min-width: 1024px) 40vw, 100vw", className }: CaseCardProps) {
  return (
    <Link
      href={`/our-work#${study.slug}`}
      className={cn(
        "group block rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-oak-500",
        className,
      )}
    >
      <div className="relative aspect-[3/2] overflow-hidden rounded-none shadow-lift transition-shadow duration-base ease-craft group-hover:shadow-deep">
        <Image
          src={study.image}
          alt={study.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-base ease-craft group-hover:scale-105"
        />
        {/* Tag pill (rounded-full — the token exception). */}
        <span className="absolute left-3 top-3 rounded-full bg-pine-700 px-3 py-1 font-body text-[11px] font-medium uppercase tracking-wide text-white">
          {study.tag}
        </span>
      </div>

      <h3 className="mt-4 font-display text-lg uppercase tracking-display text-pine-700 underline-offset-4 decoration-oak-500 group-hover:underline">
        {study.title}
      </h3>
      <span className="mt-2 inline-flex font-body text-body-sm text-pine-500 underline-offset-4 group-hover:underline">
        Read the study &rarr;
      </span>
    </Link>
  );
}
