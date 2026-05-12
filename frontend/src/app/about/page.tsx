import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { client } from "@/lib/sanity/client";
import { urlFor } from "@/lib/sanity/image";
import { aboutPageQuery } from "@/lib/sanity/queries";
import type { SanityImageSource } from "@sanity/image-url";

export const metadata: Metadata = {
  title: "About — Psychedelic Safari",
  description:
    "Two people. One mountain. Kshetra Govindasamy and David Fox-Powell on the ground in Cape Town.",
};

// Revalidate every hour so edits in Sanity go live quickly without a redeploy
export const revalidate = 3600;

interface ValueItem {
  _key: string;
  eyebrow?: string | null;
  heading?: string | null;
  body?: string | null;
}

interface AboutPageData {
  heroEyebrow?: string | null;
  heroH1?: string | null;
  heroLead?: string | null;
  kshetraPhoto?: SanityImageSource | null;
  kshetraPhotoAlt?: string | null;
  kshetraEyebrow?: string | null;
  kshetraName?: string | null;
  kshetraSubtitle?: string | null;
  kshetraBio?: string[] | null;
  kshetraPullquote?: string | null;
  kshetraChips?: string[] | null;
  davidPhoto?: SanityImageSource | null;
  davidPhotoAlt?: string | null;
  davidEyebrow?: string | null;
  davidName?: string | null;
  davidBio?: string[] | null;
  values?: ValueItem[] | null;
  ctaHeading?: string | null;
  ctaBody?: string | null;
  ctaButtonLabel?: string | null;
  ctaWhatsappNumber?: string | null;
}

// ── Static fallbacks (match current hardcoded content) ───────────────────────
// Using `as const` so all values infer as literal strings, not string|null
const DEFAULTS = {
  heroEyebrow: "◆ WHO WE ARE ◆",
  heroH1: "Two people.\nOne mountain.",
  heroLead:
    "Psychedelic Safari is a two-person practice. Kshetra holds the mountain. David holds the infrastructure. Together we hold the container.",
  kshetraPhoto: null,
  kshetraPhotoAlt: "Kshetra Govindasamy in the fynbos on Table Mountain",
  kshetraEyebrow: "LEAD GUIDE + FACILITATOR",
  kshetraName: "Kshetra Govindasamy",
  kshetraSubtitle: "Kundalini teacher. Geographer. Fun alchemist.",
  kshetraBio: [
    "Kshetra has spent decades at the crossroads of Vedic wisdom, movement, and the land itself. A qualified Kundalini Yoga teacher trained in Vedantic philosophy and of Saivite lineage, he doesn't bring healing to people so much as create the conditions where it becomes possible. His approach is grounded in a simple idea: slowing down isn't a retreat from life, it's a prerequisite for living it.",
    "He got here the long way. He ran a mapping firm in London, spent time doing salmon conservation work in Scotland, and responded to disasters in India and Indonesia before crossing the Himalayas by motorbike. South Africa eventually pulled him back. He completed a Master's in Geography on his return. A formal name for something he'd been doing his whole life: paying close attention to place.",
    "He works out of Cape Town now, guiding everything from half-day immersions in the Newlands forest to multi-day overnight retreats across the Western Cape. Through Psychedelic Safari he works with people at the edges of the city's festival and ceremony scene, before they go in and after they come out.",
  ],
  kshetraPullquote: "You are the medicine.",
  kshetraChips: ["✦ Certified Tour Guide, Cape Town", "✦ Master's in Geography"],
  davidPhoto: null,
  davidPhotoAlt: "David Fox-Powell",
  davidEyebrow: "CO-FOUNDER + OPERATIONS",
  davidName: "David Fox-Powell",
  davidBio: [
    "David is based in Los Angeles. He left graduate school in geological engineering when the pull toward understanding people (and how they heal) became hard to ignore. That path led him into years of fascial bodywork, and then, after burning out, into a career building software infrastructure. Same foundations-first instinct, different mountain.",
    "South Africa has been his home away from home since he first visited in 2006. He came back in March 2026 for an ibogaine journey in the Western Cape and left with a different relationship to the place entirely. He came home knowing what preparation, support, and integration look like when they're done right, and what most of the internet gets wrong. Psychedelic Safari is the resource he wished existed before he got on the plane.",
    "He handles the technical and operational side of the practice: the platform, the content pipeline, and the connective tissue between Kshetra's on-the-ground expertise and the people searching for it from Los Angeles, London, or wherever they're trying to find their way from.",
  ],
  values: [
    {
      _key: "val-1",
      eyebrow: "◆ Screening First",
      heading: "Screening First",
      body: "We take time to understand what you're looking for before suggesting anything. Not everything is right for everyone.",
    },
    {
      _key: "val-2",
      eyebrow: "◆ Small Groups Only",
      heading: "Small Groups Only",
      body: "Maximum six people per departure. Quality of container matters more than throughput.",
    },
    {
      _key: "val-3",
      eyebrow: "◆ Integration Included",
      heading: "Integration Included",
      body: "The journey doesn't end at the trailhead. We stay with you through the days after.",
    },
  ],
  ctaHeading: "Meet us on WhatsApp.",
  ctaBody: "The easiest place to start a conversation is a direct message. No forms, no funnels.",
  ctaButtonLabel: "WhatsApp →",
  ctaWhatsappNumber: "27795236855",
};

export default async function AboutPage() {
  const raw: AboutPageData | null = await client.fetch(aboutPageQuery).catch(() => null);
  const d = raw ?? {};

  const heroEyebrow = d.heroEyebrow ?? DEFAULTS.heroEyebrow;
  const heroH1 = d.heroH1 ?? DEFAULTS.heroH1;
  const heroLead = d.heroLead ?? DEFAULTS.heroLead;

  const kshetraEyebrow = d.kshetraEyebrow ?? DEFAULTS.kshetraEyebrow;
  const kshetraName = d.kshetraName ?? DEFAULTS.kshetraName;
  const kshetraSubtitle = d.kshetraSubtitle ?? DEFAULTS.kshetraSubtitle;
  const kshetraBio = (d.kshetraBio?.length ? d.kshetraBio : DEFAULTS.kshetraBio) as string[];
  const kshetraPullquote = d.kshetraPullquote ?? DEFAULTS.kshetraPullquote;
  const kshetraChips = (
    d.kshetraChips?.length ? d.kshetraChips : DEFAULTS.kshetraChips
  ) as string[];
  const kshetraPhotoAlt = d.kshetraPhotoAlt ?? DEFAULTS.kshetraPhotoAlt;
  // Width-only resize — next/image + object-position CSS handles the crop
  const kshetraPhotoUrl = d.kshetraPhoto
    ? urlFor(d.kshetraPhoto).width(560).url()
    : "/images/team/kshetra-forest-mugshot.jpg";

  const davidEyebrow = d.davidEyebrow ?? DEFAULTS.davidEyebrow;
  const davidName = d.davidName ?? DEFAULTS.davidName;
  const davidBio = (d.davidBio?.length ? d.davidBio : DEFAULTS.davidBio) as string[];
  const davidPhotoAlt = d.davidPhotoAlt ?? DEFAULTS.davidPhotoAlt;
  // No server-side crop — CSS background-size/position handles the framing
  const davidPhotoUrl = d.davidPhoto ? urlFor(d.davidPhoto).width(880).url() : null;

  const values = (d.values?.length ? d.values : DEFAULTS.values) as ValueItem[];

  const ctaHeading = d.ctaHeading ?? DEFAULTS.ctaHeading;
  const ctaBody = d.ctaBody ?? DEFAULTS.ctaBody;
  const ctaButtonLabel = d.ctaButtonLabel ?? DEFAULTS.ctaButtonLabel;
  const ctaWhatsappNumber = d.ctaWhatsappNumber ?? DEFAULTS.ctaWhatsappNumber;

  // h1 may contain a newline — split into two lines
  const [h1Line1, h1Line2] = (heroH1 ?? DEFAULTS.heroH1).split("\n");

  return (
    <>
      <Nav />
      <main>
        {/* ── Hero ───────────────────────────────────────────────── */}
        <section className="about-hero about-section" aria-label="Who we are">
          <div className="about-hero-inner">
            <p className="about-eyebrow">{heroEyebrow}</p>
            <h1 className="about-h1">
              {h1Line1}
              {h1Line2 && (
                <>
                  <br />
                  {h1Line2}
                </>
              )}
            </h1>
            <p className="about-hero-lead">{heroLead}</p>
          </div>
          <div className="about-rainbow-bar" />
        </section>

        {/* ── Kshetra ────────────────────────────────────────────── */}
        <section
          className="about-person-section about-sec-cream about-section"
          aria-label={kshetraName ?? undefined}
        >
          <div className="about-person-inner about-kesh-grid">
            <div className="about-portrait-col">
              <Image
                src={kshetraPhotoUrl}
                alt={kshetraPhotoAlt ?? ""}
                width={280}
                height={280}
                className="about-portrait about-portrait-kesh"
                priority
              />
            </div>

            <div className="about-person-text">
              <p className="about-person-eyebrow">{kshetraEyebrow}</p>
              <h2 className="about-person-name about-kesh-name">{kshetraName}</h2>
              <p className="about-person-subtitle">{kshetraSubtitle}</p>

              <div className="about-body-paras">
                {kshetraBio.map((para, i) => (
                  <p key={i} className="about-prose">
                    {para}
                  </p>
                ))}
              </div>

              <blockquote className="about-pullquote">
                <p className="about-pullquote-text">&ldquo;{kshetraPullquote}&rdquo;</p>
              </blockquote>

              <div className="about-chips">
                {kshetraChips.map((chip, i) => (
                  <span key={i} className="about-chip">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── David ──────────────────────────────────────────────── */}
        <section
          className="about-person-section about-sec-alt about-section"
          aria-label={davidName ?? undefined}
        >
          <div className="about-person-inner about-david-grid">
            <div className="about-person-text">
              <p className="about-person-eyebrow">{davidEyebrow}</p>
              <h2 className="about-person-name about-david-name">{davidName}</h2>

              <div className="about-body-paras">
                {davidBio.map((para, i) => (
                  <p key={i} className="about-prose">
                    {para}
                  </p>
                ))}
              </div>
            </div>

            <div className="about-portrait-col about-david-portrait-col">
              {davidPhotoUrl ? (
                <div
                  className="about-david-circle"
                  role="img"
                  aria-label={davidPhotoAlt ?? undefined}
                  style={{ backgroundImage: `url('${davidPhotoUrl}')` }}
                />
              ) : (
                <div
                  className="about-david-circle"
                  role="img"
                  aria-label={davidPhotoAlt ?? undefined}
                />
              )}
            </div>
          </div>
        </section>

        {/* ── Values ─────────────────────────────────────────────── */}
        <section className="about-values-section about-section" aria-label="Our values">
          <div className="about-values-inner">
            <div className="about-values-grid">
              {values.map((v) => (
                <div key={v._key} className="about-value-item">
                  <p className="about-value-eyebrow">{v.eyebrow}</p>
                  <h3 className="about-value-heading">{v.heading}</h3>
                  <p className="about-value-body">{v.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ────────────────────────────────────────────────── */}
        <section className="about-cta-section" aria-label="Get in touch">
          <div className="about-cta-band">
            <h3 className="about-cta-h3">{ctaHeading}</h3>
            <p className="about-cta-body">{ctaBody}</p>
            <a
              href={`https://wa.me/${ctaWhatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="about-cta-btn"
            >
              {ctaButtonLabel}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
