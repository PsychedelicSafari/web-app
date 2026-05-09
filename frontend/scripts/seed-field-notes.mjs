/**
 * Seeds field notes from JSON files into Sanity as Portable Text documents.
 * Run: node scripts/seed-field-notes.mjs
 */

import { createClient } from "@sanity/client";
import { readFileSync, existsSync } from "fs";
import { resolve, join, dirname } from "path";
import { fileURLToPath } from "url";
import { fromMarkdown } from "mdast-util-from-markdown";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

// Load .env.local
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

// Upload a local image file to Sanity
async function uploadImage(relativePath, label) {
  const absPath = join(ROOT, "public", relativePath);
  if (!existsSync(absPath)) {
    console.warn(`  ⚠  Image not found: ${absPath}`);
    return null;
  }
  const buffer = readFileSync(absPath);
  const filename = relativePath.split("/").pop();
  console.log(`  ↑ Uploading ${label} (${filename})...`);
  const asset = await client.assets.upload("image", buffer, { filename, contentType: "image/png" });
  return { _type: "image", asset: { _type: "reference", _ref: asset._id } };
}

let keyCounter = 0;
function key() {
  return `k${++keyCounter}`;
}

// Convert mdast inline nodes to PT span children + markDefs
function inlineToSpans(nodes) {
  const spans = [];
  const markDefs = [];

  function walk(nodes, activeMarks) {
    for (const node of nodes) {
      if (node.type === "text") {
        spans.push({ _type: "span", _key: key(), text: node.value, marks: [...activeMarks] });
      } else if (node.type === "strong") {
        walk(node.children, [...activeMarks, "strong"]);
      } else if (node.type === "emphasis") {
        walk(node.children, [...activeMarks, "em"]);
      } else if (node.type === "inlineCode") {
        spans.push({
          _type: "span",
          _key: key(),
          text: node.value,
          marks: [...activeMarks, "code"],
        });
      } else if (node.type === "link") {
        const markKey = key();
        markDefs.push({ _type: "link", _key: markKey, href: node.url });
        walk(node.children, [...activeMarks, markKey]);
      } else if (node.type === "image") {
        // Inline images treated as text description
        spans.push({ _type: "span", _key: key(), text: node.alt || "", marks: [...activeMarks] });
      } else if (node.children) {
        walk(node.children, activeMarks);
      }
    }
  }

  walk(nodes, []);
  return { spans, markDefs };
}

// Get plain text from inline nodes
function plainText(nodes) {
  let text = "";
  function walk(nodes) {
    for (const n of nodes) {
      if (n.type === "text" || n.type === "inlineCode") text += n.value;
      else if (n.children) walk(n.children);
    }
  }
  walk(nodes);
  return text;
}

// Convert an mdast node to Portable Text blocks
function nodeToBlocks(node) {
  const blocks = [];

  if (node.type === "paragraph") {
    const { spans, markDefs } = inlineToSpans(node.children);
    if (spans.length && spans.some((s) => s.text.trim())) {
      blocks.push({
        _type: "block",
        _key: key(),
        style: "normal",
        children: spans,
        markDefs,
      });
    }
  } else if (node.type === "heading") {
    const styleMap = { 1: "h1", 2: "h2", 3: "h3", 4: "h4", 5: "h5", 6: "h6" };
    const { spans, markDefs } = inlineToSpans(node.children);
    blocks.push({
      _type: "block",
      _key: key(),
      style: styleMap[node.depth] ?? "h2",
      children: spans,
      markDefs,
    });
  } else if (node.type === "blockquote") {
    // Flatten blockquote children into a single block
    const textParts = [];
    for (const child of node.children) {
      if (child.type === "paragraph") {
        const { spans, markDefs } = inlineToSpans(child.children);
        blocks.push({
          _type: "block",
          _key: key(),
          style: "blockquote",
          children: spans,
          markDefs,
        });
      }
    }
  } else if (node.type === "list") {
    for (const item of node.children) {
      // list item
      const itemBlocks = [];
      for (const child of item.children ?? []) {
        if (child.type === "paragraph") {
          const { spans, markDefs } = inlineToSpans(child.children);
          itemBlocks.push({
            _type: "block",
            _key: key(),
            style: "normal",
            listItem: node.ordered ? "number" : "bullet",
            level: 1,
            children: spans,
            markDefs,
          });
        }
      }
      blocks.push(...itemBlocks);
    }
  } else if (node.type === "table") {
    // Render tables as a plain text block with the content
    const rows = node.children.map((row) =>
      row.children.map((cell) => plainText(cell.children)).join(" | "),
    );
    blocks.push({
      _type: "block",
      _key: key(),
      style: "normal",
      children: [{ _type: "span", _key: key(), text: rows.join("\n"), marks: [] }],
      markDefs: [],
    });
  } else if (node.type === "thematicBreak") {
    // Skip horizontal rules
  } else if (node.type === "html") {
    // Skip raw HTML
  } else if (node.type === "code") {
    blocks.push({
      _type: "block",
      _key: key(),
      style: "normal",
      children: [{ _type: "span", _key: key(), text: node.value, marks: ["code"] }],
      markDefs: [],
    });
  } else if (node.children) {
    for (const child of node.children) {
      blocks.push(...nodeToBlocks(child));
    }
  }

  return blocks;
}

function markdownToPortableText(md) {
  const tree = fromMarkdown(md);
  const blocks = [];
  for (const node of tree.children) {
    blocks.push(...nodeToBlocks(node));
  }
  return blocks;
}

async function seedFieldNote(jsonPath, imageLocalPath, imageLabel) {
  const data = JSON.parse(readFileSync(jsonPath, "utf8"));
  const body = markdownToPortableText(data.content);

  // Upload featured image
  const featuredImage = data.featuredImage?.url
    ? await uploadImage(data.featuredImage.url, imageLabel)
    : null;

  const doc = {
    _id: `fieldNote-${data.id}`,
    _type: "fieldNote",
    title: data.title,
    subtitle: data.subtitle,
    slug: { _type: "slug", current: data.slug },
    status: "published",
    publishedAt: data.publishedAt,
    category: data.category,
    tags: data.tags,
    readingTime: data.readingTime,
    author: {
      name: data.author?.name ?? "Psychedelic Safari",
      role: data.author?.role ?? "Field Research",
    },
    featuredImage: featuredImage
      ? {
          image: featuredImage,
          alt: data.featuredImage?.alt ?? data.title,
          caption: data.featuredImage?.caption ?? null,
        }
      : undefined,
    body,
    seo: {
      title: data.seo?.title ?? data.title,
      description: data.seo?.description ?? "",
      keywords: data.seo?.keywords ?? data.tags ?? [],
    },
  };

  await client.createOrReplace(doc);
  console.log(`  ✓ fieldNote (${doc._id}) — ${body.length} PT blocks`);
}

async function main() {
  console.log("\n=== Field Notes Seed ===\n");

  const notesDir = join(ROOT, "src/content/field-notes");

  await seedFieldNote(
    join(notesDir, "sacred-sites-table-mountain.json"),
    "/images/cape/lions-head.png",
    "Sacred sites hero",
  );

  await seedFieldNote(
    join(notesDir, "spiritfest-cederberg-healing.json"),
    "/images/cape/coastal-cliffs.png",
    "Spiritfest hero",
  );

  await seedFieldNote(
    join(notesDir, "what-integration-actually-looks-like.json"),
    "/images/cape/alphen-trail.png",
    "Integration hero",
  );

  console.log("\n✅ Field notes seeded.\n");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
