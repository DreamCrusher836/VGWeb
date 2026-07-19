import { cn } from "./cn";
import { InView } from "./InView";
import { ImageFrame } from "./ImageFrame";

/**
 * Timeline — the vertical company timeline (Part 15, Story). A centered spine on
 * lg with milestones alternating left/right; a single left-spine column on mobile.
 *
 * The spine is drawn per-segment: each milestone wraps an <InView>, and its spine
 * `<line data-draw>` draws downward (top→bottom) once that milestone scrolls into
 * view (the shared `[data-draw]` system in globals.css). Under reduced motion the
 * spine is simply shown fully drawn. Milestones fade + rise via `.reveal-up`.
 */
export interface Milestone {
  year: string;
  title: string;
  body: string;
  image: string;
  alt: string;
}

export function Timeline({ milestones }: { milestones: Milestone[] }) {
  return (
    <ol className="relative mx-auto max-w-5xl">
      {milestones.map((m, i) => {
        const textFirst = i % 2 === 0; // which side the text sits on (lg)
        return (
          <li key={m.year} className="relative">
            <InView>
              {/* Spine segment — left edge on mobile, centre on lg. Draws downward. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-4 w-3 -translate-x-1/2 lg:left-1/2"
              >
                <svg
                  viewBox="0 0 2 100"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                  fill="none"
                >
                  <line
                    x1="1"
                    y1="0"
                    x2="1"
                    y2="100"
                    pathLength={1}
                    data-draw=""
                    strokeWidth={2}
                    className="stroke-oak-500/50"
                  />
                </svg>
              </div>
              {/* Node dot at the milestone. */}
              <span
                aria-hidden="true"
                className="reveal-pop absolute left-4 top-2 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-cream-50 bg-oak-500 lg:left-1/2"
              />

              <div className="grid gap-5 pb-16 pl-12 lg:grid-cols-2 lg:gap-x-16 lg:pl-0">
                {/* Text block */}
                <div
                  className={cn(
                    "lg:row-start-1",
                    textFirst
                      ? "lg:col-start-1 lg:pr-12 lg:text-right"
                      : "lg:col-start-2 lg:pl-12",
                  )}
                >
                  <span className="reveal-up block font-hand text-annotation leading-none text-oak-500">
                    {m.year}
                  </span>
                  <h3
                    className="reveal-up mt-1 font-display text-display-md uppercase tracking-display text-pine-700"
                    style={{ transitionDelay: "60ms" }}
                  >
                    {m.title}
                  </h3>
                  <p
                    className="reveal-up mt-3 font-body text-body-md text-ink-900/80"
                    style={{ transitionDelay: "120ms" }}
                  >
                    {m.body}
                  </p>
                </div>

                {/* Photo */}
                <div
                  className={cn(
                    "max-w-sm lg:row-start-1",
                    textFirst
                      ? "lg:col-start-2 lg:pl-12"
                      : "lg:col-start-1 lg:ml-auto lg:pr-12",
                  )}
                >
                  <ImageFrame
                    src={m.image}
                    alt={m.alt}
                    sizes="(min-width: 1024px) 30vw, 80vw"
                    className="reveal-up"
                  />
                </div>
              </div>
            </InView>
          </li>
        );
      })}
    </ol>
  );
}
