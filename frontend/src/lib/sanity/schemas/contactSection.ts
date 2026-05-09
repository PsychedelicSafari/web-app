import { defineField, defineType } from "sanity";

export const contactSectionType = defineType({
  name: "contactSection",
  title: "Contact Section",
  type: "document",
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow Label", type: "string" }),
    defineField({ name: "heading", title: "Heading", type: "string" }),
    defineField({ name: "body", title: "Body Text", type: "text", rows: 2 }),
    defineField({
      name: "whatsappNumber",
      title: "WhatsApp Number",
      type: "string",
      description: 'International format without +, e.g. "27795236855"',
    }),
    defineField({ name: "whatsappMessage", title: "WhatsApp Pre-fill Message", type: "string" }),
    defineField({ name: "baseCampLabel", title: "Base Camp Box Label", type: "string" }),
    defineField({ name: "baseCampName", title: "Base Camp Name", type: "string" }),
    defineField({ name: "baseCampAddress", title: "Base Camp Address", type: "string" }),
    defineField({ name: "responseTimeText", title: "Response Time Text", type: "string" }),
    defineField({ name: "newsletterHeading", title: "Newsletter Promo Heading", type: "string" }),
    defineField({ name: "newsletterBody", title: "Newsletter Promo Body", type: "string" }),
    defineField({ name: "legalDisclaimer", title: "Legal Disclaimer", type: "text", rows: 3 }),
  ],
});
