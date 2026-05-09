import { defineField, defineType } from "sanity";

export const tourIndexType = defineType({
  name: "tourIndex",
  title: "Tour Index Panel",
  type: "document",
  fields: [
    defineField({
      name: "yearLabel",
      title: "Year Label",
      type: "string",
      description: 'e.g. "2026 Exclusives"',
    }),
    defineField({
      name: "footerNote",
      title: "Footer Note",
      type: "string",
      description: "Small text beneath the booking CTA",
    }),
    defineField({
      name: "ctaLabel",
      title: "CTA Button Label",
      type: "string",
    }),
    defineField({
      name: "ctaHref",
      title: "CTA Link",
      type: "string",
    }),
    defineField({
      name: "indexRows",
      title: "Index Rows",
      type: "array",
      description: "Lettered rows in the left panel",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "id", title: "Letter (A, B, C…)", type: "string" }),
            defineField({ name: "name", title: "Tour Name", type: "string" }),
            defineField({
              name: "meta",
              title: "Meta Line",
              type: "string",
              description: 'e.g. "Half day · from R300 / hr"',
            }),
            defineField({ name: "href", title: "Link URL", type: "string" }),
          ],
        },
      ],
    }),
  ],
});

export const tourCardType = defineType({
  name: "tourCard",
  title: "Tour Card",
  type: "document",
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      description: 'e.g. "Signature tour"',
    }),
    defineField({
      name: "name",
      title: "Tour Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: "tagline", title: "Tagline", type: "text", rows: 2 }),
    defineField({ name: "duration", title: "Duration", type: "string" }),
    defineField({ name: "groupSize", title: "Group Size", type: "string" }),
    defineField({ name: "price", title: "Price", type: "string", description: 'e.g. "R2,000"' }),
    defineField({
      name: "priceUnit",
      title: "Price Unit",
      type: "string",
      description: 'e.g. "per group"',
    }),
    defineField({ name: "ctaLabel", title: "CTA Label", type: "string" }),
    defineField({ name: "ctaHref", title: "CTA Link", type: "string" }),
    defineField({ name: "ctaExternal", title: "Open in new tab?", type: "boolean" }),
    defineField({ name: "image", title: "Card Image", type: "image", options: { hotspot: true } }),
    defineField({ name: "imageAlt", title: "Image Alt Text", type: "string" }),
    defineField({
      name: "order",
      title: "Order",
      type: "number",
      description: "Lower numbers appear first",
    }),
  ],
  orderings: [
    { title: "Manual Order", name: "manualOrder", by: [{ field: "order", direction: "asc" }] },
  ],
});
