import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { getAllEvents } from "@/lib/events";
import type { SiteEvent } from "@/lib/events";
import { ArtPlate } from "@/components/ArtPlate";

function slugSeed(s: string): number {
  return s.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
}

function CircuitEventCard({ event, index }: { event: SiteEvent; index: number }) {
  const shadows = ["shadow-hard-pink", "shadow-hard-cyan", "shadow-hard-mustard"];
  const seed = slugSeed(event.slug);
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
        <h3
          style={{
            fontFamily: "var(--font-editorial)",
            fontSize: "1.125rem",
            fontWeight: 500,
            marginBottom: "0.75rem",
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
          Read →
        </a>
      </div>
    </article>
  );
}

export async function generateStaticParams() {
  const localEvents = getAllEvents();
  return localEvents.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const localEvent = getAllEvents().find((e) => e.slug === slug);
  const name = localEvent?.name;
  if (!name) return { title: "Not Found" };

  return {
    title: `${name} | The Circuit | Psychedelic Safari`,
    description: localEvent?.description ?? "",
    openGraph: {
      title: `${name} | Psychedelic Safari`,
      description: localEvent?.description ?? "",
      url: `/the-circuit/${slug}`,
      type: "website",
    },
    alternates: { canonical: `/the-circuit/${slug}` },
  };
}

export default async function CircuitEventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const event = getAllEvents().find((e) => e.slug === slug);

  if (!event) notFound();

  const allLocalEvents = getAllEvents();
  const relatedEvents = allLocalEvents
    .filter((e) => e.category === event.category && e.slug !== event.slug)
    .slice(0, 3);

  const seed = slugSeed(event.slug);

  return (
    <>
      <Nav />
      <main>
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
            style={{ aspectRatio: "4/3", overflow: "hidden" }}
          >
            <ArtPlate seed={seed} className="w-full h-full" />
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
              {event.category.replace("-", " ")} ◆ {event.region}
            </p>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "clamp(2rem,4vw,3.5rem)",
                lineHeight: 1.1,
                marginBottom: "1.5rem",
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

        <section
          className="frame-ink shadow-hard-cyan"
          style={{
            background: "var(--color-vacation-mint, var(--bg-alt))",
            padding: "4rem 1.25rem",
            textAlign: "center",
          }}
        >
          <p
            style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", marginBottom: "2rem" }}
          >
            Ready to build your itinerary?
          </p>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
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
                <CircuitEventCard key={e.id} event={e} index={i} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
