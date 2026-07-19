/**
 * install-images.mjs — installs every site photo from pre-selected Pexels ids.
 *
 * No API key: photos are fetched straight off the Pexels CDN by id. Each slot
 * has a primary id plus two backups; the first candidate that passes validation
 * (HTTP 200, image/*, decoded width >= 1000px) wins.
 *
 * Photos are downloaded and served locally, never hotlinked — Pexels CDN URLs
 * can change, and next/image optimises local assets best.
 *
 * Usage:
 *   node scripts/install-images.mjs                     # install missing slots
 *   node scripts/install-images.mjs --force             # re-install everything
 *   node scripts/install-images.mjs --force --slot=hero --use=backup1
 *
 * Pexels License: free for commercial use, no attribution required. CREDITS.md
 * is our voluntary audit trail and is regenerated from scripts/installed.json,
 * so single-slot re-runs never drop the other rows.
 */
import { readFile, writeFile, mkdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const STATE_FILE = path.join(ROOT, "scripts", "installed.json");

/** Every candidate id comes from the Part 11 slot table — nothing is searched. */
const SLOTS = [
  { id: "hero",          out: "public/images/hero.jpg",                      width: 2400, height: 1350, ids: [5974285, 6790098, 5974239],    subject: "woodworking workshop" },
  { id: "value",         out: "public/images/value.jpg",                     width: 1200, height: 900,  ids: [13005858, 6790066, 5711903],   subject: "craftsman working wood" },
  { id: "origin",        out: "public/images/origin.jpg",                    width: 1200, height: 900,  ids: [5865162, 6748972, 7180275],    subject: "wooden table interior" },
  { id: "maple-ridge",   out: "public/images/projects/maple-ridge.jpg",      width: 1000, height: 1250, ids: [7587864, 37153440, 15409513],  subject: "kitchen island" },
  { id: "founders-hall", out: "public/images/projects/founders-hall.jpg",    width: 1000, height: 1250, ids: [10877168, 10751441, 24461264], subject: "communal wooden tables" },
  { id: "meridian",      out: "public/images/projects/meridian.jpg",         width: 1000, height: 1250, ids: [5472818, 7538106, 6908357],    subject: "wooden meeting table" },
  { id: "larkspur",      out: "public/images/projects/larkspur.jpg",         width: 1000, height: 1250, ids: [37737840, 34357853, 5998031],  subject: "dining table" },
  { id: "step-1",        out: "public/images/case/step-1.jpg",               width: 1200, height: 900,  ids: [36150701, 6090226, 19377912],  subject: "bookshop interior" },
  { id: "step-4",        out: "public/images/case/step-4.jpg",               width: 1200, height: 900,  ids: [10316634, 5974237, 7109995],   subject: "wood detail closeup" },
  { id: "step-5",        out: "public/images/case/step-5.jpg",               width: 1200, height: 900,  ids: [20843264, 19748171, 2221925],  subject: "cafe counter" },
  { id: "anders-room",   out: "public/images/case-studies/anders-room.jpg",  width: 1400, height: 933,  ids: [3952090, 3952079, 2553425],    subject: "bookstore counter" },
  { id: "hollis-house",  out: "public/images/case-studies/hollis-house.jpg", width: 1400, height: 933,  ids: [10117730, 18897327, 31737857], subject: "kitchen island home" },
  { id: "north-fork",    out: "public/images/case-studies/north-fork.jpg",   width: 1400, height: 933,  ids: [13926769, 28056054, 10907047], subject: "taproom/bar interior" },
  // Derived: cropped from whichever hero.jpg ended up installed.
  { id: "og",            out: "public/og.jpg",                               width: 1200, height: 630,  reuse: "hero",                        subject: "social share card" },
];

const TIERS = ["primary", "backup1", "backup2"];

const cdnUrl = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2400`;
const pageUrl = (id) => `https://www.pexels.com/photo/${id}/`;

/**
 * Fetch one candidate and prove it's usable before we commit to it.
 * Returns null (with a reason logged) rather than throwing, so the caller can
 * fall through to the next tier.
 */
async function tryCandidate(photoId, slot) {
  const url = cdnUrl(photoId);
  let res;
  try {
    res = await fetch(url, { redirect: "follow" });
  } catch (err) {
    console.log(`    ✗ ${photoId}: network error (${err.message})`);
    return null;
  }
  if (!res.ok) {
    console.log(`    ✗ ${photoId}: HTTP ${res.status}`);
    return null;
  }
  const type = res.headers.get("content-type") ?? "";
  if (!type.startsWith("image/")) {
    console.log(`    ✗ ${photoId}: content-type "${type}" is not image/*`);
    return null;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  let meta;
  try {
    meta = await sharp(buf).metadata();
  } catch {
    console.log(`    ✗ ${photoId}: not a decodable image`);
    return null;
  }
  if (!meta.width || meta.width < 1000) {
    console.log(`    ✗ ${photoId}: decoded width ${meta.width}px < 1000px`);
    return null;
  }
  // Not a spec rule, but a slot taller than it is wide can't be filled from a
  // source with less height than the target box without upscaling.
  if (meta.height < slot.height) {
    console.log(`    ! ${photoId}: height ${meta.height}px < target ${slot.height}px (would upscale)`);
  }
  return { buf, meta, photoId, url };
}

/** Center-crop to the slot's exact box and write quality-80 JPEG. */
async function writeSlot(buf, slot) {
  const outPath = path.join(ROOT, slot.out);
  await mkdir(path.dirname(outPath), { recursive: true });
  await sharp(buf)
    .resize(slot.width, slot.height, { fit: "cover", position: "centre" })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(outPath);
  return (await stat(outPath)).size;
}

async function main() {
  const args = process.argv.slice(2);
  const force = args.includes("--force");
  const onlySlot = args.find((a) => a.startsWith("--slot="))?.slice(7);
  const useTier = args.find((a) => a.startsWith("--use="))?.slice(6);

  if (useTier && !TIERS.includes(useTier)) {
    throw new Error(`--use must be one of ${TIERS.join("|")}, got "${useTier}"`);
  }
  if (useTier && !onlySlot) {
    throw new Error("--use requires --slot=<name>");
  }
  if (onlySlot && !SLOTS.some((s) => s.id === onlySlot)) {
    throw new Error(`unknown --slot "${onlySlot}". Known: ${SLOTS.map((s) => s.id).join(", ")}`);
  }

  const state = existsSync(STATE_FILE)
    ? JSON.parse(await readFile(STATE_FILE, "utf8"))
    : {};

  const targets = SLOTS.filter((s) => !onlySlot || s.id === onlySlot);
  const skipped = [];

  for (const slot of targets) {
    if (slot.reuse) continue; // derived slots run after the sources

    const outPath = path.join(ROOT, slot.out);
    if (existsSync(outPath) && !force) {
      console.log(`- ${slot.id}: already installed (use --force to replace)`);
      continue;
    }

    console.log(`${slot.id}:`);
    // --use pins one tier; otherwise walk primary -> backup1 -> backup2.
    const order = useTier ? [TIERS.indexOf(useTier)] : [0, 1, 2];

    let won = null;
    for (const i of order) {
      const candidate = await tryCandidate(slot.ids[i], slot);
      if (candidate) {
        won = { ...candidate, tier: TIERS[i] };
        break;
      }
    }

    if (!won) {
      console.log(`  ! all candidates failed — leaving existing file untouched`);
      skipped.push(slot);
      continue;
    }

    const bytes = await writeSlot(won.buf, slot);
    state[slot.id] = {
      photoId: won.photoId,
      tier: won.tier,
      page: pageUrl(won.photoId),
      out: slot.out,
      subject: slot.subject,
      source: `${won.meta.width}x${won.meta.height}`,
      bytes,
    };
    console.log(
      `  ✓ ${won.tier} #${won.photoId} (${won.meta.width}x${won.meta.height}) → ${slot.out} ${slot.width}x${slot.height}, ${Math.round(bytes / 1024)} KB`,
    );
  }

  // Derived slots: crop from the file the source slot just wrote.
  for (const slot of SLOTS.filter((s) => s.reuse)) {
    if (onlySlot && slot.id !== onlySlot && slot.reuse !== onlySlot) continue;
    const srcSlot = SLOTS.find((s) => s.id === slot.reuse);
    const srcPath = path.join(ROOT, srcSlot.out);
    if (!existsSync(srcPath)) {
      console.log(`- ${slot.id}: source ${slot.reuse} missing — skipped`);
      skipped.push(slot);
      continue;
    }
    const outPath = path.join(ROOT, slot.out);
    if (existsSync(outPath) && !force) {
      console.log(`- ${slot.id}: already installed (use --force to replace)`);
      continue;
    }
    const bytes = await writeSlot(await readFile(srcPath), slot);
    const from = state[slot.reuse];
    state[slot.id] = {
      photoId: from?.photoId ?? null,
      tier: `cropped from ${slot.reuse}`,
      page: from?.page ?? null,
      out: slot.out,
      subject: slot.subject,
      source: `${srcSlot.width}x${srcSlot.height}`,
      bytes,
    };
    console.log(`  ✓ ${slot.out} ${slot.width}x${slot.height} cropped from ${slot.reuse}, ${Math.round(bytes / 1024)} KB`);
  }

  await writeFile(STATE_FILE, JSON.stringify(state, null, 2) + "\n");
  await writeCredits(state);

  if (skipped.length) {
    console.log(`\n! ${skipped.length} slot(s) kept their existing file: ${skipped.map((s) => s.id).join(", ")}`);
  }
  console.log("\nCREDITS.md updated.");
}

/** Regenerate CREDITS.md from the full install state (not just this run). */
async function writeCredits(state) {
  const rows = SLOTS.filter((s) => state[s.id]).map((s) => {
    const e = state[s.id];
    const credit = e.page ? `[Pexels #${e.photoId}](${e.page})` : "—";
    return `| \`${e.out}\` | ${e.subject} | ${credit} | ${e.tier} |`;
  });

  const body = `# Photo Credits

Every photograph on this site comes from [Pexels](https://www.pexels.com/).

> **Pexels License: free for commercial use, no attribution required.**
> This file is our voluntary audit trail of what is installed and where it came from.

Photos are downloaded and served from \`public/\` — never hotlinked. Regenerate
with \`node scripts/install-images.mjs --force\`; install state lives in
\`scripts/installed.json\`.

| File | Subject | Source | Picked |
|---|---|---|---|
${rows.join("\n")}

_Last generated: ${new Date().toISOString().slice(0, 10)}_
`;
  await writeFile(path.join(ROOT, "CREDITS.md"), body);
}

main().catch((err) => {
  console.error(`\ninstall-images failed: ${err.message}`);
  process.exit(1);
});
