import { defineField, defineType } from "sanity";

export const footerSectionType = defineType({
  name: "footerSection",
  title: "Site Footer",
  type: "document",
  description: "The footer that appears on every page.",
  groups: [
    { name: "brand", title: "Brand Block", default: true },
    { name: "explore", title: "Explore Links" },
    { name: "contact", title: "Reach Us" },
    { name: "signup", title: "Trip Notes (Email Signup)" },
    { name: "legal", title: "Copyright & Disclaimer" },
  ],
  fields: [
    // Brand block
    defineField({
      name: "brandWordPrimary",
      title: "Wordmark (primary)",
      type: "string",
      group: "brand",
      initialValue: "Psychedelic",
    }),
    defineField({
      name: "brandWordItalic",
      title: "Wordmark (italic accent)",
      type: "string",
      group: "brand",
      initialValue: "Safari",
    }),
    defineField({
      name: "locationCaption",
      title: "Location Caption",
      type: "string",
      group: "brand",
      description: 'e.g. "Cape Town · South Africa"',
      initialValue: "Cape Town · South Africa",
    }),
    defineField({
      name: "blurb",
      title: "Footer Blurb",
      type: "text",
      rows: 3,
      group: "brand",
      initialValue:
        "Curated guide network for psychedelic wellness, festivals, and sacred sites. Base camp: Panorama Guest House, Newlands Forest.",
    }),

    // Explore
    defineField({
      name: "exploreLabel",
      title: "Explore Column Heading",
      type: "string",
      group: "explore",
      initialValue: "Explore",
    }),
    defineField({
      name: "exploreLinks",
      title: "Explore Links",
      type: "array",
      group: "explore",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", title: "Label", type: "string" }),
            defineField({ name: "href", title: "Link", type: "string" }),
          ],
          preview: { select: { title: "label", subtitle: "href" } },
        },
      ],
    }),

    // Contact
    defineField({
      name: "contactLabel",
      title: "Contact Column Heading",
      type: "string",
      group: "contact",
      initialValue: "Reach us",
    }),
    defineField({
      name: "whatsappLabel",
      title: "WhatsApp Display Label",
      type: "string",
      group: "contact",
      initialValue: "WhatsApp · +27 79 523 6855",
    }),
    defineField({
      name: "whatsappHref",
      title: "WhatsApp Link (wa.me URL)",
      type: "url",
      group: "contact",
      initialValue: "https://wa.me/27795236855",
    }),
    defineField({
      name: "email",
      title: "Contact Email",
      description:
        "Optional. Leave empty and the footer drops the email line entirely, which is what we want unless there is a mailbox someone actually reads. Enquiries come through the form on the homepage.",
      type: "string",
      group: "contact",
    }),
    defineField({
      name: "addressHref",
      title: "Address Link",
      type: "url",
      group: "contact",
      initialValue: "https://www.panoramaguesthouse.com/",
    }),
    defineField({
      name: "addressLine1",
      title: "Address Line 1",
      type: "string",
      group: "contact",
      initialValue: "10 Orchard Heights, Newlands",
    }),
    defineField({
      name: "addressLine2",
      title: "Address Line 2",
      type: "string",
      group: "contact",
      initialValue: "Cape Town, ZA",
    }),
    defineField({
      name: "instagramHref",
      title: "Instagram URL",
      type: "url",
      group: "contact",
    }),
    defineField({
      name: "websiteHref",
      title: "Website URL",
      type: "url",
      group: "contact",
    }),

    // Signup
    defineField({
      name: "signupLabel",
      title: "Signup Column Heading",
      type: "string",
      group: "signup",
      initialValue: "Trip notes",
    }),
    defineField({
      name: "signupBlurb",
      title: "Signup Blurb",
      type: "text",
      rows: 2,
      group: "signup",
      initialValue:
        "Quarterly dispatches. No automated newsletter — we send one when we have something to say.",
    }),
    defineField({
      name: "signupPlaceholder",
      title: "Email Input Placeholder",
      type: "string",
      group: "signup",
      initialValue: "you@email.com",
    }),
    defineField({
      name: "signupButtonLabel",
      title: "Subscribe Button Label",
      type: "string",
      group: "signup",
      initialValue: "Subscribe",
    }),
    defineField({
      name: "signupSuccessMessage",
      title: "Success Message",
      type: "string",
      group: "signup",
      initialValue: "You're on the list. We'll be in touch.",
    }),
    defineField({
      name: "signupFootnote",
      title: "Signup Footnote",
      type: "string",
      group: "signup",
      initialValue:
        "No egos were harmed in the making of this website. A few were gently dissolved.",
    }),

    // Legal
    defineField({
      name: "copyrightTemplate",
      title: "Copyright Template",
      type: "string",
      group: "legal",
      description: "Use {{year}} where the current year should appear.",
      initialValue: "© {{year}} Psychedelic Safari · All rights reserved.",
    }),
    defineField({
      name: "disclaimer",
      title: "Legal Disclaimer",
      type: "text",
      rows: 3,
      group: "legal",
      initialValue:
        "This website does not provide medical advice. Psychedelic experiences carry real risks. Always consult a qualified healthcare professional. Screening is mandatory for facilitated experiences we help arrange.",
    }),
  ],
  preview: { prepare: () => ({ title: "Site Footer" }) },
});
