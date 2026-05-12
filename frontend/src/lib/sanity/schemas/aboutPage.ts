import { defineField, defineType } from "sanity";

export const aboutPageType = defineType({
  name: "aboutPage",
  title: "About Page",
  type: "document",
  fields: [
    // ── Hero ────────────────────────────────────────────────────
    defineField({ name: "heroEyebrow", title: "Hero Eyebrow", type: "string" }),
    defineField({ name: "heroH1", title: "Hero Headline", type: "string" }),
    defineField({
      name: "heroLead",
      title: "Hero Lead",
      type: "text",
      rows: 2,
    }),

    // ── Kshetra ─────────────────────────────────────────────────
    defineField({
      name: "kshetraPhoto",
      title: "Kshetra — Photo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({ name: "kshetraPhotoAlt", title: "Kshetra — Photo Alt Text", type: "string" }),
    defineField({ name: "kshetraEyebrow", title: "Kshetra — Eyebrow", type: "string" }),
    defineField({ name: "kshetraName", title: "Kshetra — Name", type: "string" }),
    defineField({ name: "kshetraSubtitle", title: "Kshetra — Subtitle", type: "string" }),
    defineField({
      name: "kshetraBio",
      title: "Kshetra — Bio Paragraphs",
      type: "array",
      of: [{ type: "text" }],
      description: "Each item is one paragraph.",
    }),
    defineField({ name: "kshetraPullquote", title: "Kshetra — Pull Quote", type: "string" }),
    defineField({
      name: "kshetraChips",
      title: "Kshetra — Credential Chips",
      type: "array",
      of: [{ type: "string" }],
    }),

    // ── David ───────────────────────────────────────────────────
    defineField({
      name: "davidPhoto",
      title: "David — Photo",
      type: "image",
      options: { hotspot: true },
      description: "Portrait photo. Displayed as a circle.",
    }),
    defineField({ name: "davidPhotoAlt", title: "David — Photo Alt Text", type: "string" }),
    defineField({ name: "davidEyebrow", title: "David — Eyebrow", type: "string" }),
    defineField({ name: "davidName", title: "David — Name", type: "string" }),
    defineField({
      name: "davidBio",
      title: "David — Bio Paragraphs",
      type: "array",
      of: [{ type: "text" }],
      description: "Each item is one paragraph.",
    }),

    // ── Values ──────────────────────────────────────────────────
    defineField({
      name: "values",
      title: "Values",
      type: "array",
      of: [
        {
          type: "object",
          name: "valueItem",
          fields: [
            defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
            defineField({ name: "heading", title: "Heading", type: "string" }),
            defineField({ name: "body", title: "Body", type: "text", rows: 3 }),
          ],
          preview: {
            select: { title: "heading" },
          },
        },
      ],
    }),

    // ── CTA ─────────────────────────────────────────────────────
    defineField({ name: "ctaHeading", title: "CTA Heading", type: "string" }),
    defineField({ name: "ctaBody", title: "CTA Body", type: "text", rows: 2 }),
    defineField({ name: "ctaButtonLabel", title: "CTA Button Label", type: "string" }),
    defineField({
      name: "ctaWhatsappNumber",
      title: "CTA WhatsApp Number",
      type: "string",
      description: 'International format without +, e.g. "27795236855"',
    }),
  ],
});
