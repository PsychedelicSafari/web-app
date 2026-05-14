import { defineField, defineType } from "sanity";

export const circuitPageType = defineType({
  name: "circuitPage",
  title: "The Circuit — Index Page (/the-circuit)",
  type: "document",
  description: 'Chrome and copy for the index page at "/the-circuit".',
  groups: [
    { name: "hero", title: "Page Hero", default: true },
    { name: "featured", title: "Featured Event" },
    { name: "events", title: "Events Shown" },
    { name: "cta", title: 'CTA Block ("Building a trip around an event?")' },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "eyebrow",
      title: "Hero Eyebrow",
      type: "string",
      description: 'Renders as "◆ THE CIRCUIT ◆" above the headline.',
      group: "hero",
      initialValue: "The circuit",
    }),
    defineField({
      name: "heading",
      title: "Hero Headline",
      type: "string",
      group: "hero",
      initialValue: "The conscious festival circuit.",
    }),
    defineField({
      name: "description",
      title: "Hero Lead Paragraph",
      type: "text",
      rows: 2,
      group: "hero",
      initialValue:
        "Festivals, retreats, ceremonies, and sacred site walks across the Western Cape. We help you plan around what you already want to attend.",
    }),
    defineField({
      name: "featuredEvent",
      title: "Featured Event (optional)",
      type: "reference",
      group: "featured",
      to: [{ type: "circuitEvent" }],
      description: "If set, this event gets visual prominence at the top of the grid.",
    }),
    defineField({
      name: "events",
      title: "Events Shown on Index Page",
      type: "array",
      group: "events",
      description:
        "Pick which circuit events appear on the index grid. Drag to reorder. Leave empty to fall back to all events sorted by date.",
      of: [{ type: "reference", to: [{ type: "circuitEvent" }] }],
    }),
    defineField({
      name: "ctaBlockHeading",
      title: "CTA Block Heading",
      type: "string",
      group: "cta",
      description: 'e.g. "Building a trip around an event?"',
      initialValue: "Building a trip around an event?",
    }),
    defineField({
      name: "ctaBlockBody",
      title: "CTA Block Body",
      type: "text",
      rows: 2,
      group: "cta",
    }),
    defineField({
      name: "ctaBlockLabel",
      title: "CTA Block Button Label",
      type: "string",
      group: "cta",
    }),
    defineField({
      name: "ctaBlockHref",
      title: "CTA Block Button Link",
      type: "string",
      group: "cta",
    }),
    defineField({
      name: "metaTitle",
      title: "Meta Title (browser tab)",
      type: "string",
      group: "seo",
      initialValue: "The Circuit | Psychedelic Safari",
    }),
    defineField({
      name: "metaDescription",
      title: "Meta Description",
      type: "text",
      rows: 2,
      group: "seo",
      initialValue:
        "Festivals, retreats, ceremonies, and sacred site walks across the Western Cape. We help you plan around what you already want to attend.",
    }),
  ],
  preview: { prepare: () => ({ title: "The Circuit — Index Page (/the-circuit)" }) },
});
