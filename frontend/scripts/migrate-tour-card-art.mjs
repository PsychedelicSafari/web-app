/**
 * One-shot migration: backfill the `art` + `gradient` fields on the live
 * tourCard docs.
 *
 * Background: an earlier seed run created the tourCard docs without the
 * `art` and `gradient` fields, so all three cards on the homepage rendered
 * the default "forest" SVG. seed-cms-layout.mjs uses setIfMissing which
 * cannot heal a doc whose fields are present but null. This script patches
 * each known doc by id with the canonical art + gradient values from
 * seed-cms-layout.data.mjs.
 *
 * Idempotent. Safe to re-run.
 *
 * Run: node scripts/migrate-tour-card-art.mjs
 */

import { createClient } from "@sanity/client";
import { readFileSync } from "fs";
import { resolve, join, dirname } from "path";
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
  dataset: "production",
  apiVersion: "2024-01-01",
  token: env["SANITY_API_TOKEN"],
  useCdn: false,
});

// Map each live tourCard _id to its canonical art + gradient. The ids
// here are the ones that actually exist in production (created by the
// older seed-sanity.mjs); the values are pulled from seed-cms-layout.data.mjs.
const PATCHES = [
  {
    _id: "tourCard-forest-walk",
    art: "forest",
    gradient: "linear-gradient(135deg, #6a9e8e 0%, #3d6b5c 100%)",
  },
  {
    _id: "tourCard-half-day",
    art: "peninsula",
    gradient: "linear-gradient(135deg, #c97a8f 0%, #7a3d4f 100%)",
  },
  {
    _id: "tourCard-full-day",
    art: "fullday",
    gradient: "linear-gradient(135deg, #d4a84b 0%, #8a6a2a 100%)",
  },
];

async function main() {
  for (const patch of PATCHES) {
    const { _id, ...fields } = patch;
    const doc = await client.getDocument(_id);
    if (!doc) {
      console.log(`  • ${_id} not found, skipping`);
      continue;
    }
    await client.patch(_id).set(fields).commit();
    console.log(`  ✓ ${_id}: set art="${fields.art}", gradient=<...>`);
  }
  console.log("\nDone.\n");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
