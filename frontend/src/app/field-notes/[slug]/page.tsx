import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ContactCTA } from "@/components/ContactCTA";
import { FieldNoteMarkdown } from "@/components/field-notes/FieldNoteMarkdown";
import { getAllFieldNotes, getFieldNoteBySlug } from "@/lib/field-notes";
import { ArtPlate } from "@/components/ArtPlate";

export async function generateStaticParams() {
  const localNotes = getAllFieldNotes();
  return localNotes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = getFieldNoteBySlug(slug);

  if (!note) return { title: "Not Found" };

  const seo = note.seo;

  return {
    title: `${seo?.title ?? note.title} | Psychedelic Safari`,
    description: seo?.description ?? "",
    keywords: seo?.keywords,
    openGraph: {
      title: seo?.title ?? note.title,
      description: seo?.description ?? "",
      images: seo?.ogImage ? [seo.ogImage] : undefined,
      type: "article",
      publishedTime: note.publishedAt,
      authors: [note.author?.name ?? "Psychedelic Safari"],
    },
    twitter: {
      card: "summary_large_image",
      title: seo?.title ?? note.title,
      description: seo?.description ?? "",
    },
    alternates: { canonical: `/field-notes/${slug}` },
  };
}

export default async function FieldNotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const note = getFieldNoteBySlug(slug);

  if (!note) notFound();

  const seed = note.slug.split("").reduce((a: number, c: string) => a + c.charCodeAt(0), 0);
  const relatedNotes = getAllFieldNotes()
    .filter((n) => n.slug !== note.slug)
    .slice(0, 3);

  return (
    <>
      <Nav />
      <main>
        <div style={{ position: "relative", height: "42vh", overflow: "hidden" }}>
          <ArtPlate
            seed={seed}
            className="w-full h-full"
            style={{ position: "absolute", inset: 0 }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "60%",
              background: "linear-gradient(to bottom, transparent, var(--bg))",
            }}
          />
        </div>

        <div
          style={{
            maxWidth: "44rem",
            margin: "-6rem auto 0",
            padding: "0 1.25rem",
            position: "relative",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-ui)",
              fontSize: "0.65rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--neon-pink)",
              marginBottom: "1rem",
            }}
          >
            {note.category}
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "clamp(2rem,5vw,3rem)",
              lineHeight: 1.1,
              marginBottom: "1rem",
            }}
          >
            {note.title}
          </h1>
          {note.subtitle && (
            <p
              style={{
                fontFamily: "var(--font-editorial)",
                fontStyle: "italic",
                fontSize: "1.125rem",
                lineHeight: 1.75,
                color: "var(--fg-2)",
                marginBottom: "1.5rem",
              }}
            >
              {note.subtitle}
            </p>
          )}
          <p
            style={{
              fontFamily: "var(--font-ui)",
              fontSize: "0.8rem",
              color: "var(--fg-2)",
              borderBottom: "1px solid currentColor",
              paddingBottom: "1.5rem",
              marginBottom: "2rem",
            }}
          >
            {note.author.name} ·{" "}
            {note.publishedAt
              ? new Date(note.publishedAt).toLocaleDateString("en-ZA", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : ""}{" "}
            · {note.readingTime} min read
          </p>
        </div>

        <div style={{ maxWidth: "44rem", margin: "0 auto", padding: "0 1.25rem 5rem" }}>
          <FieldNoteMarkdown content={note.content} />
        </div>

        {relatedNotes.length > 0 && (
          <section style={{ background: "var(--bg-alt)", padding: "5rem 1.25rem" }}>
            <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
              <p
                style={{
                  fontFamily: "var(--font-ui)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "var(--neon-pink)",
                  marginBottom: "2rem",
                  textAlign: "center",
                }}
              >
                ◆ More field notes ◆
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(min(100%,22rem),1fr))",
                  gap: "1.5rem",
                }}
              >
                {relatedNotes.map((n, i) => {
                  const s = n.slug
                    .split("")
                    .reduce((a: number, c: string) => a + c.charCodeAt(0), 0);
                  return (
                    <article
                      key={n.id}
                      className={`frame-ink ${["shadow-hard-pink", "shadow-hard-cyan", "shadow-hard-mustard"][i % 3]}`}
                      style={{ overflow: "hidden" }}
                    >
                      <div style={{ aspectRatio: "16/9" }}>
                        <ArtPlate seed={s} className="w-full h-full" />
                      </div>
                      <div style={{ padding: "1.5rem" }}>
                        <h3
                          style={{
                            fontFamily: "var(--font-editorial)",
                            fontSize: "1.125rem",
                            fontWeight: 500,
                            marginBottom: "0.75rem",
                          }}
                        >
                          {n.title}
                        </h3>
                        <a
                          href={`/field-notes/${n.slug}`}
                          style={{
                            fontFamily: "var(--font-ui)",
                            fontSize: "0.8rem",
                            fontWeight: 600,
                            color: "var(--neon-pink)",
                            textDecoration: "none",
                          }}
                        >
                          Read →
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
