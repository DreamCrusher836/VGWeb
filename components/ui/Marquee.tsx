import Image from "next/image";
import { marquee } from "@/lib/media";

/**
 * Marquee — a full-bleed, auto-scrolling strip of decorative detail photos
 * (Part 14, Our Work; reused on the Story shop band in Part 15). The track holds
 * the photos twice and is translated left by half its width (`hg-marquee` in
 * globals.css) for a seamless loop; it pauses on hover or keyboard focus within
 * the strip. Under `prefers-reduced-motion` the animation is removed and the strip
 * becomes a static, snap-scrollable row.
 *
 * Pure CSS — no client JS. The photos are decorative (`aria-hidden`, empty alt);
 * the strip is labelled so it reads as one region. Pass `photos` to use a
 * different set (defaults to the Our Work detail marquee).
 */
export interface MarqueeProps {
  photos?: { id: number; src: string }[];
  /** Accessible label for the strip. */
  label?: string;
}

export function Marquee({
  photos = marquee,
  label = "A strip of project detail photographs",
}: MarqueeProps = {}) {
  // Two copies of the row so translateX(-50%) wraps without a visible seam.
  const track = [...photos, ...photos];

  return (
    <div
      className="marquee-group w-full py-2"
      role="group"
      aria-label={label}
      tabIndex={0}
    >
      <ul className="marquee-track flex w-max gap-4 px-2">
        {track.map((photo, i) => (
          <li
            key={i}
            aria-hidden="true"
            className="marquee-item relative h-36 w-36 shrink-0 overflow-hidden rounded-none lg:h-48 lg:w-48"
          >
            <Image
              src={photo.src}
              alt=""
              fill
              sizes="192px"
              className="object-cover"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
