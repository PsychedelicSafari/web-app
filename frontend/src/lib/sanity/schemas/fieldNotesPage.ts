import { defineField, defineType } from "sanity";

export const fieldNotesPageType = defineType({
  name: "fieldNotesPage",
  title: "Field Notes Page",
  type: "document",
  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow Label",
      type: "string",
      description: 'e.g. "Field notes"',
    }),
    defineField({ name: "heading", title: "Page Heading", type: "string" }),
    defineField({ name: "description", title: "Page Description", type: "text", rows: 2 }),
  ],
});
