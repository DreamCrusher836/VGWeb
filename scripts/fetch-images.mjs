/**
 * fetch-images.mjs — sources every site photo from the Pexels API.
 *
 * The Pexels license permits free commercial use without attribution; we log
 * every pick to CREDITS.md anyway as an audit trail.
 *
 * Usage:
 *   node scripts/fetch-images.mjs                 # fetch + write all slots
 *   node scripts/fetch-images.mjs --candidates    # dump candidates for review
 *   node scripts/fetch-images.mjs hero og         # only the named slots
 *   node scripts/fetch-images.mjs --candidates --query="oak bar" north-fork
 *
 * Picks are pinned by photo id in scripts/picks.json so a re-run reproduces the
 * same images. Delete a slot's entry there to let the scorer choose again.
 *
 * Requires PEXELS_API_KEY in .env.local (never commit it).
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PICKS_FILE = path.join(ROOT, "scripts", "picks.json");
const CANDIDATES_DIR = path.join(ROOT, ".candidates");

/** Each slot: where it lands, the exact output box, and how to find it. */
const SLOTS = [
  {
    id: "hero",
    out: "public/images/hero.jpg",
    width: 2400,
    height: 1350, // ~16:9
    query: "woodworking workshop sawdust",
    orientation: "landscape",
  },
  {
    id: "value",
    out: "public/images/value.jpg",
    width: 1200,
    height: 900, // 4:3
    query: "hand plane wood shavings closeup",
    orientation: "landscape",
  },
  {
    id: "origin",
    out: "public/images/origin.jpg",
    width: 1200,
    height: 900,
    // "wooden conference table office" returns cool grey/blue corporate rooms.
    query: "warm wooden table meeting room daylight",
    orientation: "landscape",
  },
  {
    id: "maple-ridge",
    out: "public/images/projects/maple-ridge.jpg",
    width: 1000,
    height: 1250, // 4:5
    // "walnut kitchen island" matches the nut, not the wood — hence "wooden".
    query: "modern kitchen island wooden counter",
    orientation: "portrait",
  },
  {
    id: "founders-hall",
    out: "public/images/projects/founders-hall.jpg",
    width: 1000,
    height: 1250,
    // "brewery ..." surfaces brand signage and drinkers' faces; "taproom" is calmer.
    query: "taproom wooden tables interior",
    orientation: "portrait",
  },
  {
    id: "meridian",
    out: "public/images/projects/meridian.jpg",
    width: 1000,
    height: 1250,
    query: "wooden meeting table office interior",
    orientation: "portrait",
  },
  {
    id: "larkspur",
    out: "public/images/projects/larkspur.jpg",
    width: 1000,
    height: 1250,
    query: "live edge wood dining table",
    orientation: "portrait",
  },
  {
    id: "step-1",
    out: "public/images/case/step-1.jpg",
    width: 1200,
    height: 900,
    query: "bookshop interior morning light",
    orientation: "landscape",
  },
  {
    id: "step-4",
    out: "public/images/case/step-4.jpg",
    width: 1200,
    height: 900,
    query: "brass detail wood furniture closeup",
    orientation: "landscape",
  },
  {
    id: "step-5",
    out: "public/images/case/step-5.jpg",
    width: 1200,
    height: 900,
    query: "cafe counter warm interior evening",
    orientation: "landscape",
  },
  {
    id: "anders-room",
    out: "public/images/case-studies/anders-room.jpg",
    width: 1400,
    height: 933, // 3:2
    query: "bookstore wooden counter",
    orientation: "landscape",
  },
  {
    id: "hollis-house",
    out: "public/images/case-studies/hollis-house.jpg",
    width: 1400,
    height: 933,
    query: "kitchen island wood modern home",
    orientation: "landscape",
  },
  {
    id: "north-fork",
    out: "public/images/case-studies/north-fork.jpg",
    width: 1400,
    height: 933,
    query: "taproom bar wooden interior",
    orientation: "landscape",
  },
  // Social share card — reuses the hero photo, cropped to the exact OG box.
  {
    id: "og",
    out: "public/og.jpg",
    width: 1200,
    height: 630,
    reuse: "hero",
  },
];

// ── key ──────────────────────────────────────────────────────────────────────

/** Read PEXELS_API_KEY from .env.local. Never logged, never echoed. */
async function loadKey() {
  const envPath = path.join(ROOT, ".env.local");
  if (!existsSync(envPath)) {
    throw new Error(
      ".env.local not found. Create it with PEXELS_API_KEY=<key> (free at pexels.com/api).",
    );
  }
  const line = (await readFile(envPath, "utf8")).match(
    /^\s*PEXELS_API_KEY\s*=\s*(.*)$/m,
  );
  if (!line) throw new Error("PEXELS_API_KEY missing from .env.local");
  const key = line[1].trim().replace(/^["']|["']$/g, "");
  if (!key) throw new Error("PEXELS_API_KEY is empty");
  return key;
}

// ── scoring ──────────────────────────────────────────────────────────────────

/** Words in a Pexels alt that suggest a person is the subject. */
const PEOPLE = /\b(man|woman|person|people|boy|girl|face|portrait|selfie|model|guy|lady|smiling|posing)\b/i;

/** Warmth of the Pexels avg_color: positive = warm (red over blue). */
function warmth(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex ?? "");
  if (!m) return 0;
  const n = parseInt(m[1], 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  // Normalised red-minus-blue, nudged by green (wood tones carry both r and g).
  return (r - b) / 255 + ((g - b) / 255) * 0.3;
}

/**
 * Rank a candidate. Resolution below the target box is disqualifying — we crop
 * to exact sizes and will not upscale.
 */
function score(photo, slot) {
  if (photo.width < slot.width || photo.height < slot.height) return -Infinity;
  let s = 0;
  s += warmth(photo.avg_color) * 100; // warm tones are the brand
  if (PEOPLE.test(photo.alt ?? "")) s -= 40; // no prominent faces
  if (/\b(wood|oak|walnut|timber|lumber|carpent|joiner|grain)\b/i.test(photo.alt ?? "")) s += 25;
  // Mild preference for headroom over the target, without chasing huge files.
  s += Math.min(photo.width / slot.width, 3) * 3;
  return s;
}

// ── pexels ───────────────────────────────────────────────────────────────────

async function search(key, query, orientation) {
  const url = new URL("https://api.pexels.com/v1/search");
  url.searchParams.set("query", query);
  url.searchParams.set("orientation", orientation);
  url.searchParams.set("per_page", "5");
  const res = await fetch(url, { headers: { Authorization: key } });
  if (!res.ok) throw new Error(`Pexels search failed (${res.status}) for "${query}"`);
  return (await res.json()).photos ?? [];
}

async function download(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed (${res.status}): ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

/** Best available source file for a photo, largest first. */
function sourceUrl(photo) {
  return photo.src.original ?? photo.src.large2x ?? photo.src.large;
}

// ── main ─────────────────────────────────────────────────────────────────────

async function main() {
  const args = process.argv.slice(2);
  const candidatesMode = args.includes("--candidates");
  // Try an alternate search phrasing for a slot without editing SLOTS.
  const queryOverride = args.find((a) => a.startsWith("--query="))?.slice(8);
  const only = args.filter((a) => !a.startsWith("--"));
  const key = await loadKey();

  const picks = existsSync(PICKS_FILE)
    ? JSON.parse(await readFile(PICKS_FILE, "utf8"))
    : {};

  const slots = SLOTS.filter((s) => only.length === 0 || only.includes(s.id));

  // ── candidates mode: write previews + a manifest, change nothing else ──
  if (candidatesMode) {
    await mkdir(CANDIDATES_DIR, { recursive: true });
    const manifest = {};
    for (const slot of slots) {
      if (slot.reuse) continue;
      const query = queryOverride ?? slot.query;
      const photos = await search(key, query, slot.orientation);
      const ranked = photos
        .map((p) => ({ photo: p, score: score(p, slot) }))
        .sort((a, b) => b.score - a.score);
      manifest[slot.id] = ranked.map(({ photo, score: sc }) => ({
        id: photo.id,
        score: Number.isFinite(sc) ? Math.round(sc) : "too small",
        size: `${photo.width}x${photo.height}`,
        avg_color: photo.avg_color,
        photographer: photo.photographer,
        url: photo.url,
        alt: photo.alt,
      }));
      // A contact sheet of every candidate, labelled by index, for eyeballing.
      const tiles = await Promise.all(
        ranked.slice(0, 5).map(async ({ photo }) =>
          sharp(await download(photo.src.medium))
            .resize(300, 300, { fit: "cover" })
            .toBuffer(),
        ),
      );
      if (tiles.length) {
        const sheet = sharp({
          create: {
            width: 300 * tiles.length,
            height: 300,
            channels: 3,
            background: "#fff",
          },
        }).composite(tiles.map((input, i) => ({ input, left: 300 * i, top: 0 })));
        const name = queryOverride ? `${slot.id}-alt` : slot.id;
        await sheet
          .jpeg({ quality: 80 })
          .toFile(path.join(CANDIDATES_DIR, `${name}.jpg`));
      }
      console.log(`${slot.id}: ${ranked.length} candidates for "${query}"`);
    }
    // Merge into the manifest so per-slot re-probes don't clobber earlier runs.
    const manifestPath = path.join(CANDIDATES_DIR, "manifest.json");
    const prev = existsSync(manifestPath)
      ? JSON.parse(await readFile(manifestPath, "utf8"))
      : {};
    for (const [id, entries] of Object.entries(manifest)) {
      prev[queryOverride ? `${id}-alt` : id] = entries;
    }
    await writeFile(manifestPath, JSON.stringify(prev, null, 2));
    console.log(`\nContact sheets + manifest → ${path.relative(ROOT, CANDIDATES_DIR)}/`);
    return;
  }

  // ── normal mode: resolve each slot to one photo, write the file ──
  const chosen = {};
  const report = [];

  for (const slot of slots) {
    if (slot.reuse) continue;

    let photo;
    const pinned = picks[slot.id];
    if (pinned) {
      // Pinned id → fetch that exact photo, independent of search ranking drift.
      const res = await fetch(`https://api.pexels.com/v1/photos/${pinned}`, {
        headers: { Authorization: key },
      });
      if (!res.ok) throw new Error(`Pinned photo ${pinned} for "${slot.id}" not found (${res.status})`);
      photo = await res.json();
      // Pinning skips the scorer, so re-assert the one rule we never bend.
      if (photo.width < slot.width || photo.height < slot.height) {
        throw new Error(
          `Pinned photo ${pinned} is ${photo.width}x${photo.height}, smaller than ${slot.id}'s ${slot.width}x${slot.height} target`,
        );
      }
    } else {
      const photos = await search(key, slot.query, slot.orientation);
      const ranked = photos
        .map((p) => ({ photo: p, score: score(p, slot) }))
        .filter((r) => Number.isFinite(r.score))
        .sort((a, b) => b.score - a.score);
      if (!ranked.length) {
        console.warn(`! ${slot.id}: no suitable candidate — placeholder left in place`);
        report.push({ slot, skipped: true });
        continue;
      }
      photo = ranked[0].photo;
    }

    const buf = await download(sourceUrl(photo));
    const outPath = path.join(ROOT, slot.out);
    await mkdir(path.dirname(outPath), { recursive: true });
    await sharp(buf)
      .resize(slot.width, slot.height, { fit: "cover", position: "attention" })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(outPath);

    chosen[slot.id] = photo;
    report.push({ slot, photo });
    console.log(`✓ ${slot.out}  ${slot.width}x${slot.height}  (#${photo.id} by ${photo.photographer})`);
  }

  // ── derived slots (og reuses the hero photo, cropped to its own box) ──
  for (const slot of SLOTS.filter((s) => s.reuse)) {
    if (only.length && !only.includes(slot.id)) continue;
    const source = chosen[slot.reuse];
    if (!source) {
      console.warn(`! ${slot.id}: source slot "${slot.reuse}" unavailable — skipped`);
      continue;
    }
    const buf = await download(sourceUrl(source));
    const outPath = path.join(ROOT, slot.out);
    await sharp(buf)
      .resize(slot.width, slot.height, { fit: "cover", position: "attention" })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(outPath);
    report.push({ slot, photo: source });
    console.log(`✓ ${slot.out}  ${slot.width}x${slot.height}  (reuses ${slot.reuse})`);
  }

  await writeCredits(report);
  console.log("\nCREDITS.md updated.");
}

/** Rewrite CREDITS.md from the current run's picks. */
async function writeCredits(report) {
  const rows = report
    .filter((r) => !r.skipped)
    .map(
      ({ slot, photo }) =>
        `| \`${slot.out}\` | [Pexels #${photo.id}](${photo.url}) | ${photo.photographer} |`,
    )
    .join("\n");

  const skipped = report.filter((r) => r.skipped);
  const skippedNote = skipped.length
    ? `\n## Slots left as placeholders\n\n${skipped
        .map(({ slot }) => `- \`${slot.out}\` — no suitable candidate for "${slot.query}"`)
        .join("\n")}\n`
    : "";

  const body = `# Photo Credits

Every photograph on this site comes from the [Pexels API](https://www.pexels.com/api/).
The [Pexels license](https://www.pexels.com/license/) allows free commercial use
without attribution; this file is our voluntary audit trail of what we used and
who shot it.

Regenerate with \`node scripts/fetch-images.mjs\` (picks are pinned in
\`scripts/picks.json\`).

| File | Source | Photographer |
|---|---|---|
${rows}
${skippedNote}
_Last generated: ${new Date().toISOString().slice(0, 10)}_
`;
  await writeFile(path.join(ROOT, "CREDITS.md"), body);
}

main().catch((err) => {
  console.error(`\nfetch-images failed: ${err.message}`);
  process.exit(1);
});
