import { defineField, defineType } from "sanity";

export const territorySectionType = defineType({
  name: "territorySection",
  title: "Territory Section",
  type: "document",
  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow Label",
      type: "string",
      description: 'e.g. "The land"',
    }),
    defineField({ name: "heading", title: "Section Heading", type: "string" }),
    defineField({
      name: "figLabel",
      title: "Fig Label",
      type: "string",
      description: 'e.g. "Fig. 4"',
    }),
    defineField({ name: "italicSubheading", title: "Italic Subheading", type: "string" }),
    defineField({ name: "bodyParagraph1", title: "Body Paragraph 1", type: "text", rows: 3 }),
    defineField({ name: "bodyParagraph2", title: "Body Paragraph 2", type: "text", rows: 3 }),
    defineField({
      name: "baseCampLabel",
      title: "Base Camp Box Label",
      type: "string",
      description: 'e.g. "Base camp"',
    }),
    defineField({ name: "baseCampName", title: "Base Camp Name", type: "string" }),
    defineField({ name: "baseCampAddress", title: "Base Camp Address", type: "string" }),
    defineField({ name: "baseCampLinkLabel", title: "Base Camp Link Label", type: "string" }),
    defineField({ name: "baseCampLinkHref", title: "Base Camp Link URL", type: "string" }),
    defineField({
      name: "mainImage",
      title: "Main Landscape Photo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({ name: "mainImageAlt", title: "Main Photo Alt Text", type: "string" }),
    defineField({
      name: "stats",
      title: "Stats",
      type: "array",
      description: 'The four stat boxes (e.g. "5+ years")',
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "value", title: "Value", type: "string" }),
            defineField({ name: "label", title: "Label", type: "string" }),
          ],
        },
      ],
    }),
  ],
});
