import { createClient } from "@sanity/client";
import { readFileSync, existsSync } from "fs";
import { resolve, join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

const envPath = join(ROOT, ".env.local");
const raw = readFileSync(envPath, "utf8");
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

const draftIds = await client.fetch('*[_id in path("drafts.**")]._id');
console.log(`Found ${draftIds.length} drafts to publish`);

for (const draftId of draftIds) {
  const docId = draftId.replace(/^drafts\./, "");
  const doc = await client.getDocument(draftId);
  if (doc) {
    const { _id, _updatedAt, _createdAt, _rev, ...rest } = doc;
    await client.createOrReplace({ _id: docId, ...rest });
    console.log(`  ✓ Published: ${docId}`);
  }
}

console.log("\nDone — all documents published.");
