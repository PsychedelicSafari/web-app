import { defineField, defineType } from "sanity";

export const navSectionType = defineType({
  name: "navSection",
  title: "Site Navigation (Top Bar)",
  type: "document",
  description: "The top navigation bar that appears on every page.",
  groups: [
    { name: "brand", title: "Brand & Wordmark", default: true },
    { name: "links", title: "Nav Links" },
    { name: "cta", title: "Enquire Button" },
  ],
  fields: [
    defineField({
      name: "brandWordPrimary",
      title: "Brand Word (primary)",
      type: "string",
      group: "brand",
      description: 'First word in the wordmark, e.g. "Psychedelic".',
      initialValue: "Psychedelic",
    }),
    defineField({
      name: "brandWordItalic",
      title: "Brand Word (italic accent)",
      type: "string",
      group: "brand",
      description: 'Second word, rendered in italic, e.g. "Safari".',
      initialValue: "Safari",
    }),
    defineField({
      name: "brandAriaLabel",
      title: "Brand Link Accessibility Label",
      type: "string",
      group: "brand",
      initialValue: "Psychedelic Safari home",
    }),
    defineField({
      name: "navLinks",
      title: "Nav Links",
      type: "array",
      group: "links",
      description: "The clickable items in the top nav. Drag to reorder.",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", title: "Label", type: "string" }),
            defineField({
              name: "href",
              title: "Link",
              type: "string",
              description: 'e.g. "/the-circuit" or "/#tours"',
            }),
          ],
          preview: { select: { title: "label", subtitle: "href" } },
        },
      ],
    }),
    defineField({
      name: "ctaLabel",
      title: "Enquire Button Label",
      type: "string",
      group: "cta",
      initialValue: "Enquire",
    }),
    defineField({
      name: "ctaHref",
      title: "Enquire Button Link",
      type: "string",
      group: "cta",
      initialValue: "/#register",
    }),
    defineField({
      name: "mobileMenuLabel",
      title: 'Mobile "Menu +" Button Label',
      type: "string",
      group: "cta",
      initialValue: "Menu +",
    }),
  ],
  preview: { prepare: () => ({ title: "Site Navigation (Top Bar)" }) },
});
