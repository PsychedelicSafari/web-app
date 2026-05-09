import { defineField, defineType } from "sanity";

export const corporateCtaSectionType = defineType({
  name: "corporateCtaSection",
  title: "Corporate CTA Section",
  type: "document",
  fields: [
    defineField({ name: "headline", title: "Headline", type: "string" }),
    defineField({ name: "subheading", title: "Subheading", type: "text", rows: 2 }),
    defineField({
      name: "perks",
      title: "Perks List",
      type: "array",
      of: [{ type: "string" }],
      description: "Bullet points shown on the left side",
    }),
    defineField({
      name: "couponTitle",
      title: "Coupon Title",
      type: "string",
      description: 'e.g. "The Safari Clipper"',
    }),
    defineField({
      name: "couponDiscount",
      title: "Discount Value",
      type: "string",
      description: 'e.g. "30% OFF"',
    }),
    defineField({
      name: "couponDiscountLabel",
      title: "Discount Label",
      type: "string",
      description: 'e.g. "Changing your mind"',
    }),
    defineField({ name: "couponFinePrint", title: "Fine Print", type: "text", rows: 3 }),
    defineField({ name: "cta1Label", title: "CTA 1 Label", type: "string" }),
    defineField({ name: "cta1Href", title: "CTA 1 Link", type: "string" }),
    defineField({ name: "cta2Label", title: "CTA 2 Label", type: "string" }),
    defineField({ name: "cta2Href", title: "CTA 2 Link", type: "string" }),
  ],
});
