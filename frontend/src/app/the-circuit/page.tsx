// The Circuit listing page — ported from pages/the-circuit/index.html in the Claude Design bundle.
// Page head is server-rendered; filter + grid is client-side via CircuitGrid.

import type { Metadata } from "next";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { CircuitGrid } from "@/components/events/CircuitGrid";
import { client } from "@/lib/sanity/client";
import { circuitEventsQuery } from "@/lib/sanity/queries";
import type { SiteEvent } from "@/lib/events";

export const metadata: Metadata = {
  title: "The Circuit | Psychedelic Safari",
  description:
    "Festivals, retreats, ceremonies, and sacred site walks across the Western Cape. We help you plan around what you already want to attend.",
  keywords: [
    "Cape Town festivals",
    "South Africa wellness events",
    "psychedelic festivals South Africa",
    "sacred sites Cape Town",
    "yoga retreats Western Cape",
    "conscious festivals 2026",
  ],
  openGraph: {
    title: "The Circuit | Psychedelic Safari",
    description: "Festivals, retreats, ceremonies, and sacred site walks across the Western Cape.",
    url: "/the-circuit",
    type: "website",
  },
  alternates: { canonical: "/the-circuit" },
};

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
    relevance: (Math.min(5, Math.max(1, e.relevance ?? 3)) as 1 | 2 | 3 | 4 | 5),
    category: (e.category as SiteEvent["category"]) ?? "festivals",
    image: "",
    imageAlt: e.imageAlt ?? "",
    gradient: e.gradient ?? "from-[#2a1a4a] to-[#0a0a14]",
    scrapeable: false,
  };
}

export default async function TheCircuitPage() {
  const rawEvents = await client.fetch<SanityEvent[]>(circuitEventsQuery);
  const events = (rawEvents ?? [])
    .map(mapToSiteEvent)
    .sort((a, b) => (a.dateStart ?? "").localeCompare(b.dateStart ?? ""));

  return (
    <>
      <Nav />
      <main>
        {/* Page head — matches cpage-head from the design */}
        <section className="cpage-head" id="top" aria-labelledby="cpage-title">
          <div className="cpage-head-inner">
            <p className="eyebrow">
              <span className="diamond">◆</span> THE CIRCUIT <span className="diamond">◆</span>
            </p>
            <h1 id="cpage-title" className="cpage-headline">
              The conscious festival circuit.
            </h1>
            <p className="cpage-lead">
              Festivals, retreats, ceremonies, and sacred site walks across the Western Cape. We
              help you plan around what you already want to attend.
            </p>
          </div>
        </section>

        {/* Client: filter bar + event grid */}
        <CircuitGrid events={events} />
      </main>
      <Footer />
    </>
  );
}
