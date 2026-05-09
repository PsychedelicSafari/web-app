import { defineField, defineType } from "sanity";

export const circuitPageType = defineType({
  name: "circuitPage",
  title: "Circuit Page",
  type: "document",
  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow Label",
      type: "string",
      description: 'e.g. "The circuit"',
    }),
    defineField({ name: "heading", title: "Page Heading", type: "string" }),
    defineField({ name: "description", title: "Page Description", type: "text", rows: 2 }),
    defineField({
      name: "ctaBlockHeading",
      title: "CTA Block Heading",
      type: "string",
      description: 'e.g. "Building a trip around an event?"',
    }),
    defineField({ name: "ctaBlockBody", title: "CTA Block Body", type: "text", rows: 2 }),
    defineField({ name: "ctaBlockLabel", title: "CTA Block Button Label", type: "string" }),
    defineField({ name: "ctaBlockHref", title: "CTA Block Button Link", type: "string" }),
  ],
});
