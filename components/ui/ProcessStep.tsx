import type { ReactNode } from "react";
import { cn } from "./cn";
import { InView } from "./InView";
import { AnnotationNumber } from "./AnnotationNumber";

/**
 * ProcessStep — one step of the case-study story. Alternating asymmetric grid on
 * lg (media span 6 / text span 5 with a 1-col offset), stacked image-first below.
 *
 * The huge handwritten step number sits in a RESERVED top-left slot (padding on
 * the text block) so it never covers the copy at any width. Media, text, number,
 * and connector all reveal via one InView: text rises, media follows (+100ms),
 * the number pops (scale), and any `data-draw` sketch/arrow inside draws itself.
 *
 * `reverse` flips the columns (even steps). Copy leads are <p> (bold), not headings.
 */
export interface ProcessStepProps {
  n: number;
  reverse?: boolean;
  media: ReactNode;
  lead: string;
  body: string;
  /** Optional connector arrow to the next step (lg only, positioned by caller). */
  connector?: ReactNode;
}

export function ProcessStep({
  n,
  reverse = false,
  media,
  lead,
  body,
  connector,
}: ProcessStepProps) {
  return (
    <div className="relative">
      <InView>
        <div className="grid items-center gap-y-8 lg:grid-cols-12 lg:gap-x-8">
          {/* Media — first in DOM (mobile top); pinned to its lg column + row 1. */}
          <div
            className={cn(
              "reveal-up lg:row-start-1 lg:col-span-6",
              reverse ? "lg:col-start-7" : "lg:col-start-1",
            )}
            style={{ transitionDelay: "100ms" }}
          >
            {media}
          </div>

          {/* Text — pinned to its lg column + row 1. */}
          <div
            className={cn(
              "lg:row-start-1 lg:col-span-5",
              reverse ? "lg:col-start-1" : "lg:col-start-8",
            )}
          >
            <div className="relative pt-16 lg:pt-20">
              {/* Huge handwritten number — reserved slot above the copy. */}
              <div
                aria-hidden="true"
                className="reveal-pop pointer-events-none absolute -left-1 top-0 origin-bottom-left"
                style={{ transitionDelay: "200ms" }}
              >
                <AnnotationNumber
                  n={n}
                  tone="light"
                  className="block -rotate-6 leading-none"
                />
              </div>

              <p className="reveal-up font-body text-body-lg font-semibold text-ink-900">
                {lead}
              </p>
              <p
                className="reveal-up mt-3 max-w-[46ch] font-body text-body-md text-ink-900"
                style={{ transitionDelay: "60ms" }}
              >
                {body}
              </p>
            </div>
          </div>
        </div>

        {/* Connector to the next step (lg only, decorative). */}
        {connector}
      </InView>
    </div>
  );
}
