import { defineField, defineType } from "sanity";

export const fieldNotesPageType = defineType({
  name: "fieldNotesPage",
  title: "Field Notes — Index Page (/field-notes)",
  type: "document",
  description: 'Chrome and copy for the index page at "/field-notes".',
  groups: [
    { name: "hero", title: 'Hero — "Dispatches from the edge"', default: true },
    { name: "featured", title: 'Section — "Latest dispatch"' },
    { name: "grid", title: 'Section — "All Dispatches"' },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "eyebrow",
      title: "Hero Eyebrow",
      type: "string",
      group: "hero",
      description: 'Renders as "◆ FIELD NOTES ◆" above the headline.',
      initialValue: "Field Notes",
    }),
    defineField({
      name: "heading",
      title: "Hero Headline",
      type: "string",
      group: "hero",
      initialValue: "Dispatches from the edge.",
    }),
    defineField({
      name: "description",
      title: "Hero Sub-paragraph",
      type: "text",
      rows: 2,
      group: "hero",
      initialValue:
        "We write when we have something to say. No newsletter cadence, no content calendar.",
    }),
    defineField({
      name: "featuredKicker",
      title: '"Latest Dispatch" Kicker Label',
      type: "string",
      group: "featured",
      initialValue: "Latest dispatch",
    }),
    defineField({
      name: "featuredPost",
      title: "Featured Field Note (optional)",
      type: "reference",
      group: "featured",
      to: [{ type: "fieldNote" }],
      description:
        "Pin a specific field note as the featured 'Latest dispatch'. If empty, the most recent published note is used.",
    }),
    defineField({
      name: "posts",
      title: "Field Notes Shown on Index",
      type: "array",
      group: "grid",
      description:
        "Pick which field notes appear in the grid. Drag to reorder. Leave empty to fall back to all published notes sorted by date.",
      of: [{ type: "reference", to: [{ type: "fieldNote" }] }],
    }),
    defineField({
      name: "gridEyebrow",
      title: '"All Dispatches" Eyebrow',
      type: "string",
      group: "grid",
      initialValue: "All Dispatches",
    }),
    defineField({
      name: "gridCountSuffix",
      title: 'Count Suffix (e.g. "issues")',
      type: "string",
      group: "grid",
      description: 'Appears after the post count, e.g. "12 issues"',
      initialValue: "issues",
    }),
    defineField({
      name: "readMoreLabel",
      title: 'Card "Read" Link Label',
      type: "string",
      group: "grid",
      initialValue: "Read →",
    }),
    defineField({
      name: "metaTitle",
      title: "Meta Title (browser tab)",
      type: "string",
      group: "seo",
      initialValue: "Field Notes | Psychedelic Safari",
    }),
    defineField({
      name: "metaDescription",
      title: "Meta Description",
      type: "text",
      rows: 2,
      group: "seo",
      initialValue:
        "Dispatches from the edge. We write when we have something to say. No newsletter cadence, no content calendar.",
    }),
  ],
  preview: { prepare: () => ({ title: "Field Notes — Index Page (/field-notes)" }) },
});
