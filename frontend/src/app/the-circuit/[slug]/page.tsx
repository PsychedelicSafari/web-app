import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { getAllEvents } from "@/lib/events";
import type { SiteEvent } from "@/lib/events";
import { IllustratedPlate, PLATE_TYPES } from "@/components/IllustratedPlate";

// The CircuitGrid assigns image types by sort-order index % 6.
// We derive the same index here so the slug page shows the same art as the grid card.
function getSortedEvents() {
  return getAllEvents().sort((a, b) => (a.dateStart ?? "").localeCompare(b.dateStart ?? ""));
}

function getEventPlateIdx(slug: string): number {
  return getSortedEvents().findIndex((e) => e.slug === slug);
}

function RelatedCard({ event, listIdx }: { event: SiteEvent; listIdx: number }) {
  const shadows = ["shadow-hard-pink", "shadow-hard-cyan", "shadow-hard-mustard"];
  const globalIdx = getEventPlateIdx(event.slug);
  const plateType = PLATE_TYPES[Math.max(0, globalIdx) % PLATE_TYPES.length];
  return (
    <article className={`frame-ink ${shadows[listIdx % 3]}`} style={{ overflow: "hidden" }}>
      <div style={{ aspectRatio: "16/9", overflow: "hidden" }}>
        <IllustratedPlate type={plateType} idx={globalIdx + 100} />
      </div>
      <div style={{ padding: "1.5rem" }}>
        <h3
          style={{
            fontFamily: "var(--font-editorial)",
            fontSize: "1.125rem",
            fontWeight: 500,
            marginBottom: "0.75rem",
            color: "var(--fg)",
          }}
        >
          {event.name}
        </h3>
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

export async function generateStaticParams() {
  return getSortedEvents().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = getSortedEvents().find((e) => e.slug === slug);
  if (!event) return { title: "Not Found" };
  return {
    title: `${event.name} | The Circuit | Psychedelic Safari`,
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

export default async function CircuitEventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sortedEvents = getSortedEvents();
  const event = sortedEvents.find((e) => e.slug === slug);
  if (!event) notFound();

  const eventIdx = sortedEvents.findIndex((e) => e.slug === slug);
  const plateType = PLATE_TYPES[Math.max(0, eventIdx) % PLATE_TYPES.length];

  const relatedEvents = sortedEvents
    .filter((e) => e.category === event.category && e.slug !== event.slug)
    .slice(0, 3);

  return (
    <>
      <Nav />
      <main>
        {/* Back link */}
        <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "2rem 1.25rem 0" }}>
          <Link
            href="/the-circuit"
            style={{
              fontFamily: "var(--font-ui)",
              fontSize: "0.75rem",
              letterSpacing: "0.1em",
              color: "var(--fg-2)",
              textDecoration: "none",
            }}
          >
            ← The Circuit
          </Link>
        </div>

        {/* Event hero — illustrated plate + details */}
        <section
          style={{
            maxWidth: "72rem",
            margin: "0 auto",
            padding: "3rem 1.25rem",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "3rem",
            alignItems: "start",
          }}
        >
          <div
            className="frame-ink shadow-hard-pink"
            style={{ overflow: "hidden" }}
          >
            <IllustratedPlate type={plateType} idx={eventIdx} />
          </div>
          <div>
            <p
              style={{
                fontSize: "0.65rem",
                fontFamily: "var(--font-ui)",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--neon-pink)",
                marginBottom: "1rem",
              }}
            >
              {event.category.replace(/-/g, " ")} ◆ {event.region}
            </p>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "clamp(2rem,4vw,3.5rem)",
                lineHeight: 1.1,
                marginBottom: "1.5rem",
                color: "var(--fg)",
              }}
            >
              {event.name}
            </h1>
            <p
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: "0.875rem",
                color: "var(--fg-2)",
                marginBottom: "2rem",
              }}
            >
              {event.dates} ◆ {event.location}
            </p>
            <p
              style={{
                fontFamily: "var(--font-editorial)",
                fontStyle: "italic",
                fontSize: "1.125rem",
                lineHeight: 1.75,
                color: "var(--fg-2)",
              }}
            >
              {event.description}
            </p>
            {event.note && (
              <p
                style={{
                  marginTop: "1rem",
                  fontFamily: "var(--font-ui)",
                  fontSize: "0.8rem",
                  background: "var(--bg-alt)",
                  padding: "0.75rem 1rem",
                  borderLeft: "3px solid var(--neon-pink)",
                  color: "var(--fg-2)",
                }}
              >
                {event.note}
              </p>
            )}
            {event.website && (
              <a
                href={event.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ marginTop: "2rem" }}
              >
                Visit official site
              </a>
            )}
          </div>
        </section>

        {/* Inclusion strip */}
        <section style={{ background: "var(--bg-alt)", padding: "4rem 1.25rem" }}>
          <div
            style={{
              maxWidth: "72rem",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "2rem",
            }}
          >
            {[
              {
                label: "LOGISTICS",
                body: "We handle transport, accommodation at Panorama Guest House, and on-the-ground navigation.",
              },
              {
                label: "INTEGRATION",
                body: "Post-ceremony support is non-optional. We follow up with every participant.",
              },
              {
                label: "SCREENING",
                body: "MAPS-aligned vulnerability screening before every booking. Safety before revenue.",
              },
            ].map(({ label, body }) => (
              <div key={label}>
                <p
                  style={{
                    fontFamily: "var(--font-ui)",
                    fontSize: "0.65rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "var(--neon-cyan)",
                    marginBottom: "0.75rem",
                  }}
                >
                  {label}
                </p>
                <p style={{ fontSize: "0.875rem", lineHeight: 1.7, color: "var(--fg-2)" }}>
                  {body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA band */}
        <section
          className="frame-ink shadow-hard-cyan"
          style={{
            background: "var(--vac-mint-soft, var(--bg-alt))",
            padding: "4rem 1.25rem",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.5rem",
              marginBottom: "2rem",
              color: "var(--vac-ink)",
            }}
          >
            Ready to build your itinerary?
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/#register" className="btn btn-primary btn-lg">
              Enquire now
            </a>
            <a
              href="https://wa.me/27795236855"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-lg"
            >
              WhatsApp us
            </a>
          </div>
        </section>

        {/* Related events */}
        {relatedEvents.length > 0 && (
          <section style={{ maxWidth: "72rem", margin: "0 auto", padding: "5rem 1.25rem" }}>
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
              ◆ More from the circuit ◆
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%,20rem),1fr))",
                gap: "1.5rem",
              }}
            >
              {relatedEvents.map((e, i) => (
                <RelatedCard key={e.id} event={e} listIdx={i} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
