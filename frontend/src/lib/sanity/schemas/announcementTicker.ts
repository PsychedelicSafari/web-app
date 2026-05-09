import { defineField, defineType } from "sanity";

export const announcementTickerType = defineType({
  name: "announcementTicker",
  title: "Announcement Ticker",
  type: "document",
  fields: [
    defineField({
      name: "text",
      title: "Ticker Text",
      type: "string",
      description: "The scrolling text strip at the top of every page. Keep it punchy.",
    }),
  ],
});
