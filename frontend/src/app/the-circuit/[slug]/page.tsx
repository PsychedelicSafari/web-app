import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { client } from "@/lib/sanity/client";
import {
  circuitEventSlugsQuery,
  circuitEventBySlugQuery,
  circuitEventsQuery,
  circuitEventPageQuery,
} from "@/lib/sanity/queries";
import { liveHref } from "@/lib/retired-contacts";

type Inclusion = { label: string; description: string };

type SanityEvent = {
  _id: string;
  name: string;
  slug: string;
  type: string;
  dates: string;
  dateStart?: string;
  dateEnd?: string;
  location: string;
  region: string;
  description: string;
  website?: string;
  note?: string;
  relevance: number;
  category: string;
  gradient?: string;
  bodyParagraphs?: string[];
  pullquote?: string;
  inclusions?: Inclusion[];
};

type CircuitEventPageData = {
  backLinkLabel?: string;
  inclusionHeading?: string;
  inclusionDefaults?: Inclusion[];
  ctaEyebrow?: string;
  ctaHeading?: string;
  ctaSub?: string;
  ctaPrimaryLabel?: string;
  ctaPrimaryHref?: string;
  ctaWhatsappLabel?: string;
  ctaWhatsappHref?: string;
  relatedHeading?: string;
  metaTitleSuffix?: string;
};

const LAYOUT_DEFAULTS = {
  backLinkLabel: "← The Circuit",
  inclusionHeading: "What's included",
  inclusionDefaults: [
    {
      label: "Logistics",
      description:
        "Full-day access from 07h00. Bring water, comfortable layers, and a cushion. Transport from the Newlands base camp is included in facilitated bookings. No prior experience required.",
    },
    {
      label: "Integration",
      description:
        "A 90-minute integration session is included in the price. Held within one week of the experience, by video or in person, with the same facilitator who held the ceremony.",
    },
    {
      label: "Screening",
      description:
        "Mandatory pre-experience screening call with the facilitator. Medical history, current medications, and intention are discussed in full. This is not a formality — it is part of the work.",
    },
  ] satisfies Inclusion[],
  ctaEyebrow: "Plan this with us",
  ctaHeading: "Book your place on the circuit",
  ctaSub:
    "Screening is the first step. Send an enquiry and we'll follow up within 24 hours — WhatsApp preferred.",
  ctaPrimaryLabel: "Send enquiry",
  ctaPrimaryHref: "/#register",
  ctaWhatsappLabel: "Plan on WhatsApp",
  ctaWhatsappHref: "https://wa.me/27795236855",
  relatedHeading: "Also on the circuit.",
  metaTitleSuffix: " | The Circuit | Psychedelic Safari",
};

export async function generateStaticParams() {
  const slugs = await client.fetch<{ slug: string }[]>(circuitEventSlugsQuery);
  return (slugs ?? []).filter((s) => s.slug).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [event, layout] = await Promise.all([
    client.fetch<SanityEvent | null>(circuitEventBySlugQuery, { slug }).catch(() => null),
    client.fetch<CircuitEventPageData | null>(circuitEventPageQuery).catch(() => null),
  ]);
  if (!event) return { title: "Not Found" };
  const suffix = layout?.metaTitleSuffix?.trim() || LAYOUT_DEFAULTS.metaTitleSuffix;
  return {
    title: `${event.name}${suffix}`,
    description: event.description ?? "",
    openGraph: {
      title: `${event.name} | Psychedelic Safari`,
      description: event.description ?? "",
      url: `/the-circuit/${slug}`,
      type: "website",
    },
    alternates: { canonical: `/the-circuit/${slug}` },
  };
}

/* ── Hero art plate — Kirstenbosch at dawn ─────────────────── */
function HeroArtPlate() {
  return (
    <div className="hero-art-wrap">
      <svg
        viewBox="0 0 600 700"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ display: "block", width: "100%", height: "100%" }}
      >
        <defs>
          <linearGradient id="h-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#160b2a" />
            <stop offset="22%" stopColor="#3d1958" />
            <stop offset="46%" stopColor="#a83060" />
            <stop offset="66%" stopColor="#d95c20" />
            <stop offset="82%" stopColor="#eda030" />
            <stop offset="100%" stopColor="#f5c848" />
          </linearGradient>
          <radialGradient id="h-sun" cx="62%" cy="67%" r="22%">
            <stop offset="0%" stopColor="#ffe060" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#ff8c20" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#a83060" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="h-vig" cx="50%" cy="50%" r="68%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.48)" />
          </radialGradient>
          <filter
            id="h-noise"
            x="-5%"
            y="-5%"
            width="110%"
            height="110%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves={3}
              stitchTiles="stitch"
              result="nz"
            />
            <feColorMatrix type="saturate" values="0" in="nz" result="gn" />
            <feBlend in="SourceGraphic" in2="gn" mode="overlay" />
          </filter>
        </defs>
        {/* Sky */}
        <rect width="600" height="700" fill="url(#h-sky)" />
        {/* Sun corona */}
        <rect width="600" height="700" fill="url(#h-sun)" />
        {/* Stars */}
        {(
          [
            [55, 65],
            [130, 42],
            [200, 80],
            [290, 48],
            [370, 66],
            [445, 38],
            [515, 72],
            [75, 128],
            [180, 112],
            [400, 100],
            [490, 118],
          ] as [number, number][]
        ).map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i % 3 === 0 ? 1.5 : 1}
            fill="#fff"
            opacity={0.38 + (i % 3) * 0.15}
          />
        ))}
        {/* Table Mountain flat-top silhouette */}
        <path
          d="M0 320 L55 275 L115 258 L180 244 L248 238 L318 241 L390 247 L445 262 L498 284 L555 310 L600 345 L600 700 L0 700Z"
          fill="#0d1828"
        />
        {/* Mountain highlight rim */}
        <path
          d="M115 258 L180 244 L248 238 L318 241 L390 247 L445 262"
          stroke="#2a4060"
          strokeWidth="1.5"
          fill="none"
          opacity="0.7"
        />
        {/* Mid-forest ridge */}
        <path
          d="M0 430 Q55 412 100 425 Q148 405 195 420 Q242 398 288 415 Q334 394 382 410 Q428 390 474 406 Q520 386 600 398 L600 700 L0 700Z"
          fill="#091a0e"
        />
        {/* Foreground fynbos — left cluster */}
        <path
          d="M0 590 Q22 558 48 574 Q74 538 102 558 Q132 522 162 544 Q188 510 218 532 L218 700 L0 700Z"
          fill="#060e08"
        />
        {/* Foreground fynbos — right cluster */}
        <path
          d="M340 598 Q370 562 402 580 Q430 540 460 560 Q490 522 522 542 Q548 510 600 528 L600 700 L340 700Z"
          fill="#060e08"
        />
        {/* Protea silhouettes */}
        <line x1="130" y1="568" x2="130" y2="528" stroke="#0f2014" strokeWidth="2.5" />
        <ellipse cx="130" cy="522" rx="20" ry="14" fill="#122618" opacity="0.9" />
        <line x1="255" y1="578" x2="255" y2="548" stroke="#0f2014" strokeWidth="2" />
        <ellipse cx="255" cy="543" rx="14" ry="10" fill="#0d1e12" opacity="0.9" />
        <line x1="300" y1="600" x2="300" y2="575" stroke="#0f2014" strokeWidth="2" />
        <ellipse cx="300" cy="570" rx="11" ry="8" fill="#122618" opacity="0.8" />
        {/* Grain overlay */}
        <rect width="600" height="700" filter="url(#h-noise)" opacity="0.06" fill="#fff" />
        {/* Vignette */}
        <rect width="600" height="700" fill="url(#h-vig)" />
      </svg>
      <span className="hero-art-fig">Fig. 1 — Kirstenbosch Botanical Garden, Cape Town</span>
    </div>
  );
}

/* ── Related card art SVGs ─────────────────────────────────── */
function CardArtBurns() {
  return (
    <svg
      viewBox="0 0 400 200"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: "block", width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="ab-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a1033" />
          <stop offset="40%" stopColor="#8a2048" />
          <stop offset="70%" stopColor="#e05820" />
          <stop offset="100%" stopColor="#f0b030" />
        </linearGradient>
        <radialGradient id="ab-sun" cx="70%" cy="70%" r="28%">
          <stop offset="0%" stopColor="#ffd040" stopOpacity="0.9" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      <rect width="400" height="200" fill="url(#ab-sky)" />
      <rect width="400" height="200" fill="url(#ab-sun)" />
      <path d="M0 130 Q100 118 200 125 Q300 112 400 120 L400 200 L0 200Z" fill="#0a0c10" />
      <ellipse cx="200" cy="122" rx="120" ry="12" fill="#1a0c06" opacity="0.5" />
      {(
        [
          [30, 25],
          [90, 15],
          [160, 30],
          [250, 12],
          [320, 22],
          [370, 35],
        ] as [number, number][]
      ).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 2 === 0 ? 1.5 : 1} fill="#fff" opacity="0.5" />
      ))}
    </svg>
  );
}

function CardArtForest() {
  return (
    <svg
      viewBox="0 0 400 200"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: "block", width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="fw-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a1a14" />
          <stop offset="45%" stopColor="#1a3a28" />
          <stop offset="80%" stopColor="#2e6040" />
          <stop offset="100%" stopColor="#3a7848" />
        </linearGradient>
        <radialGradient id="fw-light" cx="50%" cy="18%" r="32%">
          <stop offset="0%" stopColor="#c8e860" stopOpacity="0.35" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      <rect width="400" height="200" fill="url(#fw-sky)" />
      <rect width="400" height="200" fill="url(#fw-light)" />
      <path
        d="M0 100 Q20 80 40 95 Q60 70 85 88 Q110 60 140 80 Q165 55 195 75 Q220 50 250 70 Q278 48 308 68 Q335 45 365 65 Q385 50 400 62 L400 200 L0 200Z"
        fill="#0a1e10"
      />
      <rect x="60" y="130" width="6" height="70" fill="#061008" />
      <rect x="180" y="120" width="7" height="80" fill="#061008" />
      <rect x="290" y="135" width="5" height="65" fill="#061008" />
      <rect x="350" y="128" width="6" height="72" fill="#061008" />
      <ellipse cx="120" cy="155" rx="25" ry="8" fill="#3a7040" opacity="0.4" />
      <ellipse cx="240" cy="165" rx="20" ry="7" fill="#3a7040" opacity="0.3" />
    </svg>
  );
}

function CardArtIntegration() {
  return (
    <svg
      viewBox="0 0 400 200"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: "block", width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="ic-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0e1a2e" />
          <stop offset="60%" stopColor="#1a2a45" />
          <stop offset="100%" stopColor="#243558" />
        </linearGradient>
        <radialGradient id="ic-glow" cx="50%" cy="60%" r="40%">
          <stop offset="0%" stopColor="#24e6d0" stopOpacity="0.18" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      <rect width="400" height="200" fill="url(#ic-bg)" />
      <rect width="400" height="200" fill="url(#ic-glow)" />
      <rect x="0" y="130" width="400" height="70" fill="#08101c" />
      <rect x="30" y="105" width="22" height="95" fill="#08101c" />
      <rect x="65" y="118" width="16" height="82" fill="#08101c" />
      <rect x="100" y="88" width="30" height="112" fill="#08101c" />
      <rect x="145" y="112" width="18" height="88" fill="#08101c" />
      <rect x="200" y="95" width="25" height="105" fill="#08101c" />
      <rect x="240" y="118" width="14" height="82" fill="#08101c" />
      <rect x="275" y="100" width="28" height="100" fill="#08101c" />
      <rect x="320" y="115" width="20" height="85" fill="#08101c" />
      <rect x="358" y="108" width="16" height="92" fill="#08101c" />
      {(
        [
          [108, 95],
          [108, 104],
          [115, 95],
          [283, 108],
          [283, 117],
          [290, 108],
          [205, 103],
        ] as [number, number][]
      ).map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="5" height="4" fill="#ffe090" opacity="0.7" />
      ))}
      <line x1="0" y1="130" x2="400" y2="130" stroke="#24e6d0" strokeWidth="0.8" opacity="0.4" />
    </svg>
  );
}

const CSS = `
  .event-hero { padding: 0; border-bottom: 1px solid var(--line-ink); background: var(--bg); }
  .event-hero-grid {
    max-width: 1184px; margin: 0 auto;
    display: grid; grid-template-columns: 55fr 45fr;
    min-height: 600px;
  }
  .hero-art-col { position: relative; }
  .hero-art-wrap {
    position: absolute; inset: 0;
    border: 1px solid var(--vac-ink);
    box-shadow: var(--shadow-hard-pink);
    overflow: hidden; z-index: 1;
  }
  .hero-art-wrap svg { display: block; width: 100%; height: 100%; }
  .hero-art-fig {
    position: absolute; left: 14px; bottom: 14px; z-index: 2;
    font-family: var(--font-editorial); font-style: italic; font-size: 13px;
    color: var(--vac-cream); background: rgba(10,10,10,0.55);
    padding: 4px 10px; backdrop-filter: blur(2px);
  }
  .hero-info-col {
    padding: 56px 52px 56px 48px;
    display: flex; flex-direction: column; gap: 18px;
    justify-content: center; border-left: 1px solid var(--line-ink);
  }
  .hero-back-link {
    font-family: var(--font-ui); font-size: 11px; font-weight: 500;
    letter-spacing: 0.1em; color: var(--fg-3); text-decoration: none;
    transition: color .15s;
  }
  .hero-back-link:hover { color: var(--accent-pink); }
  .hero-event-h1 {
    font-family: var(--font-display); font-weight: 800; font-size: 56px;
    line-height: 0.97; letter-spacing: -0.025em; color: var(--fg);
    margin: 0; text-wrap: balance;
  }
  .hero-meta {
    font-family: var(--font-ui); font-weight: 500; font-size: 13px;
    letter-spacing: 0.04em; color: var(--fg-2);
    display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
  }
  .hero-meta-sep { color: var(--accent-pink); font-size: 0.65em; }
  .hero-teaser {
    font-family: var(--font-editorial); font-style: italic;
    font-size: 18px; line-height: 1.6; color: var(--fg-2);
    margin: 0; max-width: 42ch;
  }
  @media (max-width: 900px) {
    .event-hero-grid { grid-template-columns: 1fr; }
    .hero-art-col { min-height: 340px; }
    .hero-art-wrap { position: absolute; inset: 0; }
    .hero-info-col { border-left: none; border-top: 1px solid var(--line-ink); padding: 36px 24px; }
    .hero-event-h1 { font-size: 40px; }
  }
  .event-body-section { background: var(--bg-alt-soft); border-bottom: 1px solid var(--line-ink); padding: var(--space-12, 5rem) 0; }
  .prose-col { max-width: 720px; margin: 0 auto; padding: 0 var(--space-5, 1.25rem); }
  .prose-p {
    font-family: var(--font-editorial); font-size: 17px;
    line-height: 1.78; color: var(--fg); margin: 0 0 28px;
  }
  .prose-p:last-child { margin-bottom: 0; }
  .pullquote-band {
    margin: 56px 0; border-top: 1px solid var(--line-ink); border-bottom: 1px solid var(--line-ink);
    background: var(--bg-alt); padding: 52px var(--space-5, 1.25rem);
  }
  .pullquote-inner {
    max-width: 720px; margin: 0 auto;
    font-family: var(--font-editorial); font-style: italic;
    font-size: 26px; line-height: 1.38; text-align: center; color: var(--fg);
  }
  .inclusion-section { background: var(--bg); border-bottom: 1px solid var(--line-ink); padding: var(--space-10, 4rem) var(--space-5, 1.25rem); }
  .inclusion-inner { max-width: 1184px; margin: 0 auto; }
  .inclusion-heading {
    font-family: var(--font-ui); font-weight: 700; font-size: 11px;
    letter-spacing: 0.32em; text-transform: uppercase; color: var(--fg-3);
    margin: 0 0 var(--space-8, 3rem);
  }
  .inclusion-grid { display: grid; grid-template-columns: repeat(3, 1fr); }
  .inclusion-item {
    padding: 0 40px 0 0; border-right: 1px solid var(--line-ink);
    margin-right: 40px;
  }
  .inclusion-item:last-child { border-right: none; margin-right: 0; padding-right: 0; }
  .inclusion-bullet { color: var(--accent-cyan); font-size: 22px; display: block; margin-bottom: 14px; }
  .inclusion-label {
    font-family: var(--font-ui); font-weight: 700; font-size: 11px;
    letter-spacing: 0.28em; text-transform: uppercase; color: var(--fg);
    display: block; margin-bottom: 10px;
  }
  .inclusion-desc { font-family: var(--font-editorial); font-size: 15px; line-height: 1.68; color: var(--fg-2); margin: 0; }
  @media (max-width: 720px) {
    .inclusion-grid { grid-template-columns: 1fr; gap: 32px; }
    .inclusion-item { border-right: none; border-bottom: 1px solid var(--line-ink); padding: 0 0 32px; margin: 0; }
    .inclusion-item:last-child { border-bottom: none; padding-bottom: 0; }
  }
  .cta-section { background: var(--bg-alt); border-bottom: 1px solid var(--line-ink); padding: var(--space-12, 5rem) var(--space-5, 1.25rem); }
  .cta-card {
    max-width: 720px; margin: 0 auto;
    border: 1px solid var(--line-ink); box-shadow: var(--shadow-hard-cyan);
    background: var(--bg-alt); padding: 56px 64px;
    text-align: center; display: flex; flex-direction: column; align-items: center; gap: 18px;
  }
  .cta-h2 {
    font-family: var(--font-display); font-weight: 700;
    font-size: clamp(1.75rem, 3.4vw, 2.5rem);
    line-height: 1.08; letter-spacing: -0.02em; color: var(--fg); margin: 0;
    text-wrap: balance; max-width: 20ch;
  }
  .cta-sub {
    font-family: var(--font-editorial); font-size: 16px; line-height: 1.55;
    color: var(--fg-2); margin: 0; max-width: 44ch;
  }
  .cta-actions { display: flex; gap: 14px; flex-wrap: wrap; justify-content: center; margin-top: 8px; }
  @media (max-width: 600px) {
    .cta-card { padding: 40px 28px; }
  }
  .related-section { background: var(--bg); border-bottom: 1px solid var(--line-ink); padding: var(--space-12, 5rem) var(--space-5, 1.25rem); }
  .related-inner { max-width: 1184px; margin: 0 auto; }
  .related-h3 {
    font-family: var(--font-editorial); font-weight: 500;
    font-size: 1.375rem; margin: 0 0 var(--space-6, 2rem); color: var(--fg);
  }
  .related-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  @media (max-width: 900px) { .related-grid { grid-template-columns: 1fr; gap: 20px; } }
  .ev-card { background: var(--bg-card); border: 2px solid var(--vac-ink); display: flex; flex-direction: column; overflow: hidden; }
  .ev-card-img { position: relative; height: 168px; overflow: hidden; }
  .ev-card-img svg { display: block; width: 100%; height: 100%; }
  .ev-card-body { padding: 18px 22px; display: flex; flex-direction: column; gap: 6px; flex: 1; }
  .ev-card-type {
    font-family: var(--font-ui); font-weight: 700; font-size: 10px;
    letter-spacing: 0.2em; text-transform: uppercase;
    width: fit-content; padding: 4px 10px;
    border: 1px solid var(--vac-ink); border-radius: var(--radius-pill, 999px);
    background: var(--neon-pink); color: #fff;
  }
  .ev-card-type.festival  { background: var(--sunset-orange); }
  .ev-card-type.sacred    { background: var(--neon-pink); }
  .ev-card-type.integration { background: var(--vac-teal-frame); color: var(--vac-cream); }
  .ev-card-name {
    font-family: var(--font-editorial); font-weight: 500;
    font-size: 20px; line-height: 1.15; color: var(--fg);
    letter-spacing: -0.005em; margin: 4px 0 0;
  }
  .ev-card-meta { font-family: var(--font-editorial); font-style: italic; font-size: 13px; color: var(--fg-3); }
  .ev-card-desc {
    font-family: var(--font-editorial); font-size: 14px; line-height: 1.55; color: var(--fg-2);
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  }
  .ev-card-foot {
    margin-top: auto; padding-top: 10px;
    border-top: 1px solid var(--line); display: flex; justify-content: flex-end;
  }
  .ev-card-more {
    font-family: var(--font-ui); font-weight: 700; font-size: 11px;
    letter-spacing: 0.14em; text-transform: uppercase; color: var(--vac-teal-frame);
    text-decoration: underline; text-underline-offset: 4px;
    transition: color .15s;
  }
  .ev-card-more:hover { color: var(--accent-pink); }
`;

type CardArt = () => React.JSX.Element;

const RELATED_CARDS: {
  typeKey: string;
  typeLabel: string;
  shadow: string;
  Art: CardArt;
}[] = [
  {
    typeKey: "festival",
    typeLabel: "Festival",
    shadow: "var(--shadow-hard-pink)",
    Art: CardArtBurns,
  },
  {
    typeKey: "sacred",
    typeLabel: "Sacred Sites",
    shadow: "var(--shadow-hard-cyan)",
    Art: CardArtForest,
  },
  {
    typeKey: "integration",
    typeLabel: "Integration",
    shadow: "5px 5px 0 0 var(--sunset-orange)",
    Art: CardArtIntegration,
  },
];

export default async function CircuitEventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [event, allEvents, layout] = await Promise.all([
    client.fetch<SanityEvent | null>(circuitEventBySlugQuery, { slug }).catch(() => null),
    client.fetch<SanityEvent[]>(circuitEventsQuery).catch(() => []),
    client.fetch<CircuitEventPageData | null>(circuitEventPageQuery).catch(() => null),
  ]);
  if (!event) notFound();

  const relatedEvents = (allEvents ?? [])
    .filter((e) => e.category === event.category && e.slug !== event.slug)
    .slice(0, 3);

  const categoryLabel = event.category.replace(/-/g, " ");
  const backLinkLabel = layout?.backLinkLabel?.trim() || LAYOUT_DEFAULTS.backLinkLabel;
  const inclusionHeading = layout?.inclusionHeading?.trim() || LAYOUT_DEFAULTS.inclusionHeading;
  const inclusions: Inclusion[] = event.inclusions?.length
    ? event.inclusions
    : layout?.inclusionDefaults?.length
      ? layout.inclusionDefaults
      : LAYOUT_DEFAULTS.inclusionDefaults;
  const ctaEyebrow = layout?.ctaEyebrow?.trim() || LAYOUT_DEFAULTS.ctaEyebrow;
  const ctaHeading = layout?.ctaHeading?.trim() || LAYOUT_DEFAULTS.ctaHeading;
  const ctaSub = layout?.ctaSub?.trim() || LAYOUT_DEFAULTS.ctaSub;
  const ctaPrimaryLabel = layout?.ctaPrimaryLabel?.trim() || LAYOUT_DEFAULTS.ctaPrimaryLabel;
  const ctaPrimaryHref = liveHref(layout?.ctaPrimaryHref, LAYOUT_DEFAULTS.ctaPrimaryHref);
  const ctaWhatsappLabel = layout?.ctaWhatsappLabel?.trim() || LAYOUT_DEFAULTS.ctaWhatsappLabel;
  const ctaWhatsappHref = layout?.ctaWhatsappHref?.trim() || LAYOUT_DEFAULTS.ctaWhatsappHref;
  const relatedHeading = layout?.relatedHeading?.trim() || LAYOUT_DEFAULTS.relatedHeading;
  const bodyParas: string[] = event.bodyParagraphs?.length
    ? event.bodyParagraphs
    : [
        `${event.description} The work draws together people who take preparation seriously — not because the experience requires solemnity, but because the container shapes what becomes possible. Facilitators hold credentials in both harm reduction and ceremonial facilitation.`,
        `Screening is mandatory — not because we are cautious in a nervous way, but because preparation is half the work. Medical history, current medications, and intention are discussed in full before any booking is confirmed. Integration sessions are included in the price and take place within the week following the experience.`,
        `${event.region} is a particular kind of company: a landscape with its own grammar, its own pace. Participants consistently cite the physical environment as the most significant variable in their experience. We don't oversell it. We let the place do its work.`,
      ];
  const pullquote =
    event.pullquote?.trim() ||
    "The place does its work. We just make sure you arrive ready for it.";

  return (
    <>
      <style>{CSS}</style>
      <Nav />
      <main>
        {/* Event Hero */}
        <section className="event-hero" aria-label="Event header">
          <div className="event-hero-grid">
            <div className="hero-art-col">
              <HeroArtPlate />
            </div>
            <div className="hero-info-col">
              <a href="/the-circuit" className="hero-back-link">
                {backLinkLabel}
              </a>
              <p className="eyebrow" style={{ marginTop: 4 }}>
                <span className="diamond">◆</span> {categoryLabel}{" "}
                <span className="diamond">◆</span>
              </p>
              <h1 className="hero-event-h1">{event.name}</h1>
              <div className="hero-meta">
                <span>{event.dates}</span>
                <span className="hero-meta-sep">◆</span>
                <span>{event.location}</span>
              </div>
              <p className="hero-teaser">{event.description}</p>
            </div>
          </div>
        </section>

        {/* Event Body */}
        <section className="event-body-section" aria-label="Event description">
          {bodyParas.slice(0, Math.ceil(bodyParas.length / 2)).length > 0 && (
            <div className="prose-col">
              {bodyParas.slice(0, Math.ceil(bodyParas.length / 2)).map((p, i) => (
                <p key={`bp-a-${i}`} className="prose-p">
                  {p}
                </p>
              ))}
            </div>
          )}

          {pullquote && (
            <blockquote className="pullquote-band">
              <p className="pullquote-inner">&ldquo;{pullquote}&rdquo;</p>
            </blockquote>
          )}

          <div className="prose-col">
            {bodyParas.slice(Math.ceil(bodyParas.length / 2)).map((p, i) => (
              <p key={`bp-b-${i}`} className="prose-p">
                {p}
              </p>
            ))}
            {event.note && (
              <p className="prose-p" style={{ fontStyle: "italic", opacity: 0.8 }}>
                {event.note}
              </p>
            )}
          </div>
        </section>

        {/* Inclusion Strip */}
        <section className="inclusion-section" aria-label="What's included">
          <div className="inclusion-inner">
            <p className="inclusion-heading">{inclusionHeading}</p>
            <div className="inclusion-grid">
              {inclusions.map((item) => (
                <div className="inclusion-item" key={item.label}>
                  <span className="inclusion-bullet" aria-hidden="true">
                    ◆
                  </span>
                  <span className="inclusion-label">{item.label}</span>
                  <p className="inclusion-desc">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Band */}
        <section id="plan" className="cta-section" aria-label="Plan this event">
          <div className="cta-card">
            <p className="eyebrow eyebrow-center">
              <span className="diamond">◆</span> {ctaEyebrow} <span className="diamond">◆</span>
            </p>
            <h2 className="cta-h2">{ctaHeading}</h2>
            <p className="cta-sub">{ctaSub}</p>
            <div className="cta-actions">
              <a href={ctaPrimaryHref} className="btn btn-primary btn-lg">
                {ctaPrimaryLabel}
              </a>
              <a
                href={ctaWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                {ctaWhatsappLabel}
              </a>
            </div>
          </div>
        </section>

        {/* Related Events */}
        {relatedEvents.length > 0 ? (
          <section className="related-section" aria-label="Related events">
            <div className="related-inner">
              <h3 className="related-h3">{relatedHeading}</h3>
              <div className="related-grid">
                {relatedEvents.slice(0, 3).map((ev, i) => {
                  const card = RELATED_CARDS[i % RELATED_CARDS.length];
                  const Art = card.Art;
                  return (
                    <article key={ev._id} className="ev-card" style={{ boxShadow: card.shadow }}>
                      <div className="ev-card-img">
                        <Art />
                      </div>
                      <div className="ev-card-body">
                        <span className={`ev-card-type ${card.typeKey}`}>{card.typeLabel}</span>
                        <h4 className="ev-card-name">{ev.name}</h4>
                        <div className="ev-card-meta">
                          {ev.dates} · {ev.location}
                        </div>
                        <p className="ev-card-desc">{ev.description}</p>
                        <div className="ev-card-foot">
                          <a href={`/the-circuit/${ev.slug}`} className="ev-card-more">
                            View event →
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        ) : (
          <section className="related-section" aria-label="Related events">
            <div className="related-inner">
              <h3 className="related-h3">{relatedHeading}</h3>
              <div className="related-grid">
                {RELATED_CARDS.map((card, i) => {
                  const Art = card.Art;
                  const fallbackSlugs = (allEvents ?? [])
                    .filter((e) => e.slug !== slug)
                    .slice(i, i + 1);
                  const ev = fallbackSlugs[0];
                  if (!ev) return null;
                  return (
                    <article key={ev._id} className="ev-card" style={{ boxShadow: card.shadow }}>
                      <div className="ev-card-img">
                        <Art />
                      </div>
                      <div className="ev-card-body">
                        <span className={`ev-card-type ${card.typeKey}`}>{card.typeLabel}</span>
                        <h4 className="ev-card-name">{ev.name}</h4>
                        <div className="ev-card-meta">
                          {ev.dates} · {ev.location}
                        </div>
                        <p className="ev-card-desc">{ev.description}</p>
                        <div className="ev-card-foot">
                          <a href={`/the-circuit/${ev.slug}`} className="ev-card-more">
                            View event →
                          </a>
                        </div>
                      </div>
                    </article>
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
