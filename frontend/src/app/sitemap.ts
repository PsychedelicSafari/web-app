import type { MetadataRoute } from "next";

import { getAllFieldNotes } from "@/lib/field-notes";

const BASE_URL = "https://psychedelicsafari.guide";

export default function sitemap(): MetadataRoute.Sitemap {
  const fieldNotes = getAllFieldNotes();

  const articleEntries: MetadataRoute.Sitemap = fieldNotes.map((note) => ({
    url: `${BASE_URL}/field-notes/${note.slug}`,
    lastModified: new Date(note.updatedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/the-circuit`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/field-notes`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...articleEntries,
  ];
}
