import { defineField, defineType } from "sanity";

export const experiencePillarsSectionType = defineType({
  name: "experiencePillarsSection",
  title: "Experience Pillars Section",
  type: "document",
  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow Label",
      type: "string",
      description: 'e.g. "The work"',
    }),
    defineField({ name: "heading", title: "Section Heading", type: "string" }),
    defineField({
      name: "pillars",
      title: "Pillars",
      type: "array",
      description: "The three experience pillars shown alternating left/right.",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "fig",
              title: "Fig Label",
              type: "string",
              description: 'e.g. "Fig. 1"',
            }),
            defineField({ name: "caption", title: "Image Caption", type: "string" }),
            defineField({
              name: "label",
              title: "Pill Label",
              type: "string",
              description: 'e.g. "Forest walks"',
            }),
            defineField({ name: "headline", title: "Headline", type: "string" }),
            defineField({ name: "body", title: "Body Text", type: "text", rows: 3 }),
            defineField({
              name: "tag",
              title: "Tag Badge",
              type: "string",
              description: 'e.g. "Licensed guide"',
            }),
            defineField({
              name: "image",
              title: "Pillar Image",
              type: "image",
              options: { hotspot: true },
            }),
            defineField({ name: "imageAlt", title: "Image Alt Text", type: "string" }),
          ],
        },
      ],
      validation: (Rule) => Rule.max(3),
    }),
  ],
});
