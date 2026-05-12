import type { MetadataRoute } from "next";

import { client } from "@/lib/sanity/client";
import { fieldNoteSlugsQuery, circuitEventSlugsQuery } from "@/lib/sanity/queries";

const BASE_URL = "https://psychedelicsafari.guide";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [noteSlugs, eventSlugs] = await Promise.all([
    client.fetch<{ slug: string }[]>(fieldNoteSlugsQuery),
    client.fetch<{ slug: string }[]>(circuitEventSlugsQuery),
  ]);

  const articleEntries: MetadataRoute.Sitemap = (noteSlugs ?? [])
    .filter((n) => n.slug)
    .map((n) => ({
      url: `${BASE_URL}/field-notes/${n.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  const eventEntries: MetadataRoute.Sitemap = (eventSlugs ?? [])
    .filter((e) => e.slug)
    .map((e) => ({
      url: `${BASE_URL}/the-circuit/${e.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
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
    ...eventEntries,
    ...articleEntries,
  ];
}
