import { defineField, defineType } from "sanity";

export const testimonialSectionType = defineType({
  name: "testimonialSection",
  title: "Testimonials Section",
  type: "document",
  fields: [
    defineField({
      name: "headerText",
      title: "Header Strip Text",
      type: "string",
      description: 'e.g. "Words of wisdom from grounded travellers"',
    }),
    defineField({
      name: "footerNote",
      title: "Footer Note",
      type: "string",
      description: 'e.g. "Not paid endorsements. We take the work seriously."',
    }),
  ],
});

export const testimonialType = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({
      name: "text",
      title: "Quote Text",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "label",
      title: "Attribution Label",
      type: "string",
      description: 'e.g. "Integration-first" or the author name',
    }),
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
