import Image from "next/image";
import { cn } from "./cn";

/**
 * ImageFrame — a fixed-ratio photo with our signature "registration mark" frame:
 * a 2px oak-500 border box shifted 12px down-right BEHIND the image (squared
 * corners), like a draftsman's offset guide. The aspect ratio is reserved so
 * there's no CLS.
 */
export interface ImageFrameProps {
  src: string;
  /** Decorative photos → empty alt by default. */
  alt?: string;
  /** Tailwind aspect-ratio utility (default 4:3). */
  ratio?: string;
  /** Responsive sizes hint. */
  sizes?: string;
  className?: string;
}

export function ImageFrame({
  src,
  alt = "",
  ratio = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className,
}: ImageFrameProps) {
  return (
    <div className={cn("relative", className)}>
      {/* Offset registration border (behind the image). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-none border-2 border-oak-500"
      />

      <div className={cn("relative overflow-hidden rounded-none", ratio)}>
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>
    </div>
  );
}
