import { defineField, defineType } from "sanity";

export const circuitEventType = defineType({
  name: "circuitEvent",
  title: "Circuit Event",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Event Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "name" } }),
    defineField({
      name: "type",
      title: "Event Type",
      type: "string",
      description: 'e.g. "Transformational gathering"',
    }),
    defineField({
      name: "dates",
      title: "Dates (Display)",
      type: "string",
      description: 'Human-readable date string, e.g. "Apr 27 – May 3, 2026"',
    }),
    defineField({ name: "dateStart", title: "Start Date", type: "date" }),
    defineField({ name: "dateEnd", title: "End Date", type: "date" }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({
      name: "region",
      title: "Region",
      type: "string",
      description: 'e.g. "Western Cape"',
    }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    defineField({ name: "website", title: "Event Website URL", type: "url" }),
    defineField({
      name: "note",
      title: "Internal Note",
      type: "string",
      description: 'e.g. "Invitation-only. We can connect you."',
    }),
    defineField({
      name: "relevance",
      title: "Relevance Score",
      type: "number",
      description: "1–5, shown as dots on the card",
      validation: (Rule) => Rule.min(1).max(5),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Festivals", value: "festivals" },
          { title: "Retreats", value: "retreats" },
          { title: "Local Rituals", value: "local-rituals" },
          { title: "Sacred Sites", value: "sacred-sites" },
        ],
        layout: "radio",
      },
    }),
    defineField({
      name: "image",
      title: "Card Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({ name: "imageAlt", title: "Image Alt Text", type: "string" }),
    defineField({
      name: "gradient",
      title: "Card Gradient",
      type: "string",
      description: 'Tailwind gradient classes, e.g. "from-[#ff2d78]/80 to-[#4a0a28]"',
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Lower numbers appear first",
    }),
    defineField({
      name: "bodyParagraphs",
      title: "Detail Page Body Paragraphs",
      type: "array",
      description:
        "Optional long-form copy shown on the event's detail page. If empty, a generic body is used.",
      of: [{ type: "text", rows: 4 }],
    }),
    defineField({
      name: "pullquote",
      title: "Pullquote (centred italic, between body paragraphs)",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "inclusions",
      title: "What's Included (overrides global defaults)",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", title: "Label", type: "string" }),
            defineField({
              name: "description",
              title: "Description",
              type: "text",
              rows: 3,
            }),
          ],
          preview: { select: { title: "label", subtitle: "description" } },
        },
      ],
    }),
  ],
  orderings: [
    { title: "Date (Ascending)", name: "dateAsc", by: [{ field: "dateStart", direction: "asc" }] },
  ],
});
