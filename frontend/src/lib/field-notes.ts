export interface FieldNoteSEO {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
}

export interface FieldNoteAuthor {
  name: string;
  role: string;
}

export interface FieldNoteFeaturedImage {
  url: string;
  alt?: string;
  caption?: string;
  credit?: string;
  creditUrl?: string;
}

export interface FieldNote {
  id: string;
  slug: string;
  publishedAt: string;
  updatedAt: string;
  status: "draft" | "published";
  seo: FieldNoteSEO;
  title: string;
  subtitle?: string;
  author: FieldNoteAuthor;
  category: string;
  tags: string[];
  readingTime: number;
  content: string;
  featuredImage?: FieldNoteFeaturedImage;
}

import articleSacredSites from "@/content/field-notes/sacred-sites-table-mountain.json";
import articleSpiritfest from "@/content/field-notes/spiritfest-cederberg-healing.json";
import articleIntegration from "@/content/field-notes/what-integration-actually-looks-like.json";

const fieldNotes: FieldNote[] = [
  articleSacredSites as FieldNote,
  articleSpiritfest as FieldNote,
  articleIntegration as FieldNote,
];

export function getAllFieldNotes(): FieldNote[] {
  return fieldNotes.filter((n) => n.status === "published");
}

export function getFieldNoteBySlug(slug: string): FieldNote | undefined {
  return fieldNotes.find((n) => n.slug === slug);
}

export const FIELD_NOTE_CATEGORIES = [
  { value: "The Circuit", label: "The Circuit" },
  { value: "Forest Medicine", label: "Forest Medicine" },
  { value: "Sacred Sites", label: "Sacred Sites" },
  { value: "Integration", label: "Integration" },
  { value: "Safety First", label: "Safety First" },
];
