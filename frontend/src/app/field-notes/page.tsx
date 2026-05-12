import type { Metadata } from "next";
import { Suspense } from "react";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { FieldNoteFilters } from "@/components/field-notes/FieldNoteFilters";
import { getAllFieldNotes } from "@/lib/field-notes";
import type { FieldNote } from "@/lib/field-notes";
import { ArtPlate } from "@/components/ArtPlate";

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

function FeaturedFieldNoteCard({ note }: { note: FieldNote }) {
  const seed = note.slug.split("").reduce((a: number, c: string) => a + c.charCodeAt(0), 0);
  return (
    <article
      className="frame-ink shadow-hard-pink"
      style={{ display: "grid", gridTemplateColumns: "1fr 1fr", overflow: "hidden" }}
    >
      <div style={{ aspectRatio: "1", position: "relative" }}>
        <ArtPlate
          seed={seed}
          className="w-full h-full"
          style={{ position: "absolute", inset: 0 }}
        />
      </div>
      <div style={{ padding: "2.5rem" }}>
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
        <h2
          style={{
            fontFamily: "var(--font-editorial)",
            fontWeight: 500,
            fontSize: "1.75rem",
            lineHeight: 1.3,
            marginBottom: "1rem",
          }}
        >
          {note.title}
        </h2>
        {note.subtitle && (
          <p
            style={{
              fontFamily: "var(--font-editorial)",
              fontStyle: "italic",
              fontSize: "1rem",
              lineHeight: 1.6,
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
            fontSize: "0.75rem",
            color: "var(--fg-2)",
            marginBottom: "2rem",
          }}
        >
          {note.readingTime} min read · {note.author.name}
        </p>
        <a href={`/field-notes/${note.slug}`} className="btn btn-primary">
          Read →
        </a>
      </div>
    </article>
  );
}

function FieldNoteCardNew({ note, index }: { note: FieldNote; index: number }) {
  const seed = note.slug.split("").reduce((a: number, c: string) => a + c.charCodeAt(0), 0);
  const shadows = ["shadow-hard-cyan", "shadow-hard-mustard", "shadow-hard-pink"];
  return (
    <article className={`frame-ink ${shadows[index % 3]}`} style={{ overflow: "hidden" }}>
      <div style={{ aspectRatio: "16/9", position: "relative" }}>
        <ArtPlate
          seed={seed}
          className="w-full h-full"
          style={{ position: "absolute", inset: 0 }}
        />
      </div>
      <div style={{ padding: "1.5rem" }}>
        <p
          style={{
            fontFamily: "var(--font-ui)",
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--neon-pink)",
            marginBottom: "0.5rem",
          }}
        >
          {note.category}
        </p>
        <h2
          style={{
            fontFamily: "var(--font-editorial)",
            fontSize: "1.25rem",
            fontWeight: 500,
            marginBottom: "0.5rem",
          }}
        >
          {note.title}
        </h2>
        {note.subtitle && (
          <p
            style={{
              fontSize: "0.875rem",
              color: "var(--fg-2)",
              marginBottom: "1rem",
              lineHeight: 1.5,
            }}
          >
            {note.subtitle}
          </p>
        )}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "var(--font-ui)", fontSize: "0.75rem", color: "var(--fg-2)" }}>
            {note.readingTime} min read
          </span>
          <a
            href={`/field-notes/${note.slug}`}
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
      </div>
    </article>
  );
}

export default async function FieldNotesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;

  const allNotes = getAllFieldNotes();
  const filteredNotes = filterNotes(allNotes, category, q);

  return (
    <>
      <Nav />
      <main>
        <section
          style={{
            background: "var(--vac-ink, #0a0908)",
            color: "var(--vac-cream, #f5f0e8)",
            padding: "6rem 1.25rem 4rem",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E\")",
              opacity: 0.4,
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              maxWidth: "40rem",
              margin: "0 auto",
              textAlign: "center",
              position: "relative",
            }}
          >
            <h1
              style={{
                fontFamily: "var(--font-editorial)",
                fontWeight: 500,
                fontSize: "clamp(3rem,8vw,6rem)",
                lineHeight: 1,
                marginBottom: "1.5rem",
              }}
            >
              Field Notes
            </h1>
            <p
              style={{
                fontFamily: "var(--font-editorial)",
                fontStyle: "italic",
                fontSize: "1.125rem",
                opacity: 0.7,
              }}
            >
              Dispatches from the edge of geography, ceremony, and consciousness.
            </p>
          </div>
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "6px",
              background:
                "linear-gradient(90deg, #ff3e7f 0%, #ff7a2a 20%, #ffc94a 40%, #24e6d0 60%, #3b82f6 80%, #a855f7 100%)",
            }}
          />
        </section>

        {filteredNotes.length > 0 && (
          <section style={{ maxWidth: "72rem", margin: "0 auto", padding: "4rem 1.25rem 2rem" }}>
            <FeaturedFieldNoteCard note={filteredNotes[0]} />
          </section>
        )}

        {filteredNotes.length > 1 && (
          <section style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 1.25rem 5rem" }}>
            <Suspense fallback={null}>
              <FieldNoteFilters />
            </Suspense>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%,22rem),1fr))",
                gap: "2rem",
                marginTop: "2rem",
              }}
            >
              {filteredNotes.slice(1).map((note, i) => (
                <FieldNoteCardNew key={note.id} note={note} index={i} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
