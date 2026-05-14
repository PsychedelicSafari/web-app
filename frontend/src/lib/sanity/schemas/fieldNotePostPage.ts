import { defineField, defineType } from "sanity";

export const fieldNotePostPageType = defineType({
  name: "fieldNotePostPage",
  title: "Field Notes — Post Detail Layout (/field-notes/[slug])",
  type: "document",
  description:
    "Shared labels and layout that appear on every individual field note page. Edit here once, applies to every post.",
  groups: [
    { name: "header", title: "Article Header" },
    { name: "tldr", title: 'Section — "TL;DR" Block', default: true },
    { name: "related", title: 'Section — "Continue Reading"' },
    { name: "seo", title: "SEO Defaults" },
  ],
  fields: [
    defineField({
      name: "bylineFallbackAuthor",
      title: "Byline Fallback (when post has no author)",
      type: "string",
      group: "header",
      initialValue: "Psychedelic Safari",
    }),
    defineField({
      name: "readingTimeSuffix",
      title: 'Reading-time Suffix (e.g. "min read")',
      type: "string",
      group: "header",
      initialValue: "min read",
    }),
    defineField({
      name: "tldrEyebrow",
      title: "TL;DR Eyebrow",
      type: "string",
      group: "tldr",
      initialValue: "TL;DR",
    }),
    defineField({
      name: "tldrDefaultItems",
      title: "TL;DR Fallback Bullets",
      type: "array",
      group: "tldr",
      description:
        "Used when an individual post doesn't define its own TL;DR list. Keep each bullet short.",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "relatedEyebrow",
      title: '"Continue Reading" Eyebrow',
      type: "string",
      group: "related",
      initialValue: "Continue Reading",
    }),
    defineField({
      name: "relatedReadLabel",
      title: 'Related Card "Read" Link Label',
      type: "string",
      group: "related",
      initialValue: "Read →",
    }),
    defineField({
      name: "metaTitleSuffix",
      title: "Meta Title Suffix",
      type: "string",
      group: "seo",
      description:
        'Appended after the post title in the browser tab, e.g. " | Field Notes | Psychedelic Safari"',
      initialValue: " | Field Notes | Psychedelic Safari",
    }),
  ],
  preview: { prepare: () => ({ title: "Field Notes — Post Detail Layout" }) },
});
