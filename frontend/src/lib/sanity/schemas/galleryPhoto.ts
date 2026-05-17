import { defineField, defineType } from "sanity";

export const galleryPhotoType = defineType({
  name: "galleryPhoto",
  title: "Gallery Photo",
  type: "document",
  fields: [
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: false },
      validation: (Rule) => Rule.required(),
      description: "Original photo. No cropping. The gallery layout uses native dimensions.",
    }),
    defineField({
      name: "alt",
      title: "Alt Text",
      type: "string",
      validation: (Rule) => Rule.required(),
      description: "Required for accessibility. Describe what's in the photo.",
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
      description: "Shown under the photo in the lightbox. Optional.",
    }),
  ],
  preview: {
    select: {
      title: "alt",
      subtitle: "caption",
      media: "image",
    },
  },
});
