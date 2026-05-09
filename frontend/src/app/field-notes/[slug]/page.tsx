import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { FieldNoteMarkdown } from "@/components/field-notes/FieldNoteMarkdown";
import { FieldNotePortableText } from "@/components/field-notes/FieldNotePortableText";
import { FieldNoteCard } from "@/components/field-notes/FieldNoteCard";
import { getAllFieldNotes, getFieldNoteBySlug } from "@/lib/field-notes";
import { JsonLd } from "@/components/JsonLd";
import { client } from "@/lib/sanity/client";
import { fieldNoteBySlugQuery, fieldNoteSlugsQuery } from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/image";
import type { SanityImageSource } from "@sanity/image-url";
import type { TypedObject } from "@portabletext/types";

export async function generateStaticParams() {
  const [sanitySlugs, localNotes] = await Promise.all([
    client.fetch(fieldNoteSlugsQuery).catch(() => []),
    Promise.resolve(getAllFieldNotes()),
  ]);

  const slugSet = new Set<string>();
  (sanitySlugs as { slug: string }[]).forEach((s) => slugSet.add(s.slug));
  localNotes.forEach((n: { slug: string }) => slugSet.add(n.slug));

  return Array.from(slugSet).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const sanityNote = await client.fetch(fieldNoteBySlugQuery, { slug }).catch(() => null);
  const note = sanityNote ?? getFieldNoteBySlug(slug);

  if (!note) return { title: "Not Found" };

  const seo =
    sanityNote?.seo ??
    (
      note as {
        seo?: { title?: string; description?: string; keywords?: string[]; ogImage?: string };
      }
    ).seo;

  return {
    title: `${seo?.title ?? note.title} | Psychedelic Safari`,
    description: seo?.description ?? "",
    keywords: seo?.keywords,
    openGraph: {
      title: seo?.title ?? note.title,
      description: seo?.description ?? "",
      images: seo?.ogImage ? [seo.ogImage] : undefined,
      type: "article",
      publishedTime: sanityNote?.publishedAt ?? (note as { publishedAt?: string }).publishedAt,
      authors: [
        sanityNote?.author?.name ??
          (note as { author?: { name?: string } }).author?.name ??
          "Psychedelic Safari",
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo?.title ?? note.title,
      description: seo?.description ?? "",
    },
    alternates: { canonical: `/field-notes/${slug}` },
  };
}

function formatDate(dateStr: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(dateStr));
}

export default async function FieldNotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const sanityNote = await client.fetch(fieldNoteBySlugQuery, { slug }).catch(() => null);
  const localNote = getFieldNoteBySlug(slug);

  if (!sanityNote && !localNote) notFound();

  const isSanity = !!sanityNote;
  const title = sanityNote?.title ?? localNote?.title ?? "";
  const subtitle = sanityNote?.subtitle ?? localNote?.subtitle;
  const publishedAt = sanityNote?.publishedAt ?? localNote?.publishedAt ?? "";
  const readingTime = sanityNote?.readingTime ?? localNote?.readingTime ?? 5;
  const authorName = sanityNote?.author?.name ?? localNote?.author?.name ?? "Psychedelic Safari";
  const authorRole = sanityNote?.author?.role ?? localNote?.author?.role ?? "Field Research";
  const category = sanityNote?.category ?? localNote?.category ?? "";

  const hasSanityFeaturedImg = isSanity && sanityNote?.featuredImage?.image?.asset;
  const featuredImgSrc = hasSanityFeaturedImg
    ? urlFor(sanityNote!.featuredImage!.image as SanityImageSource)
        .width(1200)
        .url()
    : localNote?.featuredImage?.url;
  const featuredImgAlt =
    (isSanity ? sanityNote?.featuredImage?.alt : localNote?.featuredImage?.alt) ?? title;
  const featuredImgCaption = isSanity
    ? sanityNote?.featuredImage?.caption
    : localNote?.featuredImage?.caption;

  const allLocalNotes = getAllFieldNotes();
  const related = allLocalNotes
    .filter((n) => n.slug !== slug && n.category === category)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    datePublished: publishedAt,
    author: { "@type": "Organization", name: authorName },
    publisher: {
      "@type": "Organization",
      name: "Psychedelic Safari",
      url: "https://psychedelicsafari.guide",
    },
  };

  return (
    <>
      <Nav />
      <main className="min-h-screen bg-[var(--color-cream)] text-[var(--color-ink)]">
        <JsonLd data={jsonLd} />

        <article className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
          <nav className="mb-8 flex items-center gap-2 text-xs text-[var(--color-muted)]">
            <Link href="/" className="hover:text-[var(--color-ink)]">
              Home
            </Link>
            <span>/</span>
            <Link href="/field-notes" className="hover:text-[var(--color-ink)]">
              Field Notes
            </Link>
            <span>/</span>
            <span className="text-[var(--color-neon-pink)]">{category}</span>
          </nav>

          <header className="mb-10">
            <span className="inline-block rounded-full border border-[var(--color-ink)] bg-[var(--color-cream)] px-3 py-1 text-[0.6rem] font-bold tracking-[0.15em] uppercase">
              {category}
            </span>
            <h1 className="font-funk mt-4 text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-4 text-lg leading-relaxed text-[var(--color-muted)]">{subtitle}</p>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-4 border-b border-[var(--color-ink)]/15 pb-6 text-xs text-[var(--color-muted)]">
              <span>{formatDate(publishedAt)}</span>
              <span>·</span>
              <span>{readingTime} min read</span>
              <span>·</span>
              <span>{authorName}</span>
            </div>
          </header>

          {featuredImgSrc && (
            <figure className="mb-10">
              <div className="frame-ink relative aspect-[16/10] overflow-hidden">
                <Image
                  src={featuredImgSrc}
                  alt={featuredImgAlt}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 768px"
                />
                <div className="memphis-dots pointer-events-none absolute inset-0 opacity-15 mix-blend-overlay" />
              </div>
              {featuredImgCaption && (
                <figcaption className="mt-3 text-center text-xs italic text-[var(--color-muted)]">
                  {featuredImgCaption}
                </figcaption>
              )}
            </figure>
          )}

          {isSanity && sanityNote?.body ? (
            <FieldNotePortableText content={sanityNote.body as TypedObject[]} />
          ) : localNote?.content ? (
            <FieldNoteMarkdown content={localNote.content} />
          ) : null}

          <div className="mt-12 border-t border-[var(--color-ink)]/15 pt-8">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-vacation-mint)] font-funk text-lg font-bold">
                PS
              </div>
              <div>
                <p className="font-display font-semibold">{authorName}</p>
                <p className="text-xs text-[var(--color-muted)]">{authorRole}</p>
              </div>
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section className="border-t border-[var(--color-ink)]/15 px-5 py-16 md:px-8">
            <div className="mx-auto max-w-6xl">
              <h2 className="font-funk mb-8 text-center text-xl font-bold">More field notes</h2>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {related.map((r) => (
                  <FieldNoteCard key={r.id} note={r} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
