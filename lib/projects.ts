/**
 * Portfolio data. All entries are ORIGINAL fictional projects — not real clients,
 * venues, or residences. Photography is not stored here: `image`/`alt` come from
 * the hotlinked Pexels map in `lib/media.ts`, the single place to swap a photo.
 *
 * Part 14 unified everything into one `work` array (the Our Work page's source of
 * truth). The older `projects` and `caseStudies` exports are kept as filtered
 * VIEWS derived from `work`, so the homepage sections that consume them render
 * unchanged. Add or reorder items in `work`; the views pick their members by slug.
 */
import { media } from "./media";

export type WorkCategory = "Residential" | "Commercial" | "Hospitality";

export interface WorkItem {
  slug: string;
  title: string;
  detail: string;
  category: WorkCategory;
  /** Card image (remote Pexels URL). */
  image: string;
  alt: string;
  /** Pexels photo id — used to build the larger lightbox crop. */
  photoId: number;
  /** 2–3 sentences for the lightbox. */
  blurb: string;
}

export const work: WorkItem[] = [
  {
    slug: "cedar-and-vine",
    title: "Cedar & Vine Wine Bar",
    detail: "White-oak bar top and banquettes",
    category: "Hospitality",
    image: media.workCedarVine.src,
    alt: media.workCedarVine.alt,
    photoId: media.workCedarVine.id,
    blurb:
      "A wine bar built around one long white-oak bar top and a run of low banquettes. The oak was finished to take spills and candlelight in equal measure. Every banquette frame was scribed to the room's not-quite-square walls.",
  },
  {
    slug: "juniper-lane-study",
    title: "Juniper Lane Study",
    detail: "Floor-to-ceiling walnut built-ins",
    category: "Residential",
    image: media.workJuniperLane.src,
    alt: media.workJuniperLane.alt,
    photoId: media.workJuniperLane.id,
    blurb:
      "A home study wrapped in floor-to-ceiling walnut built-ins — shelving, a window seat, and a fold-down desk that disappears when the workday ends. Every shelf rides on hidden hardware, so the wall reads clean from across the room.",
  },
  {
    slug: "maple-ridge-residence",
    title: "Maple Ridge Residence",
    detail: "Bookmatched walnut island with waterfall edge",
    category: "Residential",
    image: media.projectMapleRidge.src,
    alt: media.projectMapleRidge.alt,
    photoId: media.projectMapleRidge.id,
    blurb:
      "A kitchen island cut from a single walnut log and book-matched so the grain mirrors across the seam. The waterfall edge carries that figure right down to the floor. It was built to be the room's center of gravity for the next few decades.",
  },
  {
    slug: "larkspur-residence",
    title: "Larkspur Residence",
    detail: "Live-edge cherry dining table on blackened steel",
    category: "Residential",
    image: media.projectLarkspur.src,
    alt: media.projectLarkspur.alt,
    photoId: media.projectLarkspur.id,
    blurb:
      "A live-edge cherry top kept in its natural shape, set on a blackened-steel base that lets the wood seem to float. We chose the slab for the way its edge waves along one side. It's the kind of table a family ends up measuring birthdays against.",
  },
  {
    slug: "hollis-house-kitchen",
    title: "Hollis House Kitchen Island",
    detail: "Solid-wood island against deep green cabinetry",
    category: "Residential",
    image: media.caseHollisHouse.src,
    alt: media.caseHollisHouse.alt,
    photoId: media.caseHollisHouse.id,
    blurb:
      "A generous island in solid wood, set against deep green cabinetry so the warm top plays off the cool. It was sized for homework, holiday prep, and everything in between. The overhang leaves room for three stools without crowding the cook.",
  },
  {
    slug: "founders-hall",
    title: "Founders Hall Taproom",
    detail: "Forty-foot communal tables in white oak",
    category: "Hospitality",
    image: media.projectFoundersHall.src,
    alt: media.projectFoundersHall.alt,
    photoId: media.projectFoundersHall.id,
    blurb:
      "Two forty-foot runs of white oak, built in sections in our shop and joined on site so the grain reads continuous end to end. The finish is hard enough to shrug off a full house every night. Benches were matched to the tables from the same boards.",
  },
  {
    slug: "north-fork-taproom",
    title: "North Fork Taproom Fit-Out",
    detail: "Full taproom fit-out — bar, tables, shelving",
    category: "Hospitality",
    image: media.caseNorthFork.src,
    alt: media.caseNorthFork.alt,
    photoId: media.caseNorthFork.id,
    blurb:
      "A complete taproom fit-out: bar top, communal tables, and back-bar shelving, all in one wood so the room feels of a piece. We delivered and installed the whole thing between a Sunday close and a Tuesday open. The owners poured the first pint on it that week.",
  },
  {
    slug: "meridian-workspace",
    title: "Meridian Workspace",
    detail: "Sculpted ash conference table, seats fourteen",
    category: "Commercial",
    image: media.projectMeridian.src,
    alt: media.projectMeridian.alt,
    photoId: media.projectMeridian.id,
    blurb:
      "A single sculpted slab of ash on a hidden steel spine, seating fourteen without a leg in anyone's way. The edge was shaped by hand so it feels right under a forearm through a long meeting. Cable routing runs unseen down the center of the base.",
  },
  {
    slug: "anders-room-counter",
    title: "The Anders Room Bookshop Counter",
    detail: "Quartersawn oak counter with a brass footrail",
    category: "Commercial",
    image: media.caseAndersRoom.src,
    alt: media.caseAndersRoom.alt,
    photoId: media.caseAndersRoom.id,
    blurb:
      "The counter that began as a napkin sketch of a grandfather's shop. Quartersawn white oak, hand-cut joinery, and a warm brass footrail. The whole five-step story — from that first drawing to opening day — lives in our featured case study.",
  },
];

/** Look up a work item by slug. */
export const workBySlug = Object.fromEntries(
  work.map((item) => [item.slug, item]),
) as Record<string, WorkItem>;

// ── Backward-compatible views (homepage sections read these) ──────────────────

/**
 * Featured projects index (Part 7 — FeaturedProjects). A view over `work` in the
 * original order; `name` maps from `title` so the component is unchanged.
 */
export interface Project {
  slug: string;
  name: string;
  detail: string;
  image: string;
  alt: string;
}

const projectSlugs = [
  "maple-ridge-residence",
  "founders-hall",
  "meridian-workspace",
  "larkspur-residence",
] as const;

export const projects: Project[] = projectSlugs.map((slug) => {
  const w = workBySlug[slug];
  return { slug: w.slug, name: w.title, detail: w.detail, image: w.image, alt: w.alt };
});

/**
 * Case studies grid (Part 9 — CaseStudiesGrid). A view over `work`; `tag` maps
 * from `category`, which preserves the exact pills the grid rendered before.
 */
export interface CaseStudy {
  slug: string;
  title: string;
  tag: string;
  image: string;
  alt: string;
}

const caseStudySlugs = [
  "anders-room-counter",
  "hollis-house-kitchen",
  "north-fork-taproom",
] as const;

export const caseStudies: CaseStudy[] = caseStudySlugs.map((slug) => {
  const w = workBySlug[slug];
  return { slug: w.slug, title: w.title, tag: w.category, image: w.image, alt: w.alt };
});
