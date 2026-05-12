import type { Metadata } from "next";
import { Suspense } from "react";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { EventFilters } from "@/components/events/EventFilters";
import { getAllEvents, EVENT_CATEGORIES } from "@/lib/events";
import type { SiteEvent } from "@/lib/events";
import { ArtPlate } from "@/components/ArtPlate";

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

function CircuitEventCard({ event, index }: { event: SiteEvent; index: number }) {
  const shadows = ["shadow-hard-pink", "shadow-hard-cyan", "shadow-hard-mustard"];
  const shadowClass = shadows[index % 3];
  const seed = event.slug.split("").reduce((a, c) => a + c.charCodeAt(0), 0);

  return (
    <article className={`frame-ink ${shadowClass}`} style={{ overflow: "hidden" }}>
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
            fontSize: "0.65rem",
            fontFamily: "var(--font-ui)",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--neon-pink)",
            marginBottom: "0.5rem",
          }}
        >
          {event.category.replace("-", " ")}
        </p>
        <h2
          style={{
            fontFamily: "var(--font-editorial)",
            fontSize: "1.375rem",
            fontWeight: 500,
            lineHeight: 1.3,
            marginBottom: "0.5rem",
          }}
        >
          {event.name}
        </h2>
        <p
          style={{
            fontFamily: "var(--font-ui)",
            fontSize: "0.8rem",
            color: "var(--fg-2)",
            marginBottom: "0.75rem",
          }}
        >
          {event.dates} · {event.location}
        </p>
        <p
          style={{
            fontSize: "0.875rem",
            lineHeight: 1.6,
            marginBottom: "1rem",
            color: "var(--fg-2)",
          }}
        >
          {event.description}
        </p>
        <a
          href={`/the-circuit/${event.slug}`}
          style={{
            fontFamily: "var(--font-ui)",
            fontSize: "0.8rem",
            fontWeight: 600,
            color: "var(--neon-pink)",
            textDecoration: "none",
          }}
        >
          View event →
        </a>
      </div>
    </article>
  );
}

export default async function TheCircuitPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;

  const allEvents = getAllEvents().sort((a, b) =>
    (a.dateStart ?? "").localeCompare(b.dateStart ?? ""),
  );

  const filteredEvents = filterEvents(allEvents, category, q);

  return (
    <>
      <Nav />
      <main>
        <section
          style={{
            background: "var(--bg)",
            padding: "5rem 1.25rem 3rem",
            textAlign: "center",
          }}
        >
          <p className="chip chip-on" style={{ display: "inline-flex", marginBottom: "1rem" }}>
            ◆ THE CIRCUIT ◆
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "clamp(2rem,5vw,3.5rem)",
              lineHeight: 1.1,
            }}
          >
            Festivals. Retreats.
            <br /> Ceremonies. Sacred sites.
          </h1>
          <p
            style={{
              fontFamily: "var(--font-editorial)",
              fontStyle: "italic",
              fontSize: "1.125rem",
              maxWidth: "600px",
              margin: "1.5rem auto 0",
              color: "var(--fg-2)",
            }}
          >
            We map the conscious festival scene across Southern Africa so you can show up prepared,
            not overwhelmed.
          </p>
        </section>

        <Suspense fallback={null}>
          <EventFilters />
        </Suspense>

        <section style={{ maxWidth: "72rem", margin: "0 auto", padding: "3rem 1.25rem 5rem" }}>
          {filteredEvents.length > 0 ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%,28rem), 1fr))",
                gap: "2rem",
              }}
            >
              {filteredEvents.map((event, i) => (
                <CircuitEventCard key={event.id} event={event} index={i} />
              ))}
            </div>
          ) : (
            <p
              style={{
                textAlign: "center",
                padding: "5rem 0",
                color: "var(--fg-2)",
              }}
            >
              No events match your search. Try a different filter or keyword.
            </p>
          )}

          <div
            className="frame-ink shadow-hard-mustard"
            style={{
              background: "var(--color-vacation-mint, var(--bg-alt))",
              padding: "3rem",
              textAlign: "center",
              marginTop: "4rem",
            }}
          >
            <p style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem" }}>
              Building a trip around an event?
            </p>
            <p
              style={{
                marginTop: "1rem",
                color: "var(--fg-2)",
                fontSize: "0.875rem",
              }}
            >
              Travel, Panorama Guest House stays, forest time, and ceremony by arrangement.
            </p>
            <a
              href="https://wa.me/27795236855?text=Hi%2C+I%27m+planning+a+trip+around+an+event"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ marginTop: "2rem" }}
            >
              Plan on WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
