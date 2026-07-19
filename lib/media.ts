/**
 * media.ts — the single source of truth for site photography (Part 11).
 *
 * Every photo is HOTLINKED from the Pexels CDN: nothing is downloaded, nothing
 * lives in the repo. Swapping an image is a one-line change — replace the `src`
 * id with one of its reserves below. `images.pexels.com` is allow-listed in
 * next.config.ts so next/image can still optimise the remote files.
 *
 * Pexels License: free for commercial use, no attribution required. CREDITS.md
 * mirrors this table as an audit trail.
 *
 * TRADE-OFF: hotlinking costs zero repo weight but makes each slot depend on a
 * third party at runtime — if Pexels removes a photo, that slot 404s. Each entry
 * carries two reserve ids for exactly that case. See README.
 *
 * ALT TEXT: alts describe the photo that actually renders, which is what screen
 * readers need. Where the slot table's suggested wording did not match the photo
 * behind the id, the accurate description wins and the mismatch is flagged in
 * CREDITS.md — those are the slots most worth re-picking.
 */

/** Build a Pexels CDN URL cropped to an exact box. Pexels honours w/h/fit=crop. */
const px = (id: number, w: number, h: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;

/** Pexels video download endpoint — redirects to the current mp4 (Part 12). */
const vid = (id: number) => `https://www.pexels.com/download/video/${id}/`;

export interface MediaEntry {
  /** Live URL rendered by next/image. */
  src: string;
  /** Reserve URLs — promote one into `src` if the primary ever 404s. */
  backup1: string;
  backup2: string;
  /** Describes the photo actually behind `src`. */
  alt: string;
  /** Crop dimensions baked into the URL (also the intrinsic size). */
  width: number;
  height: number;
  /** Pexels photo id + page, for CREDITS.md and /media-review. */
  id: number;
  page: string;
}

const entry = (
  ids: [number, number, number],
  width: number,
  height: number,
  alt: string,
): MediaEntry => ({
  src: px(ids[0], width, height),
  backup1: px(ids[1], width, height),
  backup2: px(ids[2], width, height),
  alt,
  width,
  height,
  id: ids[0],
  page: `https://www.pexels.com/photo/${ids[0]}/`,
});

export const media = {
  hero: entry(
    [5974285, 6790098, 5974239],
    2400,
    1350,
    "Woodworker shaping lumber in a workshop",
  ),
  value: entry(
    [13005858, 6790066, 5711903],
    1200,
    900,
    "Craftsman hand-finishing a wooden board, dressed planks stacked in the foreground",
  ),
  origin: entry(
    [5865162, 6748972, 7180275],
    1200,
    900,
    // Suggested "solid wood table in a warm interior"; the photo is an overhead shot.
    "A round solid-wood table ringed by chairs, seen from directly overhead",
  ),
  projectMapleRidge: entry(
    [7587864, 37153440, 15409513],
    1000,
    1250,
    // Suggested "custom wood kitchen island"; the island is veined stone, not wood.
    "A veined stone kitchen island with bar stools, above a herringbone wood floor",
  ),
  projectFoundersHall: entry(
    [10877168, 10751441, 24461264],
    1000,
    1250,
    "A long communal wooden table lined with chairs, set outdoors beside a green hedge",
  ),
  projectMeridian: entry(
    [5472818, 7538106, 6908357],
    1000,
    1250,
    "A long wooden meeting table lined with chairs in a concrete-framed room",
  ),
  projectLarkspur: entry(
    [37737840, 34357853, 5998031],
    1000,
    1250,
    "Handcrafted wooden dining tables with upholstered chairs beneath pendant lights",
  ),
  caseStep1: entry(
    [36150701, 6090226, 19377912],
    1200,
    900,
    // Suggested "bookshop interior"; the photo is the shopfront, from outside.
    "Second-hand books stacked in crates outside a bookshop window",
  ),
  caseStep4: entry(
    [10316634, 5974237, 7109995],
    1200,
    900,
    // Suggested "close-up of joinery"; the photo is a wide workshop shot.
    "A table saw and racks of stacked timber offcuts in a joinery workshop",
  ),
  caseStep5: entry(
    [20843264, 19748171, 2221925],
    1200,
    900,
    "A café counter with an espresso machine and a chalkboard menu overhead",
  ),
  caseAndersRoom: entry(
    [3952090, 3952079, 2553425],
    1400,
    933,
    "A reader browsing floor-to-ceiling bookshelves beside a display counter in a bookshop",
  ),
  caseHollisHouse: entry(
    [10117730, 18897327, 31737857],
    1400,
    933,
    "A kitchen island with a solid wood top, set against deep green cabinetry",
  ),
  caseNorthFork: entry(
    [13926769, 28056054, 10907047],
    1400,
    933,
    // Suggested "taproom bar"; the photo is a café counter.
    "An espresso machine and stacked cups on a bar counter beneath timber shelving",
  ),

  // ── Residential page (Part 12) ──────────────────────────────────────────────
  resHero: entry(
    [15409513, 18897327, 10117721],
    2400,
    1350,
    "A bright white kitchen with a broad island, bar stools, and stainless appliances",
  ),
  resIntro: entry(
    [4030908, 7028067, 7710012],
    1200,
    900,
    "A modern kitchen with wood-grain cabinetry and a dark waterfall-edge island",
  ),
  resDiningTables: entry(
    [7180275, 6908357, 4221404],
    1200,
    900,
    "A round wooden dining table set with plates and white slat-back chairs",
  ),
  resKitchenIslands: entry(
    [37153440, 31737857, 37153437],
    1200,
    900,
    "A kitchen island with a stone top under pendant lights, framed by oak cabinetry",
  ),
  resBuiltIns: entry(
    [5008410, 12202394, 18285887],
    1200,
    900,
    // Suggested "built-ins & shelving"; the photo is a fitted kitchen, not shelving.
    "A white kitchen with a cooktop island, wall oven, and fitted cabinetry",
  ),
  resLiveEdge: entry(
    [34357853, 5998031, 27897030],
    1200,
    900,
    // Suggested "live-edge pieces"; the photo is an outdoor patio dining set.
    "An outdoor dining table set under a tree with upholstered chairs",
  ),
  resMaterials: entry(
    [12119223, 5502219, 12700433],
    1200,
    900,
    "A kitchen lined with warm dark-wood cabinetry over oak flooring",
  ),

  // ── Commercial page (Part 13) ───────────────────────────────────────────────
  // Several ids are reserves of homepage slots (7538106, 19748171, 10751441,
  // 3952079…); they render only here, so no photo is duplicated on screen.
  comHero: entry(
    [31071253, 14590691, 9773757],
    2400,
    1350,
    "A dark, warmly lit restaurant interior with green banquette booths and timber columns",
  ),
  comCapabilities: entry(
    [9250721, 20142313, 31175427],
    1200,
    900,
    "A rustic restaurant interior with a decorative wooden wagon wheel on a plank wall",
  ),
  comOffices: entry(
    [7538106, 6908357, 24461264],
    1200,
    900,
    // Suggested "offices & workplaces"; the photo reads as a dining table + firewood.
    "A long solid-wood table set with chairs beside a stacked-firewood wall",
  ),
  comRestaurants: entry(
    [19748171, 2221925, 12804574],
    1200,
    900,
    "A café counter with a pastry display case and timber cabinetry, the kitchen behind",
  ),
  comHospitality: entry(
    [10751441, 13926769, 10907047],
    1200,
    900,
    "A long communal wooden table set for an event under warm string lights",
  ),
  comRetail: entry(
    [3952079, 6090226, 20434764],
    1200,
    900,
    "A customer browsing a bookshop lined with floor-to-ceiling wooden shelving and a counter",
  ),
  comProcess: entry(
    [27658445, 17614241, 13871340],
    1200,
    900,
    "A warm restaurant interior with a sculpted wood-slat feature wall and a pendant light",
  ),

  // ── Our Work page (Part 14) ─────────────────────────────────────────────────
  workHero: entry(
    [5974301, 6790760, 5973992],
    2400,
    1350,
    "A woodworker sawing a plank at a workbench scattered with shavings",
  ),
  workCedarVine: entry(
    [18617711, 34216005, 3285137],
    1200,
    900,
    "A café bar counter with a slatted green front, an espresso machine, and backlit menu boards",
  ),
  workJuniperLane: entry(
    [4800175, 7167061, 10827305],
    1200,
    900,
    "A grey kitchen with a marble island beside floor-to-ceiling book-lined shelving",
  ),
  workFeaturedStory: entry(
    [3952076, 3952078, 28845803],
    1200,
    900,
    "A bookshop interior with tall wooden shelving and a plant-filled reading nook",
  ),

  // ── Story page (Part 15) ────────────────────────────────────────────────────
  storyHero: entry(
    [5466227, 5710910, 5973848],
    2400,
    1350,
    "A woodworker in a dust mask examining a piece at the bench in the workshop",
  ),
  storyOrigin: entry(
    [1094770, 313776, 5059649],
    1200,
    900,
    "Close-up of woodworking tools and shavings on a workbench",
  ),
  storyTimeline2016: entry(
    [5466150, 5466228, 6790966],
    800,
    600,
    "A respirator and sander resting on a sawdust-covered workbench",
  ),
  storyTimeline2018: entry(
    [5974413, 5973992, 6790760],
    800,
    600,
    "A maker driving a chisel into a board with a mallet",
  ),
  storyTimeline2021: entry(
    [5974237, 7109995, 5711903],
    800,
    600,
    "A woodworker cutting a board by hand at the bench",
  ),
  storyTimeline2024: entry(
    [30336909, 8113029, 36689494],
    800,
    600,
    "A finished dining table set with chairs, glassware, and place settings",
  ),
  storyCommunity: entry(
    [2553425, 28845803, 8473699],
    1200,
    900,
    "Rows of books on wooden shelving in a neighborhood bookshop",
  ),
} as const;

export type MediaKey = keyof typeof media;

/** Large 16:10 crop of a media photo for the Our Work lightbox (Part 14). */
export const lightboxSrc = (id: number) => px(id, 1600, 1000);

/**
 * Our Work detail marquee (Part 14) — 6 decorative 1:1 photos that auto-scroll.
 * Reserve pool if any 404s: 5973848, 14339220, 2867885.
 */
export const marquee = [
  5466229, 13575766, 34216005, 30479386, 10827305, 9899869,
].map((id) => ({ id, src: px(id, 600, 600) }));

/**
 * Story page shop marquee (Part 15) — 5 decorative 1:1 photos.
 * Reserve pool if any 404s: 6790066, 5974237.
 */
export const storyMarquee = [
  5466228, 6790966, 5973992, 7109995, 5711903,
].map((id) => ({ id, src: px(id, 600, 600) }));

/**
 * Kill-switch for ALL per-page hero background videos (Part 15). Flip to false to
 * serve every hero as its static photo only, in one line. Section-band videos
 * (the tan/cream video cards) are unaffected.
 */
export const HERO_VIDEO_ENABLED = true;

/**
 * Background videos (Part 12). Decorative, muted, looping. `poster` is an already
 * approved photo id from `media` (reused, not a new pick) shown under the video
 * and while it loads. See components/ui/AmbientVideo.tsx.
 */
export interface VideoEntry {
  src: string;
  backup1: string;
  backup2: string;
  /** Ordered [primary, backup1, backup2] for AmbientVideo's `sources`. */
  sources: string[];
  id: number;
  page: string;
}

const videoEntry = (ids: [number, number, number]): VideoEntry => ({
  src: vid(ids[0]),
  backup1: vid(ids[1]),
  backup2: vid(ids[2]),
  sources: ids.map(vid),
  id: ids[0],
  page: `https://www.pexels.com/video/${ids[0]}/`,
});

export const video = {
  /** Homepage hero — ambient hand-plane close-up. Poster = the hero photo. */
  hero: videoEntry([5972633, 5972632, 5973225]),
  /** Residential craft band — traditional handwork. Poster = the value photo. */
  craft: videoEntry([28900302, 18366463, 6789569]),
  /** Commercial production band — electric planer at scale. Poster = comCapabilities. */
  production: videoEntry([35170034, 30914755, 20374770]),
  /** Our Work shop-reel band — general craftsmanship. Poster = workHero. */
  shopReel: videoEntry([35222303, 6789896, 5972642]),

  // ── Per-page hero background videos (Part 15) ───────────────────────────────
  /** /residential hero — chisel handwork, personal/intimate. */
  residentialHero: videoEntry([4480557, 5895456, 6789574]),
  /** /commercial hero — circular saw, production scale. */
  commercialHero: videoEntry([30914755, 27876376, 7492603]),
  /** /our-work hero — carpenter at work, portfolio in motion. */
  ourWorkHero: videoEntry([6789896, 35323776, 5967509]),
  /** /story hero — maker planning/taking notes, reflective. */
  storyHero: videoEntry([6789904, 5895470, 6790016]),
  /** /story S5 section band — man doing woodworks (lazy, not hero rules). */
  storyShop: videoEntry([4957773, 17658002, 5089239]),
} as const;

export type VideoKey = keyof typeof video;

/** Social share card — the hero photo cropped to the exact OG box. */
export const ogImage = {
  url: px(media.hero.id, 1200, 630),
  width: 1200,
  height: 630,
} as const;

/** Residential page share card — its hero photo cropped to the OG box. */
export const residentialOg = {
  url: px(media.resHero.id, 1200, 630),
  width: 1200,
  height: 630,
} as const;

/** Commercial page share card — its hero photo cropped to the OG box. */
export const commercialOg = {
  url: px(media.comHero.id, 1200, 630),
  width: 1200,
  height: 630,
} as const;

/** Our Work page share card — its hero photo cropped to the OG box. */
export const workOg = {
  url: px(media.workHero.id, 1200, 630),
  width: 1200,
  height: 630,
} as const;

/** Story page share card — its hero photo cropped to the OG box. */
export const storyOg = {
  url: px(media.storyHero.id, 1200, 630),
  width: 1200,
  height: 630,
} as const;
