/**
 * Seeds the site-wide and page-level "chrome" singletons used by the new CMS
 * model: navSection, footerSection, heroSection, tourIndex, tourCard,
 * homepageCircuitSection, territorySection, contactSection, circuitPage,
 * circuitEventPage, fieldNotesPage, fieldNotePostPage.
 *
 * Re-runnable. Uses createIfNotExists for the document, then setIfMissing
 * for individual fields so editor changes are never clobbered.
 *
 * For a hard reset that overwrites stale fields, use migrate-cms-cleanup.mjs
 * which createOrReplaces every chrome singleton from the same canonical data.
 *
 * Run: node scripts/seed-cms-chrome.mjs
 */

import { createClient } from "@sanity/client";
import { readFileSync } from "fs";
import { resolve, join, dirname } from "path";
import { fileURLToPath } from "url";

import { seedDocs } from "./seed-cms-chrome.data.mjs";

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

async function main() {
  for (const doc of seedDocs) {
    const { _id, _type, ...fields } = doc;
    await client.createIfNotExists({ _id, _type, ...fields });
    await client.patch(_id).setIfMissing(fields).commit();
    console.log(`  ✓ ${_type}/${_id}`);
  }
  console.log("\n✅ CMS chrome seeded.\n");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
