import type { Metadata } from "next";
import { Suspense } from "react";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { EventCard } from "@/components/events/EventCard";
import { EventFilters } from "@/components/events/EventFilters";
import { getAllEvents, EVENT_CATEGORIES } from "@/lib/events";
import type { SiteEvent } from "@/lib/events";
import { JsonLd } from "@/components/JsonLd";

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
  alternates: {
    canonical: "/the-circuit",
  },
};

function filterEvents(
  events: SiteEvent[],
  category: string | undefined,
  query: string | undefined,
): SiteEvent[] {
  let filtered = events;

  if (category && category !== "all") {
    const validCategory = EVENT_CATEGORIES.find((c) => c.value === category);
    if (validCategory) {
      filtered = filtered.filter((e) => e.category === validCategory.value);
    }
  }

  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        e.location.toLowerCase().includes(q) ||
        e.type.toLowerCase().includes(q),
    );
  }

  return filtered;
}

export default async function TheCircuitPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;
  const allEvents = getAllEvents();
  const filteredEvents = filterEvents(allEvents, category, q);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "The Circuit: Events on Psychedelic Safari",
    description: "Festivals, retreats, ceremonies, and sacred site walks across the Western Cape.",
    numberOfItems: allEvents.length,
    itemListElement: allEvents.map((event, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Event",
        name: event.name,
        description: event.description,
        startDate: event.dateStart,
        endDate: event.dateEnd,
        location: {
          "@type": "Place",
          name: event.location,
          address: {
            "@type": "PostalAddress",
            addressRegion: event.region,
            addressCountry: "ZA",
          },
        },
        url: event.website,
      },
    })),
  };

  return (
    <>
      <Nav />
      <main className="min-h-screen bg-[var(--color-cream)] px-5 py-16 text-[var(--color-ink)] md:px-8 md:py-24">
        <JsonLd data={jsonLd} />

        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center md:mb-20">
            <p className="font-funk text-[0.65rem] font-bold tracking-[0.35em] text-[var(--color-neon-pink)] uppercase">
              <span className="text-[var(--color-neon-cyan)]">&#9670;</span> The circuit{" "}
              <span className="text-[var(--color-neon-cyan)]">&#9670;</span>
            </p>
            <h1 className="font-funk mt-4 text-3xl font-extrabold tracking-tight md:text-5xl">
              The Circuit
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[var(--color-muted)]">
              Festivals, retreats, ceremonies, and sacred site walks across the Western Cape. We
              help you plan around what you already want to attend.
            </p>
          </div>

          <Suspense fallback={null}>
            <EventFilters />
          </Suspense>

          {filteredEvents.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2">
              {filteredEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <p className="text-lg text-[var(--color-muted)]">
                No events match your search. Try a different filter or keyword.
              </p>
            </div>
          )}

          <div className="frame-ink shadow-hard mt-14 bg-[var(--color-vacation-mint)] p-8 text-center text-[var(--color-ink)] md:p-12">
            <p className="font-display text-2xl">Building a trip around an event?</p>
            <p className="mx-auto mt-4 max-w-lg text-sm text-[var(--color-ink)]/85">
              Travel, Panorama Guest House stays, forest time, and ceremony by arrangement. Tell us
              your dates.
            </p>
            <a
              href="https://wa.me/27795236855?text=Hi%2C+I%27m+planning+a+trip+around+an+event+and+want+to+discuss+an+itinerary"
              target="_blank"
              rel="noopener noreferrer"
              className="frame-ink shadow-hard-mustard mt-8 inline-flex items-center justify-center rounded-full bg-[var(--color-mustard)] px-10 py-3 font-display text-sm font-semibold text-[var(--color-ink)]"
            >
              Plan on WhatsApp
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
