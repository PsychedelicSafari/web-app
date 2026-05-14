import { defineField, defineType } from "sanity";

export const homepageCircuitSectionType = defineType({
  name: "homepageCircuitSection",
  title: "Home — Circuit Preview",
  type: "document",
  description:
    'The "Circuit" preview block on the home page. Event cards themselves are pulled from The Circuit → All Events.',
  groups: [
    { name: "header", title: "Section Header", default: true },
    { name: "events", title: "Events Shown" },
    { name: "settings", title: "Preview Settings" },
    { name: "cta", title: "View-All Button" },
  ],
  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
      type: "string",
      group: "header",
      initialValue: "The Circuit",
    }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      group: "header",
      initialValue: "The conscious festival circuit.",
    }),
    defineField({
      name: "lead",
      title: "Lead Paragraph",
      type: "text",
      rows: 3,
      group: "header",
      initialValue:
        "Festivals, retreats, ceremonies, and sacred site walks across the Western Cape. We help you plan around what you already want to attend.",
    }),
    defineField({
      name: "featuredEvents",
      title: "Events Shown on Home Page",
      type: "array",
      group: "events",
      description:
        "Pick which circuit events appear in the home page preview. Drag to reorder. Leave empty to fall back to the most recent events (capped by Preview Count).",
      of: [{ type: "reference", to: [{ type: "circuitEvent" }] }],
    }),
    defineField({
      name: "previewCount",
      title: "Number of Events to Preview",
      type: "number",
      group: "settings",
      description:
        "Cap on how many events to show. Applies to both the curated list above and the fallback to recent events.",
      initialValue: 4,
      validation: (Rule) => Rule.min(1).max(8).integer(),
    }),
    defineField({
      name: "viewAllLabel",
      title: "View-All Button Label",
      type: "string",
      group: "cta",
      initialValue: "View all events →",
    }),
    defineField({
      name: "viewAllHref",
      title: "View-All Button Link",
      type: "string",
      group: "cta",
      initialValue: "/the-circuit",
    }),
  ],
  preview: { prepare: () => ({ title: "Home — Circuit Preview" }) },
});
