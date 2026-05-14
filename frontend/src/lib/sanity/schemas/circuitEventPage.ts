import { defineField, defineType } from "sanity";

export const circuitEventPageType = defineType({
  name: "circuitEventPage",
  title: "The Circuit — Event Detail Layout (/the-circuit/[event])",
  type: "document",
  description:
    "Shared labels and layout that appear on every individual event page. Edit here once, applies to every event.",
  groups: [
    { name: "hero", title: "Event Header" },
    { name: "included", title: 'Section — "What\'s included"', default: true },
    { name: "cta", title: 'Section — "Plan this with us"' },
    { name: "related", title: 'Section — "Also on the circuit"' },
    { name: "seo", title: "SEO Defaults" },
  ],
  fields: [
    defineField({
      name: "backLinkLabel",
      title: "Back Link Label",
      type: "string",
      group: "hero",
      description: 'e.g. "← The Circuit"',
      initialValue: "← The Circuit",
    }),
    defineField({
      name: "inclusionHeading",
      title: '"What\'s included" Heading',
      type: "string",
      group: "included",
      initialValue: "What's included",
    }),
    defineField({
      name: "inclusionDefaults",
      title: "Inclusion Items (defaults if event has none)",
      type: "array",
      group: "included",
      description: "Fallback inclusions shown when an individual event doesn't override them.",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", title: "Label", type: "string" }),
            defineField({
              name: "description",
              title: "Description",
              type: "text",
              rows: 3,
            }),
          ],
          preview: { select: { title: "label", subtitle: "description" } },
        },
      ],
    }),
    defineField({
      name: "ctaEyebrow",
      title: "CTA Eyebrow",
      type: "string",
      group: "cta",
      initialValue: "Plan this with us",
    }),
    defineField({
      name: "ctaHeading",
      title: "CTA Heading",
      type: "string",
      group: "cta",
      initialValue: "Book your place on the circuit",
    }),
    defineField({
      name: "ctaSub",
      title: "CTA Subhead",
      type: "text",
      rows: 2,
      group: "cta",
      initialValue:
        "Screening is the first step. Send an enquiry and we'll follow up within 24 hours — WhatsApp preferred.",
    }),
    defineField({
      name: "ctaPrimaryLabel",
      title: "Primary Button Label",
      type: "string",
      group: "cta",
      initialValue: "Send enquiry",
    }),
    defineField({
      name: "ctaPrimaryHref",
      title: "Primary Button Link",
      type: "string",
      group: "cta",
      initialValue: "mailto:kshetra@psychedelicsafari.guide",
    }),
    defineField({
      name: "ctaWhatsappLabel",
      title: "WhatsApp Button Label",
      type: "string",
      group: "cta",
      initialValue: "Plan on WhatsApp",
    }),
    defineField({
      name: "ctaWhatsappHref",
      title: "WhatsApp Button Link",
      type: "url",
      group: "cta",
      initialValue: "https://wa.me/27795236855",
    }),
    defineField({
      name: "relatedHeading",
      title: '"Also on the circuit" Heading',
      type: "string",
      group: "related",
      initialValue: "Also on the circuit.",
    }),
    defineField({
      name: "metaTitleSuffix",
      title: "Meta Title Suffix",
      type: "string",
      group: "seo",
      description:
        'Appended after the event name in the browser tab, e.g. " | The Circuit | Psychedelic Safari"',
      initialValue: " | The Circuit | Psychedelic Safari",
    }),
  ],
  preview: { prepare: () => ({ title: "The Circuit — Event Detail Layout" }) },
});
