import type { Metadata } from "next";
import { Suspense } from "react";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { FieldNoteCard } from "@/components/field-notes/FieldNoteCard";
import { FieldNoteFilters } from "@/components/field-notes/FieldNoteFilters";
import { getAllFieldNotes } from "@/lib/field-notes";
import type { FieldNote } from "@/lib/field-notes";
import { JsonLd } from "@/components/JsonLd";
import { client } from "@/lib/sanity/client";
import { fieldNotesPageQuery, fieldNotesQuery } from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/image";
import type { SanityImageSource } from "@sanity/image-url";

export const metadata: Metadata = {
  title: "Field Notes | Psychedelic Safari",
  description:
    "Dispatches from the intersection of geography, ceremony, and consciousness. Written by people who've actually been there.",
  keywords: [
    "psychedelic tourism articles",
    "plant medicine South Africa",
    "integration guides",
    "sacred sites Cape Town",
    "wellness travel writing",
    "conscious festival guides",
  ],
  openGraph: {
    title: "Field Notes | Psychedelic Safari",
    description: "Dispatches from the intersection of geography, ceremony, and consciousness.",
    url: "/field-notes",
    type: "website",
  },
  alternates: {
    canonical: "/field-notes",
  },
};

function filterNotes(
  notes: FieldNote[],
  category: string | undefined,
  query: string | undefined,
): FieldNote[] {
  let filtered = notes;

  if (category && category !== "all") {
    filtered = filtered.filter((n) => n.category === category);
  }

  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.seo.description.toLowerCase().includes(q) ||
        n.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }

  return filtered;
}

function sanityToFieldNote(s: {
  _id: string;
  title: string;
  subtitle?: string | null;
  slug: string;
  publishedAt?: string | null;
  category?: string | null;
  tags?: string[] | null;
  readingTime?: number | null;
  author?: { name?: string | null; role?: string | null } | null;
  featuredImage?: {
    image?: { asset?: unknown } | null;
    alt?: string | null;
    caption?: string | null;
  } | null;
  seoDescription?: string | null;
}): FieldNote {
  return {
    id: s._id,
    slug: s.slug,
    publishedAt: s.publishedAt ?? "",
    updatedAt: s.publishedAt ?? "",
    status: "published",
    title: s.title,
    subtitle: s.subtitle ?? undefined,
    category: s.category ?? "",
    tags: s.tags ?? [],
    readingTime: s.readingTime ?? 5,
    author: {
      name: s.author?.name ?? "Psychedelic Safari",
      role: s.author?.role ?? "Field Research",
    },
    content: "",
    featuredImage: s.featuredImage?.image?.asset
      ? {
          url: urlFor(s.featuredImage.image as SanityImageSource)
            .width(800)
            .url(),
          alt: s.featuredImage.alt ?? undefined,
          caption: s.featuredImage.caption ?? undefined,
        }
      : undefined,
    seo: { title: s.title, description: s.seoDescription ?? "", keywords: s.tags ?? [] },
  };
}

export default async function FieldNotesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;

  const [pageData, sanityNotes] = await Promise.all([
    client.fetch(fieldNotesPageQuery).catch(() => null),
    client.fetch(fieldNotesQuery).catch(() => null),
  ]);

  const allNotes: FieldNote[] = sanityNotes?.length
    ? sanityNotes.map(sanityToFieldNote)
    : getAllFieldNotes();

  const filteredNotes = filterNotes(allNotes, category, q);

  const eyebrow = pageData?.eyebrow ?? "Field notes";
  const heading = pageData?.heading ?? "Field Notes";
  const description =
    pageData?.description ??
    "Dispatches from the intersection of geography, ceremony, and consciousness. Written by people who've actually been there.";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Field Notes: Psychedelic Safari",
    description: "Dispatches from the intersection of geography, ceremony, and consciousness.",
    numberOfItems: allNotes.length,
    itemListElement: allNotes.map((note, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Article",
        headline: note.title,
        description: note.seo.description,
        datePublished: note.publishedAt,
        author: { "@type": "Organization", name: note.author.name },
        url: `https://psychedelicsafari.guide/field-notes/${note.slug}`,
      },
    })),
  };

  return (
    <>
      <Nav />
      <main className="min-h-screen bg-[var(--color-cream)] px-5 py-16 text-[var(--color-ink)] md:px-8 md:py-24">
        <JsonLd data={jsonLd} />

        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center md:mb-20">
            <p className="font-funk text-[0.65rem] font-bold tracking-[0.35em] text-[var(--color-neon-pink)] uppercase">
              <span className="text-[var(--color-neon-cyan)]">&#9670;</span> {eyebrow}{" "}
              <span className="text-[var(--color-neon-cyan)]">&#9670;</span>
            </p>
            <h1 className="font-funk mt-4 text-3xl font-extrabold tracking-tight md:text-5xl">
              {heading}
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[var(--color-muted)]">
              {description}
            </p>
          </div>

          <Suspense fallback={null}>
            <FieldNoteFilters />
          </Suspense>

          {filteredNotes.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredNotes.map((note) => (
                <FieldNoteCard key={note.id} note={note} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <p className="text-lg text-[var(--color-muted)]">
                No field notes match your search. Try a different filter or keyword.
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
