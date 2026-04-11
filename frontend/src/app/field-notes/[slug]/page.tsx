import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { FieldNoteMarkdown } from "@/components/field-notes/FieldNoteMarkdown";
import { FieldNoteCard } from "@/components/field-notes/FieldNoteCard";
import { getAllFieldNotes, getFieldNoteBySlug } from "@/lib/field-notes";
import { JsonLd } from "@/components/JsonLd";

export async function generateStaticParams() {
  return getAllFieldNotes().map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = getFieldNoteBySlug(slug);

  if (!note) {
    return { title: "Not Found" };
  }

  return {
    title: `${note.seo.title} | Psychedelic Safari`,
    description: note.seo.description,
    keywords: note.seo.keywords,
    openGraph: {
      title: note.seo.title,
      description: note.seo.description,
      images: note.seo.ogImage ? [note.seo.ogImage] : undefined,
      type: "article",
      publishedTime: note.publishedAt,
      authors: [note.author.name],
    },
    twitter: {
      card: "summary_large_image",
      title: note.seo.title,
      description: note.seo.description,
    },
    alternates: {
      canonical: `/field-notes/${note.slug}`,
    },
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
  const note = getFieldNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  const allNotes = getAllFieldNotes();
  const related = allNotes
    .filter((n) => n.id !== note.id && n.category === note.category)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: note.title,
    description: note.seo.description,
    image: note.featuredImage?.url || note.seo.ogImage,
    datePublished: note.publishedAt,
    dateModified: note.updatedAt,
    author: {
      "@type": "Organization",
      name: note.author.name,
    },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

        <article className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
          {/* Breadcrumbs */}
          <nav className="mb-8 flex items-center gap-2 text-xs text-[var(--color-muted)]">
            <Link href="/" className="hover:text-[var(--color-ink)]">
              Home
            </Link>
            <span>/</span>
            <Link href="/field-notes" className="hover:text-[var(--color-ink)]">
              Field Notes
            </Link>
            <span>/</span>
            <span className="text-[var(--color-neon-pink)]">{note.category}</span>
          </nav>

          {/* Header */}
          <header className="mb-10">
            <span className="inline-block rounded-full border border-[var(--color-ink)] bg-[var(--color-cream)] px-3 py-1 text-[0.6rem] font-bold tracking-[0.15em] uppercase">
              {note.category}
            </span>
            <h1 className="font-funk mt-4 text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl">
              {note.title}
            </h1>
            {note.subtitle && (
              <p className="mt-4 text-lg leading-relaxed text-[var(--color-muted)]">
                {note.subtitle}
              </p>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-4 border-b border-[var(--color-ink)]/15 pb-6 text-xs text-[var(--color-muted)]">
              <span>{formatDate(note.publishedAt)}</span>
              <span>·</span>
              <span>{note.readingTime} min read</span>
              <span>·</span>
              <span>{note.author.name}</span>
            </div>
          </header>

          {/* Featured image */}
          {note.featuredImage && (
            <figure className="mb-10">
              <div className="frame-ink relative aspect-[16/10] overflow-hidden">
                <Image
                  src={note.featuredImage.url}
                  alt={note.featuredImage.alt || note.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 768px"
                />
                <div className="memphis-dots pointer-events-none absolute inset-0 opacity-15 mix-blend-overlay" />
              </div>
              {note.featuredImage.caption && (
                <figcaption className="mt-3 text-center text-xs italic text-[var(--color-muted)]">
                  {note.featuredImage.caption}
                </figcaption>
              )}
            </figure>
          )}

          {/* Body */}
          <FieldNoteMarkdown content={note.content} />

          {/* Author card */}
          <div className="mt-12 border-t border-[var(--color-ink)]/15 pt-8">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-vacation-mint)] font-funk text-lg font-bold">
                PS
              </div>
              <div>
                <p className="font-display font-semibold">{note.author.name}</p>
                <p className="text-xs text-[var(--color-muted)]">{note.author.role}</p>
              </div>
            </div>
          </div>
        </article>

        {/* Related notes */}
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
