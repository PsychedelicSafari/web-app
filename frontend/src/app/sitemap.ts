import type { MetadataRoute } from "next";

import { client } from "@/lib/sanity/client";
import { fieldNoteSlugsQuery, circuitEventSlugsQuery } from "@/lib/sanity/queries";

const BASE_URL = "https://psychedelicsafari.guide";

function abs(path: string): string {
  return path === "/" ? BASE_URL : `${BASE_URL}${path}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const [noteSlugs, eventSlugs] = await Promise.all([
    client.fetch<{ slug: string }[]>(fieldNoteSlugsQuery).catch(() => []),
    client.fetch<{ slug: string }[]>(circuitEventSlugsQuery).catch(() => []),
  ]);

  // Static routes. Keep each path as a literal string passed to abs(). The
  // check-sitemap-coverage.ts CI script greps for each route as a quoted literal.
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: abs("/"), lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: abs("/the-circuit"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: abs("/field-notes"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: abs("/about"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: abs("/gallery"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];

  const eventEntries: MetadataRoute.Sitemap = (eventSlugs ?? [])
    .filter((e) => e.slug)
    .map((e) => ({
      url: abs(`/the-circuit/${e.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));

  const articleEntries: MetadataRoute.Sitemap = (noteSlugs ?? [])
    .filter((n) => n.slug)
    .map((n) => ({
      url: abs(`/field-notes/${n.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  return [...staticRoutes, ...eventEntries, ...articleEntries];
}
