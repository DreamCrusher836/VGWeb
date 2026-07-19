/**
 * Surface tokens shared by <Section> and <ChevronDivider>.
 *
 * The full class strings live here (not built dynamically) so Tailwind's content
 * scanner keeps `bg-*` / `fill-*` utilities in the production build. Every value
 * maps 1:1 to a Part 1 color token — no raw colors.
 */
export type SurfaceToken =
  | "cream-50"
  | "cream-100"
  | "pine-900"
  | "pine-700"
  | "pine-500"
  | "oak-500"
  | "oak-300"
  | "white";

/** Background utility for a section surface. */
export const BG_CLASS: Record<SurfaceToken, string> = {
  "cream-50": "bg-cream-50",
  "cream-100": "bg-cream-100",
  "pine-900": "bg-pine-900",
  "pine-700": "bg-pine-700",
  "pine-500": "bg-pine-500",
  "oak-500": "bg-oak-500",
  "oak-300": "bg-oak-300",
  white: "bg-white",
};

/** SVG fill utility (used by the chevron path). */
export const FILL_CLASS: Record<SurfaceToken, string> = {
  "cream-50": "fill-cream-50",
  "cream-100": "fill-cream-100",
  "pine-900": "fill-pine-900",
  "pine-700": "fill-pine-700",
  "pine-500": "fill-pine-500",
  "oak-500": "fill-oak-500",
  "oak-300": "fill-oak-300",
  white: "fill-white",
};
