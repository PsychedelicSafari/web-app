// Field Notes listing page — ported from pages/FieldNotes/index.html in the Claude Design bundle.
// Server component: fetches from Sanity at build time.
// Layout: fn-hero → FeaturedNote → FieldNotesGrid → Footer

import type { Metadata } from "next";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { FieldNoteArtwork } from "@/components/field-notes/FieldNoteArtwork";
import { client } from "@/lib/sanity/client";
import { fieldNotesQuery, fieldNotesPageQuery } from "@/lib/sanity/queries";

type FieldNotesPageData = {
  eyebrow?: string;
  heading?: string;
  description?: string;
  featuredKicker?: string;
  gridEyebrow?: string;
  gridCountSuffix?: string;
  readMoreLabel?: string;
  metaTitle?: string;
  metaDescription?: string;
  featuredPost?: {
    _id: string;
    title: string;
    subtitle?: string;
    slug: string;
    publishedAt?: string;
    category: string;
    readingTime?: number;
    author?: { name: string; role?: string };
  } | null;
  posts?: SanityFieldNote[];
};

const PAGE_DEFAULTS = {
  eyebrow: "Field Notes",
  heading: "Dispatches from the edge.",
  description:
    "We write when we have something to say. No newsletter cadence, no content calendar.",
  featuredKicker: "Latest dispatch",
  gridEyebrow: "All Dispatches",
  gridCountSuffix: "issues",
  readMoreLabel: "Read →",
  metaTitle: "Field Notes | Psychedelic Safari",
  metaDescription:
    "Dispatches from the edge. We write when we have something to say. No newsletter cadence, no content calendar.",
};

export async function generateMetadata(): Promise<Metadata> {
  const data = await client.fetch<FieldNotesPageData | null>(fieldNotesPageQuery).catch(() => null);
  return {
    title: data?.metaTitle?.trim() || PAGE_DEFAULTS.metaTitle,
    description: data?.metaDescription?.trim() || PAGE_DEFAULTS.metaDescription,
    alternates: { canonical: "/field-notes" },
  };
}

type SanityFieldNote = {
  _id: string;
  title: string;
  subtitle?: string;
  slug: string;
  publishedAt: string;
  category: string;
  tags?: string[];
  readingTime?: number;
  author?: { name: string; role?: string };
  seoDescription?: string;
};

function categoryToTrack(category: string): string {
  const map: Record<string, string> = {
    integration: "Integration",
    territory: "Territory",
    preparation: "Preparation",
    "on-playa": "On-playa",
    festivals: "On-playa",
    "the circuit": "On-playa",
    "sacred-sites": "Territory",
    "plant-medicine": "Integration",
  };
  return map[category.toLowerCase()] ?? "Integration";
}

function trackPillClass(track: string): string {
  const map: Record<string, string> = {
    "On-playa": "fn-pill fn-pill-on-playa",
    Integration: "fn-pill fn-pill-integration",
    Preparation: "fn-pill fn-pill-preparation",
    Territory: "fn-pill fn-pill-territory",
  };
  return map[track] ?? "fn-pill";
}

const fnCss = `
.fn-hero {
  background: var(--vac-ink);
  color: var(--fg-on-dark, #f5f0e8);
  border-bottom: 1px solid var(--line-ink);
  padding: 5rem 1.25rem calc(5rem + 3px);
  position: relative;
  overflow: hidden;
}
.fn-hero::before {
  content: "";
  position: absolute; inset: 0;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.1'/%3E%3C/svg%3E");
  mix-blend-mode: screen;
  opacity: 0.55;
  z-index: 0;
}
.fn-hero-rainbow {
  position: absolute; bottom: 0; left: 0; right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--neon-pink) 0% 25%, #ff7a2a 25% 50%, var(--vac-mustard) 50% 75%, var(--neon-cyan) 75% 100%);
  z-index: 3;
}
.fn-hero-inner {
  max-width: 1184px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}
.fn-hero-h1 {
  margin: 20px 0 0;
  font-family: var(--font-editorial);
  font-weight: 500;
  font-size: clamp(3rem, 7.5vw, 5.75rem);
  line-height: 0.96;
  letter-spacing: -0.025em;
  color: var(--vac-cream);
  max-width: 14ch;
  text-wrap: balance;
}
.fn-hero-sub {
  margin: 26px 0 0;
  font-family: var(--font-editorial);
  font-style: italic;
  font-size: 18px;
  line-height: 1.6;
  color: rgba(245, 242, 233, 0.6);
  max-width: 50ch;
}
.fn-art-plate {
  position: relative;
  overflow: hidden;
  display: block;
  border-bottom: 1px solid var(--line-ink);
  flex-shrink: 0;
  line-height: 0;
}
.fn-art-plate svg,
.fn-art-plate .field-note-artwork-image { display: block; width: 100%; height: auto; }
.fn-art-plate::after {
  content: "";
  position: absolute; inset: 0;
  background: linear-gradient(to bottom, transparent 60%, var(--bg-card, var(--bg)));
  pointer-events: none;
}
.fn-featured-section {
  background: var(--bg);
  border-bottom: 1px solid var(--line-ink);
  padding: 3rem 1.25rem;
}
.fn-featured-inner { max-width: 1184px; margin: 0 auto; }
.fn-featured-kicker {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-ui);
  font-weight: 700;
  font-size: 10px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--neon-pink);
  margin: 0 0 18px;
}
.fn-featured-kicker::before {
  content: "";
  display: block;
  width: 32px;
  height: 1px;
  background: var(--neon-pink);
  flex-shrink: 0;
}
.fn-featured-card {
  background: var(--bg-card, var(--bg));
  border: 1px solid var(--line-ink);
  box-shadow: 6px 6px 0 0 var(--neon-pink);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}
.fn-featured-card:hover { transform: translate(-2px, -2px); box-shadow: 8px 8px 0 0 var(--neon-pink); }
.fn-featured-body {
  padding: 26px 30px 30px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.fn-featured-title {
  margin: 6px 0 0;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.9rem, 4vw, 2.85rem);
  line-height: 1.0;
  letter-spacing: -0.02em;
  color: var(--fg);
  text-wrap: balance;
  transition: color 0.15s;
}
.fn-featured-card:hover .fn-featured-title { color: var(--neon-pink); }
.fn-featured-excerpt {
  margin: 0;
  font-family: var(--font-editorial);
  font-style: italic;
  font-size: 1.0625rem;
  line-height: 1.7;
  color: var(--fg-2);
  max-width: 70ch;
}
.fn-featured-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid var(--line);
  flex-wrap: wrap;
  margin-top: 4px;
}
.fn-featured-foot-left { display: flex; align-items: center; gap: 12px; }
.fn-grid-section {
  background: var(--bg-alt-soft, var(--bg-alt));
  border-bottom: 1px solid var(--line-ink);
  padding: 5rem 1.25rem;
}
.fn-grid-inner {
  max-width: 1184px;
  margin: 0 auto;
  border-left: 2px solid var(--neon-pink);
  padding-left: 36px;
}
@media (max-width: 720px) { .fn-grid-inner { padding-left: 20px; } }
.fn-grid-header { display: flex; align-items: baseline; gap: 20px; }
.fn-grid-count {
  font-family: var(--font-ui);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--fg-3);
}
.fn-grid { columns: 2; column-gap: 28px; margin-top: 3rem; }
@media (max-width: 720px) { .fn-grid { columns: 1; } }
.fn-card {
  break-inside: avoid;
  background: var(--bg-card, var(--bg));
  border: 1px solid var(--line-ink);
  display: flex;
  flex-direction: column;
  gap: 0;
  padding: 0;
  margin-bottom: 28px;
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}
.fn-card:hover { transform: translate(-2px, -2px); }
.fn-card-pink   { box-shadow: 4px 4px 0 0 var(--neon-pink); }
.fn-card-cyan   { box-shadow: 4px 4px 0 0 var(--neon-cyan); }
.fn-card-orange { box-shadow: 4px 4px 0 0 #ff7a2a; }
.fn-card-pink:hover   { box-shadow: 6px 6px 0 0 var(--neon-pink); }
.fn-card-cyan:hover   { box-shadow: 6px 6px 0 0 var(--neon-cyan); }
.fn-card-orange:hover { box-shadow: 6px 6px 0 0 #ff7a2a; }
.fn-card-body { padding: 20px 24px 24px; display: flex; flex-direction: column; gap: 10px; }
.fn-card-issue {
  font-family: var(--font-ui);
  font-weight: 700;
  font-size: 10px;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--fg-3);
  margin: 0;
}
.fn-card-title {
  margin: 2px 0 0;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.175rem;
  line-height: 1.15;
  letter-spacing: -0.01em;
  color: var(--fg);
  transition: color 0.15s;
}
.fn-card:hover .fn-card-title { color: var(--neon-pink); }
.fn-card-date { font-family: var(--font-ui); font-size: 11px; letter-spacing: 0.06em; color: var(--fg-3); margin: 0; }
.fn-card-excerpt { margin: 4px 0 0; font-family: var(--font-editorial); font-size: 0.9375rem; line-height: 1.65; color: var(--fg-2); }
.fn-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 4px;
  padding-top: 14px;
  border-top: 1px solid var(--line);
  flex-wrap: wrap;
}
.fn-pill {
  font-family: var(--font-ui);
  font-weight: 700;
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid var(--line-ink);
  display: inline-block;
}
.fn-pill-integration { background: var(--vac-mint-soft, #c8e6e1); color: var(--vac-ink); }
.fn-pill-on-playa    { background: var(--neon-pink); color: #fff; border-color: var(--vac-ink); }
.fn-pill-preparation { background: var(--vac-mustard-soft, #f5e8b0); color: var(--vac-ink); }
.fn-pill-territory   { background: rgba(126, 184, 214, 0.22); color: var(--vac-ink); }
.fn-card-read {
  font-family: var(--font-ui);
  font-weight: 700;
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--fg-3);
  flex-shrink: 0;
  transition: color 0.15s;
}
.fn-card:hover .fn-card-read,
.fn-featured-card:hover .fn-card-read { color: var(--neon-pink); }
`;

const NOTE_SHADOWS = ["fn-card-pink", "fn-card-cyan", "fn-card-orange"] as const;

function FeaturedNote({
  note,
  artIdx,
  kicker,
  readLabel,
}: {
  note: SanityFieldNote;
  artIdx: number;
  kicker: string;
  readLabel: string;
}) {
  const track = categoryToTrack(note.category);
  return (
    <section className="fn-featured-section" aria-labelledby="fn-featured-title">
      <div className="fn-featured-inner">
        <p className="fn-featured-kicker">{kicker}</p>
        <a
          href={`/field-notes/${note.slug}`}
          className="fn-featured-card"
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <div className="fn-art-plate">
            <FieldNoteArtwork
              slug={note.slug}
              idx={artIdx}
              priority
              sizes="(max-width: 1184px) 100vw, 1184px"
            />
          </div>
          <div className="fn-featured-body">
            <p className="fn-card-issue">{note.category.toUpperCase()}</p>
            <h2 id="fn-featured-title" className="fn-featured-title">
              {note.title}
            </h2>
            {note.subtitle && <p className="fn-featured-excerpt">{note.subtitle}</p>}
            <div className="fn-featured-foot">
              <div className="fn-featured-foot-left">
                <span className={trackPillClass(track)}>{track}</span>
                <span className="fn-card-date">
                  {note.readingTime} min read · {note.author?.name ?? "Psychedelic Safari"}
                </span>
              </div>
              <span className="fn-card-read">{readLabel}</span>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
}

function NoteCard({
  note,
  artIdx,
  shadow,
  readLabel,
}: {
  note: SanityFieldNote;
  artIdx: number;
  shadow: string;
  readLabel: string;
}) {
  const track = categoryToTrack(note.category);
  return (
    <a
      href={`/field-notes/${note.slug}`}
      className={`fn-card ${shadow}`}
      style={{ textDecoration: "none", color: "inherit" }}
      aria-label={note.title}
    >
      <div className="fn-art-plate">
        <FieldNoteArtwork slug={note.slug} idx={artIdx} sizes="(max-width: 720px) 100vw, 50vw" />
      </div>
      <div className="fn-card-body">
        <p className="fn-card-issue">{note.category.toUpperCase()}</p>
        <h3 className="fn-card-title">{note.title}</h3>
        {note.subtitle && <p className="fn-card-excerpt">{note.subtitle}</p>}
        <div className="fn-card-foot">
          <span className={trackPillClass(track)}>{track}</span>
          <span className="fn-card-read">{readLabel}</span>
        </div>
      </div>
    </a>
  );
}

export default async function FieldNotesPage() {
  const [notes, pageData] = await Promise.all([
    client.fetch<SanityFieldNote[]>(fieldNotesQuery).catch(() => []),
    client.fetch<FieldNotesPageData | null>(fieldNotesPageQuery).catch(() => null),
  ]);
  const curated = (pageData?.posts ?? []).filter(
    (n): n is SanityFieldNote => n !== null && n !== undefined,
  );
  const safeNotesAll = (notes ?? []).filter(
    (n): n is SanityFieldNote => n !== null && n !== undefined,
  );
  const curatedIds = new Set(curated.map((note) => note._id));
  const safeNotes = [...curated, ...safeNotesAll.filter((note) => !curatedIds.has(note._id))];

  // Honor the explicit "Featured Field Note" reference if set, else fall back to newest.
  const pinnedFeaturedId = pageData?.featuredPost?._id ?? null;
  const featuredFromRef = pinnedFeaturedId
    ? safeNotes.find((n) => n._id === pinnedFeaturedId)
    : undefined;
  const featured = featuredFromRef ?? safeNotes[0];
  const rest = safeNotes.filter((n) => n._id !== featured?._id);

  const eyebrow = pageData?.eyebrow?.trim() || PAGE_DEFAULTS.eyebrow;
  const heading = pageData?.heading?.trim() || PAGE_DEFAULTS.heading;
  const description = pageData?.description?.trim() || PAGE_DEFAULTS.description;
  const featuredKicker = pageData?.featuredKicker?.trim() || PAGE_DEFAULTS.featuredKicker;
  const gridEyebrow = pageData?.gridEyebrow?.trim() || PAGE_DEFAULTS.gridEyebrow;
  const gridCountSuffix = pageData?.gridCountSuffix?.trim() || PAGE_DEFAULTS.gridCountSuffix;
  const readMoreLabel = pageData?.readMoreLabel?.trim() || PAGE_DEFAULTS.readMoreLabel;

  return (
    <>
      <style>{fnCss}</style>
      <Nav />
      <main>
        {/* Hero */}
        <section className="fn-hero" id="top" aria-labelledby="fn-title">
          <div className="fn-hero-rainbow" aria-hidden="true" />
          <div className="fn-hero-inner">
            <p className="eyebrow" style={{ color: "var(--neon-pink)" }}>
              <span style={{ color: "var(--neon-pink)" }}>◆</span> {eyebrow}{" "}
              <span style={{ color: "var(--neon-pink)" }}>◆</span>
            </p>
            <h1 id="fn-title" className="fn-hero-h1">
              {heading}
            </h1>
            <p className="fn-hero-sub">{description}</p>
          </div>
        </section>

        {/* Featured note */}
        {featured && (
          <FeaturedNote
            note={featured}
            artIdx={0}
            kicker={featuredKicker}
            readLabel={readMoreLabel}
          />
        )}

        {/* All notes grid */}
        {rest.length > 0 && (
          <section className="fn-grid-section" id="notes" aria-labelledby="fn-grid-heading">
            <div className="fn-grid-inner">
              <div className="fn-grid-header">
                <p className="eyebrow" id="fn-grid-heading">
                  <span className="diamond pink">◆</span> {gridEyebrow}{" "}
                  <span className="diamond pink">◆</span>
                </p>
                <span className="fn-grid-count">
                  {safeNotes.length} {gridCountSuffix}
                </span>
              </div>
              <div className="fn-grid" role="list">
                {rest.map((note, i) => (
                  <div key={note._id} role="listitem">
                    <NoteCard
                      note={note}
                      artIdx={i + 1}
                      shadow={NOTE_SHADOWS[(i + 1) % 3]}
                      readLabel={readMoreLabel}
                    />
                  </div>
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
