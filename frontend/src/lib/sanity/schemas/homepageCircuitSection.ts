import { defineField, defineType } from "sanity";

export const homepageCircuitSectionType = defineType({
  name: "homepageCircuitSection",
  title: "Home — Circuit Preview",
  type: "document",
  description:
    'The "Circuit" preview block on the home page. Event cards themselves are pulled from The Circuit → All Events.',
  groups: [
    { name: "header", title: "Section Header", default: true },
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
      name: "previewCount",
      title: "Number of Events to Preview",
      type: "number",
      group: "settings",
      description: "How many events from The Circuit to show on the home page.",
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
