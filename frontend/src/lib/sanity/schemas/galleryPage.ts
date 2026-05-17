import { defineField, defineType } from "sanity";

export const galleryPageType = defineType({
  name: "galleryPage",
  title: "Gallery Page",
  type: "document",
  groups: [
    { name: "hero", title: "Hero" },
    { name: "intro", title: "Intro Strip" },
    { name: "photos", title: "Photos" },
    { name: "footer", title: "Footer" },
  ],
  fields: [
    defineField({
      name: "heroEyebrow",
      title: "Hero Eyebrow",
      type: "string",
      group: "hero",
    }),
    defineField({
      name: "heroHeadline",
      title: "Hero Headline",
      type: "string",
      group: "hero",
    }),
    defineField({
      name: "heroLead",
      title: "Hero Lead",
      type: "text",
      rows: 3,
      group: "hero",
    }),
    defineField({
      name: "introHeading",
      title: "Intro Heading",
      type: "string",
      group: "intro",
    }),
    defineField({
      name: "introCaption",
      title: "Intro Caption",
      type: "string",
      group: "intro",
    }),
    defineField({
      name: "photos",
      title: "Photos",
      type: "array",
      group: "photos",
      description:
        "Drag to reorder. Photos render top-to-bottom in this order. Add new photos under Photos in the studio sidebar, then link them here.",
      of: [{ type: "reference", to: [{ type: "galleryPhoto" }] }],
    }),
    defineField({
      name: "footnote",
      title: "Footnote",
      type: "text",
      rows: 2,
      group: "footer",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Gallery Page" }),
  },
});
