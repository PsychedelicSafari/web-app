import { defineField, defineType } from "sanity";

export const heroSectionType = defineType({
  name: "heroSection",
  title: "Hero Section",
  type: "document",
  fields: [
    defineField({
      name: "badgeLeft",
      title: "Badge — Left",
      type: "string",
      description: 'e.g. "Cape Town"',
    }),
    defineField({
      name: "badgeRight",
      title: "Badge — Right",
      type: "string",
      description: 'e.g. "South Africa"',
    }),
    defineField({
      name: "heroCtaLabel",
      title: "Hero CTA Button Label",
      type: "string",
    }),
    defineField({
      name: "heroCtaHref",
      title: "Hero CTA Link",
      type: "string",
    }),
    defineField({
      name: "heroImage",
      title: "Hero Background Image",
      type: "image",
      options: { hotspot: true },
      description: "Main full-bleed hero background. Upload a wide landscape photo.",
    }),
    defineField({
      name: "subHeroBody",
      title: "Sub-Hero Description",
      type: "text",
      rows: 3,
      description: "The paragraph below the hero — one or two sentences about the offering.",
    }),
    defineField({
      name: "subHeroChips",
      title: "Sub-Hero Chips",
      type: "array",
      of: [{ type: "string" }],
      description: 'Short labels shown as pills (e.g. "Licensed guide", "Screening-first")',
    }),
    defineField({
      name: "subHeroPrimaryCtaLabel",
      title: "Primary CTA Label",
      type: "string",
    }),
    defineField({
      name: "subHeroPrimaryCtaHref",
      title: "Primary CTA Link",
      type: "string",
    }),
    defineField({
      name: "subHeroSecondaryLabel",
      title: "Secondary Link Label",
      type: "string",
    }),
    defineField({
      name: "subHeroSecondaryHref",
      title: "Secondary Link URL",
      type: "string",
    }),
    defineField({
      name: "subHeroImages",
      title: "Sub-Hero Grid Images",
      type: "array",
      description: "Three photos shown in the small grid below the description.",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "image",
              title: "Image",
              type: "image",
              options: { hotspot: true },
            }),
            defineField({ name: "alt", title: "Alt Text", type: "string" }),
          ],
        },
      ],
      validation: (Rule) => Rule.max(3),
    }),
  ],
});
