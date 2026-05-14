// Field Notes article slug page — ported from pages/FieldNotes/article/index.html in the Claude Design bundle.
// Sections: HeroArt → art-header → TL;DR block → art-body → Related notes → Footer

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { PortableTextBlock } from "@portabletext/types";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { client } from "@/lib/sanity/client";
import {
  fieldNoteSlugsQuery,
  fieldNoteBySlugQuery,
  fieldNotesQuery,
  fieldNotePostPageQuery,
} from "@/lib/sanity/queries";
import { FieldNotePortableText } from "@/components/field-notes/FieldNotePortableText";

type SanityNote = {
  _id: string;
  title: string;
  subtitle?: string;
  slug: string;
  publishedAt?: string;
  category: string;
  tags?: string[];
  readingTime?: number;
  author?: { name: string; role?: string };
  body?: PortableTextBlock[];
  tldr?: string[];
  seo?: { title?: string; description?: string };
};

type FieldNotePostPageData = {
  bylineFallbackAuthor?: string;
  readingTimeSuffix?: string;
  tldrEyebrow?: string;
  tldrDefaultItems?: string[];
  relatedEyebrow?: string;
  relatedReadLabel?: string;
  metaTitleSuffix?: string;
};

const LAYOUT_DEFAULTS = {
  bylineFallbackAuthor: "Psychedelic Safari",
  readingTimeSuffix: "min read",
  tldrEyebrow: "TL;DR",
  tldrDefaultItems: [
    "Integration is not processing — it's the slow work of weaving what happened into how you actually live.",
    "The two weeks after are the highest-risk period for difficult re-entry. Protect your schedule deliberately.",
    "An insight that takes thirty seconds to arrive can take three months to become behaviour. This is normal, not stalling.",
    "Most integration happens in the ordinary: the commute, the kitchen, the conversation you've been avoiding.",
  ],
  relatedEyebrow: "Continue Reading",
  relatedReadLabel: "Read →",
  metaTitleSuffix: " | Field Notes | Psychedelic Safari",
};

type SanityNotePreview = {
  _id: string;
  title: string;
  subtitle?: string;
  slug: string;
  category: string;
  readingTime?: number;
  author?: { name: string };
};

// Static params for SSG
export async function generateStaticParams() {
  const slugs = await client.fetch<{ slug: string }[]>(fieldNoteSlugsQuery);
  return (slugs ?? []).filter((s) => s.slug).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [note, layout] = await Promise.all([
    client.fetch<SanityNote | null>(fieldNoteBySlugQuery, { slug }).catch(() => null),
    client.fetch<FieldNotePostPageData | null>(fieldNotePostPageQuery).catch(() => null),
  ]);
  if (!note) return {};
  const suffix = layout?.metaTitleSuffix?.trim() || LAYOUT_DEFAULTS.metaTitleSuffix;
  return {
    title: `${note.title}${suffix}`,
    description: note.subtitle ?? note.seo?.description,
    openGraph: {
      title: note.title,
      description: note.subtitle ?? note.seo?.description,
      type: "article",
    },
    alternates: { canonical: `/field-notes/${note.slug}` },
  };
}

// ── Article hero art — Tankwa Karoo night, integration rings ─────────────────
const STARS = [
  { cx: 82, cy: 38, r: 1.1 },
  { cx: 198, cy: 22, r: 0.8 },
  { cx: 314, cy: 55, r: 1.3 },
  { cx: 445, cy: 30, r: 0.9 },
  { cx: 572, cy: 48, r: 1.0 },
  { cx: 680, cy: 18, r: 0.7 },
  { cx: 790, cy: 44, r: 1.2 },
  { cx: 920, cy: 28, r: 0.9 },
  { cx: 1050, cy: 52, r: 1.1 },
  { cx: 1170, cy: 35, r: 0.8 },
  { cx: 1305, cy: 58, r: 1.0 },
  { cx: 1398, cy: 24, r: 0.7 },
  { cx: 140, cy: 75, r: 0.8 },
  { cx: 268, cy: 90, r: 1.1 },
  { cx: 410, cy: 68, r: 0.9 },
  { cx: 540, cy: 82, r: 0.7 },
  { cx: 660, cy: 72, r: 1.2 },
  { cx: 810, cy: 88, r: 0.8 },
  { cx: 950, cy: 74, r: 1.0 },
  { cx: 1090, cy: 90, r: 0.9 },
  { cx: 1240, cy: 64, r: 1.1 },
  { cx: 1360, cy: 80, r: 0.8 },
  { cx: 58, cy: 108, r: 0.7 },
  { cx: 380, cy: 115, r: 1.0 },
  { cx: 710, cy: 100, r: 0.8 },
  { cx: 1040, cy: 112, r: 0.9 },
  { cx: 1330, cy: 104, r: 0.7 },
  { cx: 230, cy: 130, r: 0.6 },
  { cx: 500, cy: 125, r: 0.9 },
  { cx: 760, cy: 135, r: 0.7 },
  { cx: 1000, cy: 128, r: 1.0 },
  { cx: 1260, cy: 118, r: 0.6 },
  { cx: 160, cy: 155, r: 0.5 },
  { cx: 440, cy: 148, r: 0.7 },
  { cx: 700, cy: 162, r: 0.6 },
];
const RINGS = [30, 68, 118, 184, 268, 372, 500];

function HeroArt() {
  return (
    <svg
      className="art-hero-svg"
      viewBox="0 0 1440 520"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080416" />
          <stop offset="30%" stopColor="#2e0d52" />
          <stop offset="60%" stopColor="#6e1852" />
          <stop offset="80%" stopColor="#b83258" />
          <stop offset="100%" stopColor="#e06040" />
        </linearGradient>
        <radialGradient id="hGlow" cx="50%" cy="68%" r="42%">
          <stop offset="0%" stopColor="#ff7a2a" stopOpacity="0.7" />
          <stop offset="45%" stopColor="#ff3e7f" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#6a2cb5" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hFire" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffc94a" stopOpacity="1" />
          <stop offset="60%" stopColor="#ff7a2a" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ff3e7f" stopOpacity="0" />
        </radialGradient>
        <filter id="hBlur">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>
      <rect width="1440" height="520" fill="url(#hSky)" />
      {STARS.map((s, i) => (
        <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill="#fff" opacity={0.45 + (i % 4) * 0.12} />
      ))}
      <ellipse cx="720" cy="350" rx="580" ry="260" fill="url(#hGlow)" opacity="0.9" />
      <ellipse
        cx="720"
        cy="346"
        rx="160"
        ry="80"
        fill="#ff3e7f"
        opacity="0.12"
        filter="url(#hBlur)"
      />
      {RINGS.map((r, i) => (
        <circle
          key={r}
          cx="720"
          cy="346"
          r={r}
          fill="none"
          stroke={i % 2 === 0 ? "#ff3e7f" : "#24e6d0"}
          strokeWidth={Math.max(0.3, 0.85 - i * 0.1)}
          opacity={Math.max(0.06, 0.42 - i * 0.056)}
        />
      ))}
      <path
        d="M0 348 Q240 340 480 345 Q720 350 960 342 Q1200 336 1440 346 L1440 520 L0 520Z"
        fill="#5c1e10"
      />
      <path
        d="M0 360 Q360 354 720 358 Q1080 362 1440 355 L1440 520 L0 520Z"
        fill="#3e1208"
        opacity="0.8"
      />
      <path d="M604 347 L614 329 L624 347Z" fill="#200a04" opacity="0.9" />
      <path d="M648 348 L655 335 L662 348Z" fill="#200a04" opacity="0.85" />
      <path d="M755 345 L767 326 L779 345Z" fill="#200a04" opacity="0.9" />
      <path d="M794 347 L800 337 L806 347Z" fill="#200a04" opacity="0.8" />
      <path d="M836 346 L844 330 L852 346Z" fill="#200a04" opacity="0.75" />
      <ellipse cx="720" cy="348" rx="36" ry="16" fill="url(#hFire)" opacity="0.95" />
      <circle cx="720" cy="344" r="5.5" fill="#ffc94a" opacity="0.98" />
      <circle cx="720" cy="344" r="2.5" fill="#fff" opacity="0.9" />
    </svg>
  );
}

const PILL_TRACK_MAP: Record<string, string> = {
  "On-playa": "fn-pill fn-pill-on-playa",
  Integration: "fn-pill fn-pill-integration",
  Preparation: "fn-pill fn-pill-preparation",
  Territory: "fn-pill fn-pill-territory",
};

function categoryToTrack(category: string): string {
  const map: Record<string, string> = {
    integration: "Integration",
    territory: "Territory",
    preparation: "Preparation",
    "on-playa": "On-playa",
    festivals: "On-playa",
    "sacred-sites": "Territory",
    "plant-medicine": "Integration",
  };
  return map[category.toLowerCase()] ?? "Integration";
}

const slugCss = `
.art-hero {
  position: relative;
  width: 100%;
  height: 42vh;
  min-height: 280px;
  overflow: hidden;
}
.art-hero-svg { width: 100%; height: 100%; display: block; }
.art-hero-fade {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 38%;
  background: linear-gradient(to bottom, transparent, var(--bg));
  pointer-events: none;
  z-index: 2;
}
.art-header {
  max-width: 720px;
  margin: -72px auto 0;
  padding: 0 1.25rem;
  position: relative;
  z-index: 3;
}
.art-category {
  display: block;
  font-family: var(--font-ui);
  font-weight: 700;
  font-size: 11px;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  color: var(--neon-pink);
  margin: 0 0 16px;
}
.art-h1 {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(3.25rem, 5vw, 4rem);
  line-height: 1.0;
  letter-spacing: -0.025em;
  color: var(--fg);
  margin: 0 0 22px;
  text-wrap: balance;
}
.art-excerpt {
  font-family: var(--font-editorial);
  font-style: italic;
  font-size: 18px;
  line-height: 1.6;
  color: var(--fg-2);
  margin: 0 0 22px;
  max-width: 56ch;
}
.art-byline {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-family: var(--font-ui);
  font-size: 12px;
  letter-spacing: 0.04em;
  color: var(--fg-3);
  padding-bottom: 3rem;
}
.art-byline-author { color: var(--fg-2); font-weight: 600; }
.art-byline-sep { color: var(--neon-pink); font-size: 0.6em; }
.tldr-outer { max-width: 720px; margin: 0 auto; padding: 0 1.25rem 3rem; }
.tldr-block {
  background: var(--bg-alt-soft, var(--bg-alt));
  border: 1px solid var(--line-ink);
  box-shadow: 6px 6px 0 0 var(--neon-cyan);
  padding: 28px 32px;
}
.tldr-eyebrow {
  font-family: var(--font-ui);
  font-weight: 700;
  font-size: 11px;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  color: var(--neon-pink);
  margin: 0 0 18px;
}
.tldr-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 13px; }
.tldr-item { display: flex; gap: 12px; font-family: var(--font-editorial); font-size: 15px; line-height: 1.6; color: var(--fg-2); }
.tldr-diamond { color: var(--neon-cyan); font-size: 0.6em; flex-shrink: 0; padding-top: 6px; }
.art-body {
  max-width: 680px;
  margin: 0 auto;
  padding: 0 1.25rem 5rem;
  font-family: var(--font-editorial);
  font-size: 17px;
  line-height: 1.75;
  color: var(--fg);
}
.art-body .lead-p { font-family: var(--font-editorial); font-style: italic; font-size: 20px; line-height: 1.65; color: var(--fg-2); margin: 0 0 32px; }
.art-body p { margin: 0 0 26px; }
.art-body h2 { font-family: var(--font-display); font-weight: 700; font-size: 28px; line-height: 1.15; letter-spacing: -0.015em; color: var(--fg); margin: 52px 0 20px; }
.art-body h3 { font-family: var(--font-display); font-weight: 600; font-size: 20px; line-height: 1.2; letter-spacing: -0.01em; color: var(--fg); margin: 40px 0 14px; }
.art-body blockquote { border-left: 3px solid var(--neon-pink); margin: 40px 0; padding: 4px 0 4px 28px; }
.art-body blockquote p { font-family: var(--font-editorial); font-style: italic; font-size: 18px; line-height: 1.6; color: var(--fg-2); margin: 0 0 10px; }
.art-body blockquote cite { display: block; font-family: var(--font-ui); font-size: 11px; letter-spacing: 0.06em; color: var(--fg-3); font-style: normal; }
.art-body ul, .art-body ol { list-style: none; padding: 0; margin: 0 0 28px; display: flex; flex-direction: column; gap: 10px; }
.art-body li { display: flex; gap: 12px; line-height: 1.65; }
.art-body li::before { content: "◆"; color: var(--neon-cyan); font-size: 0.6em; flex-shrink: 0; padding-top: 6px; }
.art-body hr { border: none; border-top: 1px solid var(--line-ink); margin: 52px 0; }
.related-section {
  background: var(--bg-alt-soft, var(--bg-alt));
  border-top: 1px solid var(--line-ink);
  border-bottom: 1px solid var(--line-ink);
  padding: 4rem 1.25rem;
}
.related-inner { max-width: 1184px; margin: 0 auto; }
.related-eyebrow { font-family: var(--font-ui); font-weight: 700; font-size: 11px; letter-spacing: 0.32em; text-transform: uppercase; color: var(--fg-3); display: block; margin: 0 0 14px; }
.related-rule { height: 1px; background: var(--line-ink); margin: 0 0 2rem; }
.related-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
@media (max-width: 640px) { .related-grid { grid-template-columns: 1fr; } }
.fn-card {
  background: var(--bg-card, var(--bg));
  border: 1px solid var(--line-ink);
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px 26px;
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.12s ease;
  text-decoration: none;
  color: inherit;
}
.fn-card:hover { transform: translate(-2px, -2px); }
.fn-card-pink   { box-shadow: 4px 4px 0 0 var(--neon-pink); }
.fn-card-cyan   { box-shadow: 4px 4px 0 0 var(--neon-cyan); }
.fn-card-orange { box-shadow: 4px 4px 0 0 #ff7a2a; }
.fn-card-pink:hover   { box-shadow: 6px 6px 0 0 var(--neon-pink); }
.fn-card-cyan:hover   { box-shadow: 6px 6px 0 0 var(--neon-cyan); }
.fn-card-orange:hover { box-shadow: 6px 6px 0 0 #ff7a2a; }
.fn-card-issue { font-family: var(--font-ui); font-weight: 700; font-size: 10px; letter-spacing: 0.3em; text-transform: uppercase; color: var(--fg-3); margin: 0; }
.fn-card-title { margin: 2px 0 0; font-family: var(--font-display); font-weight: 700; font-size: 1.125rem; line-height: 1.15; letter-spacing: -0.01em; color: var(--fg); transition: color 0.15s; }
.fn-card:hover .fn-card-title { color: var(--neon-pink); }
.fn-card-date { font-family: var(--font-ui); font-size: 11px; letter-spacing: 0.06em; color: var(--fg-3); margin: 0; }
.fn-card-excerpt { margin: 4px 0 0; font-family: var(--font-editorial); font-size: 0.9375rem; line-height: 1.65; color: var(--fg-2); }
.fn-card-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 4px; padding-top: 14px; border-top: 1px solid var(--line); flex-wrap: wrap; }
.fn-pill { font-family: var(--font-ui); font-weight: 700; font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase; padding: 3px 10px; border-radius: 999px; border: 1px solid var(--line-ink); display: inline-block; }
.fn-pill-integration { background: var(--vac-mint-soft, #c8e6e1); color: var(--vac-ink); }
.fn-pill-on-playa    { background: var(--neon-pink); color: #fff; border-color: var(--vac-ink); }
.fn-pill-preparation { background: var(--vac-mustard-soft, #f5e8b0); color: var(--vac-ink); }
.fn-pill-territory   { background: rgba(126,184,214,0.22); color: var(--vac-ink); }
.fn-card-read { font-family: var(--font-ui); font-weight: 700; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--fg-3); flex-shrink: 0; transition: color 0.15s; }
.fn-card:hover .fn-card-read { color: var(--neon-pink); }
.fn-signup { background: var(--bg-alt-soft, var(--bg-alt)); border-bottom: 1px solid var(--line-ink); padding: 5rem 1.25rem; }
.fn-signup-inner { max-width: 580px; margin: 0 auto; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 30px; }
.fn-signup-tagline { font-family: var(--font-editorial); font-style: italic; font-size: clamp(1.625rem, 3.2vw, 2.25rem); line-height: 1.25; color: var(--fg); margin: 0; text-wrap: balance; }
.fn-signup-form { display: flex; gap: 10px; width: 100%; flex-wrap: wrap; justify-content: center; }
.fn-signup-form .input { flex: 1; min-width: 220px; font-size: 15px; }
.fn-signup-fine { font-family: var(--font-editorial); font-style: italic; font-size: 13px; color: var(--fg-3); margin: 0; }
.fn-signup-success { display: flex; flex-direction: column; align-items: center; gap: 10px; }
.fn-signup-success-mark { font-size: 28px; color: var(--neon-pink); line-height: 1; }
@media (max-width: 720px) {
  .art-header { margin-top: -48px; }
  .art-h1 { font-size: 2.25rem; }
  .art-excerpt { font-size: 16px; }
  .tldr-block { padding: 22px 20px; }
  .art-body { font-size: 16px; }
}
`;

const NOTE_SHADOWS = ["fn-card-pink", "fn-card-cyan", "fn-card-orange"] as const;

export default async function FieldNotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [note, allNotes, layout] = await Promise.all([
    client.fetch<SanityNote | null>(fieldNoteBySlugQuery, { slug }).catch(() => null),
    client.fetch<SanityNotePreview[]>(fieldNotesQuery).catch(() => []),
    client.fetch<FieldNotePostPageData | null>(fieldNotePostPageQuery).catch(() => null),
  ]);
  if (!note) notFound();

  const relatedNotes = (allNotes ?? []).filter((n) => n.slug !== note.slug).slice(0, 3);

  const bylineFallback =
    layout?.bylineFallbackAuthor?.trim() || LAYOUT_DEFAULTS.bylineFallbackAuthor;
  const readingTimeSuffix = layout?.readingTimeSuffix?.trim() || LAYOUT_DEFAULTS.readingTimeSuffix;
  const tldrEyebrow = layout?.tldrEyebrow?.trim() || LAYOUT_DEFAULTS.tldrEyebrow;
  const tldrItems: string[] = note.tldr?.length
    ? note.tldr
    : layout?.tldrDefaultItems?.length
      ? layout.tldrDefaultItems
      : LAYOUT_DEFAULTS.tldrDefaultItems;
  const relatedEyebrow = layout?.relatedEyebrow?.trim() || LAYOUT_DEFAULTS.relatedEyebrow;
  const relatedReadLabel = layout?.relatedReadLabel?.trim() || LAYOUT_DEFAULTS.relatedReadLabel;

  const publishedDate = note.publishedAt
    ? new Date(note.publishedAt).toLocaleDateString("en-ZA", {
        year: "numeric",
        month: "long",
      })
    : "";

  return (
    <>
      <style>{slugCss}</style>
      <Nav />
      <main id="top">
        {/* 1. Hero art */}
        <div className="art-hero">
          <HeroArt />
          <div className="art-hero-fade" aria-hidden="true" />
        </div>

        {/* 2. Article header */}
        <div className="art-header">
          <span className="art-category">{note.category}</span>
          <h1 className="art-h1">{note.title}</h1>
          {note.subtitle && <p className="art-excerpt">{note.subtitle}</p>}
          <div className="art-byline">
            <span className="art-byline-author">{note.author?.name ?? bylineFallback}</span>
            <span className="art-byline-sep" aria-hidden="true">
              ◆
            </span>
            <span>{publishedDate}</span>
            <span className="art-byline-sep" aria-hidden="true">
              ◆
            </span>
            <span>
              {note.readingTime} {readingTimeSuffix}
            </span>
          </div>
        </div>

        {/* 3. TL;DR block */}
        {tldrItems.length > 0 && (
          <div className="tldr-outer">
            <div className="tldr-block">
              <p className="tldr-eyebrow">{tldrEyebrow}</p>
              <ul className="tldr-list">
                {tldrItems.map((item, i) => (
                  <li key={`tldr-${i}`} className="tldr-item">
                    <span className="tldr-diamond" aria-hidden="true">
                      ◆
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* 4. Article body */}
        <article className="art-body">
          {note.body && note.body.length > 0 ? <FieldNotePortableText body={note.body} /> : null}
        </article>

        {/* 5. Related notes */}
        {relatedNotes.length > 0 && (
          <section className="related-section" aria-labelledby="related-heading">
            <div className="related-inner">
              <span className="related-eyebrow" id="related-heading">
                {relatedEyebrow}
              </span>
              <div className="related-rule" aria-hidden="true" />
              <div className="related-grid">
                {relatedNotes.map((n, i) => {
                  const t = categoryToTrack(n.category);
                  return (
                    <a
                      key={n._id}
                      href={`/field-notes/${n.slug}`}
                      className={`fn-card ${NOTE_SHADOWS[i % 3]}`}
                    >
                      <p className="fn-card-issue">{n.category.toUpperCase()}</p>
                      <h3 className="fn-card-title">{n.title}</h3>
                      {n.subtitle && <p className="fn-card-excerpt">{n.subtitle}</p>}
                      <div className="fn-card-foot">
                        <span className={PILL_TRACK_MAP[t] ?? "fn-pill"}>{t}</span>
                        <span className="fn-card-read">{relatedReadLabel}</span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
