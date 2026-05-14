/**
 * One-shot migration: clean up CMS singletons after the schema rename.
 *
 * 1. Strip orphan fields from territorySection-singleton (pre-rename names).
 * 2. Fill empty panel copy on tourIndex-singleton where the editor left it null.
 *
 * Idempotent. Safe to re-run.
 *
 * Run: node scripts/migrate-cms-cleanup.mjs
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

// Allowlist of fields currently defined in territorySection schema.
const TERRITORY_KEEP = new Set([
  "_id",
  "_type",
  "_rev",
  "_createdAt",
  "_updatedAt",
  "eyebrow",
  "headingPre",
  "headingEm",
  "headingPost",
  "lead",
  "baseCampFigLabel",
  "baseCampEyebrow",
  "baseCampNamePre",
  "baseCampNameEm",
  "baseCampBody",
  "baseCampStats",
  "baseCampAddressLabel",
  "baseCampAddress",
  "baseCampPrimaryLabel",
  "baseCampPrimaryHref",
  "baseCampSecondaryLabel",
  "baseCampSecondaryHref",
  "regions",
  "footnote",
]);

const TOUR_INDEX_PANEL_FALLBACK = {
  panelHeading: "Psychedelic Safari",
  panelSubtitle: "An index of the season.",
  panelDescription:
    "Base camp: Panorama Guest House, Newlands Forest.\nDirect access to Table Mountain National Park.",
};

async function cleanTerritory() {
  const doc = await client.getDocument("territorySection-singleton");
  if (!doc) {
    console.log("  • territorySection-singleton not found, skipping");
    return;
  }
  const orphans = Object.keys(doc).filter((k) => !TERRITORY_KEEP.has(k));
  if (orphans.length === 0) {
    console.log("  ✓ territorySection-singleton: no orphans");
    return;
  }
  await client.patch("territorySection-singleton").unset(orphans).commit();
  console.log(`  ✓ territorySection-singleton: unset ${orphans.length} orphan(s) — ${orphans.join(", ")}`);
}

async function fillTourIndex() {
  const doc = await client.getDocument("tourIndex-singleton");
  if (!doc) {
    console.log("  • tourIndex-singleton not found, skipping");
    return;
  }
  const patch = {};
  for (const [k, v] of Object.entries(TOUR_INDEX_PANEL_FALLBACK)) {
    const current = doc[k];
    if (current == null || (typeof current === "string" && current.trim() === "")) {
      patch[k] = v;
    }
  }
  if (Object.keys(patch).length === 0) {
    console.log("  ✓ tourIndex-singleton: panel copy already filled");
    return;
  }
  await client.patch("tourIndex-singleton").set(patch).commit();
  console.log(`  ✓ tourIndex-singleton: filled ${Object.keys(patch).join(", ")}`);
}

async function main() {
  await cleanTerritory();
  await fillTourIndex();
  console.log("\n✅ CMS cleanup migration complete.\n");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
