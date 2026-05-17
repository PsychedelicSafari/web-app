/**
 * Seeds gallery photos and the galleryPage singleton into Sanity.
 * Run: node scripts/seed-gallery.mjs
 *
 * Idempotent: photos use deterministic _id `galleryPhoto-<basename>` so re-runs
 * patch existing docs instead of duplicating. The singleton uses `galleryPage-singleton`.
 */

import { createClient } from "@sanity/client";
import { readFileSync, existsSync } from "fs";
import { resolve, join, dirname, extname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

const raw = readFileSync(join(ROOT, ".env.local"), "utf8");
const env = {};
for (const line of raw.split("\n")) {
  const [k, ...rest] = line.split("=");
  if (k && rest.length) env[k.trim()] = rest.join("=").trim();
}

const client = createClient({
  projectId: env["NEXT_PUBLIC_SANITY_PROJECT_ID"],
  dataset: env["NEXT_PUBLIC_SANITY_DATASET"] || "production",
  apiVersion: env["NEXT_PUBLIC_SANITY_API_VERSION"] || "2024-01-01",
  token: env["SANITY_API_TOKEN"],
  useCdn: false,
});

// Ordered list of photos. Order here is the order they will render top-to-bottom.
// Mirrors the PHOTOS array in src/app/gallery/page.tsx.
const PHOTOS = [
  { file: "kesh-photo-040.jpg", alt: "Cape coastline from the trail" },
  { file: "kesh-photo-091.jpg", alt: "Moonlit ocean dusk" },
  { file: "kesh-photo-004.jpg", alt: "Newlands forest with family" },
  { file: "earthing-cape-of-good-hope.jpg", alt: "Cape of Good Hope" },
  { file: "dalle-safari-protea-table-mountain.webp", alt: "Psychedelic safari, Table Mountain" },
  { file: "kesh-photo-008.jpg", alt: "Spring wildflower, Karoo light" },
  { file: "kesh-photo-013.jpg", alt: "Feet in the river" },
  { file: "kesh-photo-012.jpg", alt: "Langeberg traverse" },
  { file: "newlands-tree-hugging.jpg", alt: "Tree practice, Newlands forest" },
  { file: "kesh-photo-067.jpg", alt: "Hout Bay from the saddle" },
  { file: "kesh-photo-042.jpg", alt: "Sunset over the city bowl" },
  { file: "kesh-photo-015.jpg", alt: "Tabletop pass overlook" },
  { file: "earthing-cape-view-meditation.jpg", alt: "Stillness above Hout Bay" },
  { file: "kesh-photo-017.jpg", alt: "The whole family in the fynbos" },
  { file: "kesh-photo-020.jpg", alt: "Storm clouds at last light" },
  { file: "kesh-photo-021.jpg", alt: "Kshetra, in his element" },
  { file: "newlands-meditation-rocks.jpg", alt: "Meditation in the gorge" },
  { file: "kesh-photo-025.jpg", alt: "Pine forest crossing" },
  { file: "kesh-photo-028.jpg", alt: "Fynbos in bloom" },
  { file: "kesh-photo-033.jpg", alt: "Mountain self portrait" },
  { file: "kesh-photo-034.jpg", alt: "Through the riverbed" },
  { file: "kesh-photo-007.jpg", alt: "False Bay overlook with Anita" },
  { file: "kesh-photo-041.jpg", alt: "Living room circle" },
  { file: "kesh-photo-044.jpg", alt: "Bracket fungus on driftwood" },
  { file: "kesh-photo-048.jpg", alt: "Skeleton Gorge stream" },
  { file: "newlands-canyon-stream.jpg", alt: "Orange Kloof crossing" },
  { file: "kesh-photo-052.jpg", alt: "The kloof, descending" },
  { file: "kesh-photo-053.jpg", alt: "Yellow Karoo wildflower" },
  { file: "kesh-photo-072.jpg", alt: "Skeleton Gorge sunbeam" },
  { file: "kesh-photo-084.jpg", alt: "Inside the dome at AfrikaBurn" },
  { file: "kesh-photo-086.jpg", alt: "Hangberg from the harbour wall" },
  { file: "kesh-photo-096.jpg", alt: "After the walk, Devil's Peak" },
  { file: "kesh-photo-103.jpg", alt: "Lion's Head with the rabbi" },
  { file: "kesh-photo-109.jpg", alt: "Rainbow over Cape Point" },
  { file: "kesh-photo-114.jpg", alt: "The Bedford in the trees" },
  { file: "kesh-photo-115.jpg", alt: "Red kloof descent" },
  { file: "dalle-safari-baboons-protea.webp", alt: "Protea, baboons, the Micra" },
];

const CONTENT_TYPES = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

function docIdFor(file) {
  const base = file.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9-]/g, "-");
  return `galleryPhoto-${base}`;
}

async function uploadImage(file) {
  const absPath = join(ROOT, "public", "images", "gallery", file);
  if (!existsSync(absPath)) {
    throw new Error(`Image not found: ${absPath}`);
  }
  const buffer = readFileSync(absPath);
  const contentType = CONTENT_TYPES[extname(file).toLowerCase()] || "application/octet-stream";
  const asset = await client.assets.upload("image", buffer, { filename: file, contentType });
  return asset._id;
}

async function upsertPhoto({ file, alt }) {
  const _id = docIdFor(file);
  const existing = await client.getDocument(_id).catch(() => null);
  let assetId = existing?.image?.asset?._ref;
  if (!assetId) {
    process.stdout.write(`  ↑ ${file} ... `);
    assetId = await uploadImage(file);
    console.log("uploaded");
  } else {
    console.log(`  ✓ ${file} (asset already linked)`);
  }
  await client.createOrReplace({
    _id,
    _type: "galleryPhoto",
    image: { _type: "image", asset: { _type: "reference", _ref: assetId } },
    alt,
  });
  return _id;
}

async function main() {
  console.log(`Seeding ${PHOTOS.length} gallery photos...`);
  const refs = [];
  for (const photo of PHOTOS) {
    const id = await upsertPhoto(photo);
    refs.push({ _type: "reference", _key: id.replace(/[^a-zA-Z0-9]/g, ""), _ref: id });
  }

  console.log("Upserting galleryPage-singleton...");
  await client.createOrReplace({
    _id: "galleryPage-singleton",
    _type: "galleryPage",
    heroEyebrow: "◆ THE GROUND ◆",
    heroHeadline: "The mountain, the forest, the people.",
    heroLead:
      "Cape Town through the lens of the work. Walks on Table Mountain, ceremony in the fynbos, the kloofs and beaches and quiet rooms where the practice actually happens. Photography from the past several seasons.",
    introHeading: "Western Cape, 2024 to 2026",
    introCaption: "From Newlands Forest to Cape Point. Shared with Kshetra's permission.",
    footnote: "Photography shared with permission. The Western Cape through Kshetra's lens.",
    photos: refs,
  });

  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
