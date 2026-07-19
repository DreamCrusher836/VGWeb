import type { ReactNode } from "react";
import { cn } from "./cn";

/**
 * ImageTextSplit — the shared two-column image/text pattern.
 *
 * On lg: a 12-col grid — text spans 5, image spans 6, with an empty 1-col gutter
 * between (used by ValueSection for its gutter arrow). Below lg it stacks with
 * the IMAGE FIRST in both directions (consistent, unlike the reference). Columns
 * are pinned with col-start so DOM order (image first) doesn't affect placement.
 *
 * `reverse` puts the image on the LEFT (text right) at lg.
 */
export interface ImageTextSplitProps {
  /** Image / media column. */
  media: ReactNode;
  /** Text column content. */
  children: ReactNode;
  /** Flip columns on lg (image left, text right). */
  reverse?: boolean;
  className?: string;
}

export function ImageTextSplit({
  media,
  children,
  reverse = false,
  className,
}: ImageTextSplitProps) {
  return (
    <div
      className={cn(
        "grid items-center gap-y-10 lg:grid-cols-12",
        className,
      )}
    >
      {/* Image — first in DOM (mobile top); pinned to its lg column + row 1. */}
      <div
        className={cn(
          "lg:col-span-6 lg:row-start-1",
          reverse ? "lg:col-start-1" : "lg:col-start-7",
        )}
      >
        {media}
      </div>

      {/* Text — max 48ch measure; pinned to its lg column + row 1. */}
      <div
        className={cn(
          "lg:col-span-5 lg:row-start-1",
          reverse ? "lg:col-start-8" : "lg:col-start-1",
        )}
      >
        <div className="max-w-[48ch]">{children}</div>
      </div>
    </div>
  );
}
