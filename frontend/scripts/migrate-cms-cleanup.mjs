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

import { seedDocs } from "./seed-cms-layout.data.mjs";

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
  console.log(
    `  ✓ territorySection-singleton: unset ${orphans.length} orphan(s) — ${orphans.join(", ")}`,
  );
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
    if (
      current === null ||
      current === undefined ||
      (typeof current === "string" && current.trim() === "")
    ) {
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

async function ensureHomepageCircuitSingleton() {
  await client.createIfNotExists({
    _id: "homepageCircuitSection-singleton",
    _type: "homepageCircuitSection",
    eyebrow: "The Circuit",
    heading: "The conscious festival circuit.",
    lead: "Festivals, retreats, ceremonies, and sacred site walks across the Western Cape. We help you plan around what you already want to attend.",
    previewCount: 4,
    viewAllLabel: "View all events →",
    viewAllHref: "/the-circuit",
  });
  console.log("  ✓ homepageCircuitSection-singleton: exists");
}

async function ensureCircuitPageSingleton() {
  await client.createIfNotExists({
    _id: "circuitPage-singleton",
    _type: "circuitPage",
    eyebrow: "The circuit",
    heading: "The conscious festival circuit.",
    description:
      "Festivals, retreats, ceremonies, and sacred site walks across the Western Cape. We help you plan around what you already want to attend.",
    metaTitle: "The Circuit | Psychedelic Safari",
    metaDescription:
      "Festivals, retreats, ceremonies, and sacred site walks across the Western Cape. We help you plan around what you already want to attend.",
  });
  console.log("  ✓ circuitPage-singleton: exists");
}

async function ensureFieldNotesPageSingleton() {
  await client.createIfNotExists({
    _id: "fieldNotesPage-singleton",
    _type: "fieldNotesPage",
    eyebrow: "Field Notes",
    heading: "Dispatches from the edge.",
    description:
      "We write when we have something to say. No newsletter cadence, no content calendar.",
    featuredKicker: "Latest dispatch",
    gridEyebrow: "All Dispatches",
    gridCountSuffix: "issues",
    readMoreLabel: "Read →",
    metaTitle: "Field Notes | Psychedelic Safari",
    metaDescription:
      "Dispatches from the edge. We write when we have something to say. No newsletter cadence, no content calendar.",
  });
  console.log("  ✓ fieldNotesPage-singleton: exists");
}

async function prePopulateReferenceArray({ singletonId, field, sourceType, orderClause }) {
  const doc = await client.getDocument(singletonId);
  if (!doc) {
    console.log(`  • ${singletonId} not found, skipping ${field}`);
    return;
  }
  const existing = Array.isArray(doc[field]) ? doc[field] : [];

  // Strip draft refs and unresolvable refs from an existing picker.
  if (existing.length > 0) {
    const validRefs = [];
    for (const item of existing) {
      if (!item?._ref) continue;
      if (item._ref.startsWith("drafts.")) continue;
      const target = await client.getDocument(item._ref);
      if (!target) continue;
      validRefs.push(item);
    }
    if (validRefs.length !== existing.length) {
      await client
        .patch(singletonId)
        .set({ [field]: validRefs })
        .commit();
      console.log(
        `  ✓ ${singletonId}.${field}: pruned ${existing.length - validRefs.length} bad ref(s) → ${validRefs.length} kept`,
      );
    } else {
      console.log(`  ✓ ${singletonId}.${field}: ${existing.length} ref(s), all valid`);
    }
    return;
  }

  // Empty array — pre-populate with all published (non-draft) docs of the source type.
  const ids = await client.fetch(
    `*[_type=="${sourceType}" && !(_id in path("drafts.**"))] | order(${orderClause}) { _id }`,
  );
  if (ids.length === 0) {
    console.log(`  • no published ${sourceType} docs to populate ${field}`);
    return;
  }
  const refs = ids.map((d, i) => ({
    _key: `ref-${i}-${d._id.replace(/[^a-z0-9]/gi, "")}`.slice(0, 32),
    _type: "reference",
    _ref: d._id,
  }));
  await client
    .patch(singletonId)
    .set({ [field]: refs })
    .commit();
  console.log(`  ✓ ${singletonId}.${field}: populated with ${refs.length} reference(s)`);
}

async function publishAllDrafts() {
  // Find every drafts.* doc, then publish each by copying it to its published id.
  const drafts = await client.fetch(`*[_id in path("drafts.**")]`);
  if (drafts.length === 0) {
    console.log("  ✓ no drafts to publish");
    return;
  }
  let published = 0;
  for (const draft of drafts) {
    const publishedId = draft._id.replace(/^drafts\./, "");
    const { _id, _rev, _createdAt, _updatedAt, ...fields } = draft;
    try {
      await client.createOrReplace({ ...fields, _id: publishedId });
      await client.delete(draft._id);
      published += 1;
      console.log(`  ✓ published ${publishedId}`);
    } catch (err) {
      console.log(`  ✗ failed to publish ${publishedId}: ${err.message}`);
    }
  }
  console.log(`  ✓ published ${published}/${drafts.length} draft(s)`);
}

// Singleton types to hard-reset from the canonical seed (these are layout,
// not editor content). tourCard is a collection, never force-reset those.
const FORCE_RESEED_TYPES = new Set([
  "navSection",
  "footerSection",
  "announcementTicker",
  "heroSection",
  "tourIndex",
  "homepageCircuitSection",
  "territorySection",
  "contactSection",
  "circuitPage",
  "circuitEventPage",
  "fieldNotesPage",
  "fieldNotePostPage",
  "aboutPage",
]);

async function forceReseedLayoutSingletons() {
  let resetCount = 0;
  for (const doc of seedDocs) {
    if (!FORCE_RESEED_TYPES.has(doc._type)) continue;
    // createOrReplace wipes any stale orphan fields AND overwrites partial data
    // with the canonical seed values. Preserve picker arrays the migration
    // already populated on this run by merging from current state.
    const current = await client.getDocument(doc._id);
    const preserved = {};
    if (current) {
      // Keep curated reference arrays the editor may have ordered.
      for (const k of ["featuredEvents", "events", "posts", "featuredEvent", "featuredPost"]) {
        if (current[k] !== undefined) preserved[k] = current[k];
      }
    }
    await client.createOrReplace({ ...doc, ...preserved });
    resetCount += 1;
    console.log(`  ✓ force-reseeded ${doc._type}/${doc._id}`);
  }
  console.log(`  ✓ force-reseeded ${resetCount} layout singleton(s)`);
}

async function main() {
  await publishAllDrafts();
  await forceReseedLayoutSingletons();
  await cleanTerritory();
  await fillTourIndex();
  await ensureHomepageCircuitSingleton();
  await ensureCircuitPageSingleton();
  await ensureFieldNotesPageSingleton();
  await prePopulateReferenceArray({
    singletonId: "homepageCircuitSection-singleton",
    field: "featuredEvents",
    sourceType: "circuitEvent",
    orderClause: "coalesce(order, 9999) asc, dateStart asc",
  });
  await prePopulateReferenceArray({
    singletonId: "circuitPage-singleton",
    field: "events",
    sourceType: "circuitEvent",
    orderClause: "coalesce(order, 9999) asc, dateStart asc",
  });
  await prePopulateReferenceArray({
    singletonId: "fieldNotesPage-singleton",
    field: "posts",
    sourceType: "fieldNote",
    orderClause: "publishedAt desc",
  });
  console.log("\n✅ CMS cleanup migration complete.\n");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
