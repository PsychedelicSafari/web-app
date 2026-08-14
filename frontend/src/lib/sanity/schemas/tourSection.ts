import { defineField, defineType } from "sanity";

export const tourIndexType = defineType({
  name: "tourIndex",
  title: "Home — Tours (Index Panel)",
  type: "document",
  description: 'The "2026 Exclusives" panel on the left side of the Tours section.',
  groups: [
    { name: "panel", title: "Panel Copy", default: true },
    { name: "rows", title: "Index Rows" },
    { name: "cta", title: "Bottom CTA" },
  ],
  fields: [
    defineField({
      name: "yearLabel",
      title: "Eyebrow Label",
      type: "string",
      group: "panel",
      initialValue: "2026 Exclusives",
    }),
    defineField({
      name: "panelHeading",
      title: "Panel Heading",
      type: "string",
      group: "panel",
      initialValue: "Psychedelic Safari",
    }),
    defineField({
      name: "panelSubtitle",
      title: "Panel Subtitle",
      type: "string",
      group: "panel",
      initialValue: "An index of the season.",
    }),
    defineField({
      name: "panelDescription",
      title: "Panel Description",
      type: "text",
      rows: 3,
      group: "panel",
      initialValue:
        "Base camp: Panorama Guest House, Newlands Forest.\nDirect access to Table Mountain National Park.",
    }),
    defineField({
      name: "indexRows",
      title: "Lettered Index Rows",
      type: "array",
      group: "rows",
      description: "Each row gets a letter (A, B, C…) auto-assigned by position.",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "name", title: "Tour Name", type: "string" }),
            defineField({
              name: "meta",
              title: "Meta Line",
              type: "string",
              description: 'e.g. "Half day · from R300 / hr"',
            }),
            defineField({ name: "href", title: "Link URL", type: "string" }),
            defineField({
              name: "external",
              title: "Opens in new tab?",
              type: "boolean",
              initialValue: false,
            }),
          ],
          preview: { select: { title: "name", subtitle: "meta" } },
        },
      ],
    }),
    defineField({
      name: "ctaLabel",
      title: "CTA Button Label",
      type: "string",
      group: "cta",
      initialValue: "Book the collection",
    }),
    defineField({
      name: "ctaHref",
      title: "CTA Button Link",
      type: "string",
      group: "cta",
      initialValue: "/#register",
    }),
    defineField({
      name: "footerNote",
      title: "Footnote",
      type: "string",
      group: "cta",
      initialValue: "Small groups only. We prefer quality breakthroughs over quantity.",
    }),
  ],
  preview: { prepare: () => ({ title: "Home — Tours (Index Panel)" }) },
});

export const tourCardType = defineType({
  name: "tourCard",
  title: "Home — Tour Card",
  type: "document",
  description: "Each card shown on the right side of the Tours section.",
  fields: [
    defineField({
      name: "label",
      title: "Label (Top Eyebrow)",
      type: "string",
      description: 'e.g. "Signature tour", "Most popular"',
    }),
    defineField({
      name: "name",
      title: "Tour Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Anchor Slug",
      type: "slug",
      description:
        "Used as the on-page anchor id so index rows can link straight to this card (e.g. #inner-compass).",
      options: { source: "name" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "meta",
      title: "Meta Line",
      type: "string",
      description: 'e.g. "Half day · up to 6"',
    }),
    defineField({
      name: "price",
      title: "Price",
      type: "string",
      description: 'e.g. "R2,000"',
    }),
    defineField({
      name: "priceUnit",
      title: "Price Unit",
      type: "string",
      description: 'e.g. "per group", "per hour"',
    }),
    defineField({
      name: "ctaLabel",
      title: "CTA Button Label",
      type: "string",
      initialValue: "WhatsApp",
    }),
    defineField({
      name: "ctaHref",
      title: "CTA Button Link",
      type: "string",
      description: "Leave blank to default to /#register",
    }),
    defineField({
      name: "ctaExternal",
      title: "CTA opens in new tab?",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "whatsapp",
      title: "Show WhatsApp icon on CTA?",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "art",
      title: "Card Artwork Style",
      type: "string",
      description: "Picks which built-in SVG illustration to render.",
      options: {
        list: [
          { title: "Forest", value: "forest" },
          { title: "Peninsula", value: "peninsula" },
          { title: "Full Day", value: "fullday" },
        ],
        layout: "dropdown",
      },
      initialValue: "forest",
    }),
    defineField({
      name: "gradient",
      title: "Gradient (CSS)",
      type: "string",
      description: "e.g. linear-gradient(135deg, #6a9e8e 0%, #3d6b5c 100%)",
    }),
    defineField({
      name: "order",
      title: "Order",
      type: "number",
      description: "Lower numbers appear first.",
    }),
  ],
  orderings: [
    { title: "Manual Order", name: "manualOrder", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: { select: { title: "name", subtitle: "label" } },
});
