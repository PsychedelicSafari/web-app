// The Circuit listing page — layout copy comes from the circuitPage singleton; events from circuitEvent docs.

import type { Metadata } from "next";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { CircuitGrid } from "@/components/events/CircuitGrid";
import { client } from "@/lib/sanity/client";
import { circuitEventsQuery, circuitPageQuery } from "@/lib/sanity/queries";
import type { SiteEvent } from "@/lib/events";

const DEFAULTS = {
  eyebrow: "THE CIRCUIT",
  heading: "The conscious festival circuit.",
  description:
    "Festivals, retreats, ceremonies, and sacred site walks across the Western Cape. We help you plan around what you already want to attend.",
  metaTitle: "The Circuit | Psychedelic Safari",
  metaDescription:
    "Festivals, retreats, ceremonies, and sacred site walks across the Western Cape. We help you plan around what you already want to attend.",
};

type CircuitPageData = {
  eyebrow?: string;
  heading?: string;
  description?: string;
  metaTitle?: string;
  metaDescription?: string;
  events?: SanityEvent[];
};

export async function generateMetadata(): Promise<Metadata> {
  const data = await client.fetch<CircuitPageData | null>(circuitPageQuery).catch(() => null);
  const title = data?.metaTitle?.trim() || DEFAULTS.metaTitle;
  const description = data?.metaDescription?.trim() || DEFAULTS.metaDescription;
  return {
    title,
    description,
    keywords: [
      "Cape Town festivals",
      "South Africa wellness events",
      "psychedelic festivals South Africa",
      "sacred sites Cape Town",
      "yoga retreats Western Cape",
      "conscious festivals 2026",
    ],
    openGraph: { title, description, url: "/the-circuit", type: "website" },
    alternates: { canonical: "/the-circuit" },
  };
}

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
  imageAlt?: string;
};

function mapToSiteEvent(e: SanityEvent): SiteEvent {
  return {
    id: e._id,
    slug: e.slug ?? "",
    name: e.name ?? "",
    type: e.type ?? "",
    dates: e.dates ?? "",
    dateStart: e.dateStart,
    dateEnd: e.dateEnd,
    location: e.location ?? "",
    region: e.region ?? "",
    description: e.description ?? "",
    website: e.website,
    note: e.note,
    relevance: Math.min(5, Math.max(1, e.relevance ?? 3)) as 1 | 2 | 3 | 4 | 5,
    category: (e.category as SiteEvent["category"]) ?? "festivals",
    image: "",
    imageAlt: e.imageAlt ?? "",
    gradient: e.gradient ?? "from-[#2a1a4a] to-[#0a0a14]",
    scrapeable: false,
  };
}

export default async function TheCircuitPage() {
  const [rawEvents, pageData] = await Promise.all([
    client.fetch<SanityEvent[]>(circuitEventsQuery).catch(() => []),
    client.fetch<CircuitPageData | null>(circuitPageQuery).catch(() => null),
  ]);
  const curated = (pageData?.events ?? []).filter(
    (e): e is SanityEvent => e !== null && e !== undefined,
  );
  const safeRaw = (rawEvents ?? []).filter((e): e is SanityEvent => e !== null && e !== undefined);
  const source = curated.length > 0 ? curated : safeRaw;
  const mapped = source.map(mapToSiteEvent);
  const events =
    curated.length > 0
      ? mapped
      : mapped.sort((a, b) => (a.dateStart ?? "").localeCompare(b.dateStart ?? ""));

  const eyebrow = pageData?.eyebrow?.trim() || DEFAULTS.eyebrow;
  const heading = pageData?.heading?.trim() || DEFAULTS.heading;
  const description = pageData?.description?.trim() || DEFAULTS.description;

  return (
    <>
      <Nav />
      <main>
        <section className="cpage-head" id="top" aria-labelledby="cpage-title">
          <div className="cpage-head-inner">
            <p className="eyebrow">
              <span className="diamond">◆</span> {eyebrow.toUpperCase()}{" "}
              <span className="diamond">◆</span>
            </p>
            <h1 id="cpage-title" className="cpage-headline">
              {heading}
            </h1>
            <p className="cpage-lead">{description}</p>
          </div>
        </section>

        <CircuitGrid events={events} />
      </main>
      <Footer />
    </>
  );
}
