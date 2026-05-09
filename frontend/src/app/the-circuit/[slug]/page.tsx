import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { getAllEvents } from "@/lib/events";
import { JsonLd } from "@/components/JsonLd";
import { client } from "@/lib/sanity/client";
import {
  circuitEventBySlugQuery,
  circuitEventSlugsQuery,
  circuitEventsQuery,
} from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/image";
import type { SanityImageSource } from "@sanity/image-url";
import { EventCard } from "@/components/events/EventCard";
import type { SiteEvent } from "@/lib/events";
import { capeImages } from "@/lib/cape-images";

interface SanityCircuitEvent {
  _id: string;
  name: string;
  slug?: string;
  type: string;
  dates: string;
  dateStart?: string;
  dateEnd?: string;
  location: string;
  region: string;
  description: string;
  website?: string;
  note?: string;
  relevance?: number;
  category?: string;
  image?: { asset?: unknown } | null;
  imageAlt?: string;
  gradient?: string;
  order?: number;
}

const CATEGORY_FALLBACK_IMAGE: Record<string, string> = {
  festivals: capeImages.market,
  retreats: capeImages.alphenTrail,
  "local-rituals": capeImages.boKaap,
  "sacred-sites": capeImages.lionsHead,
};

export async function generateStaticParams() {
  const [sanitySlugs, localEvents] = await Promise.all([
    client.fetch(circuitEventSlugsQuery).catch(() => []),
    Promise.resolve(getAllEvents()),
  ]);

  const slugSet = new Set<string>();
  (sanitySlugs as { slug: string | null }[]).forEach((s) => s.slug && slugSet.add(s.slug));
  localEvents.forEach((e) => slugSet.add(e.slug));

  return Array.from(slugSet).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sanityEvent = await client.fetch(circuitEventBySlugQuery, { slug }).catch(() => null);
  const localEvent = getAllEvents().find((e) => e.slug === slug);
  const name = sanityEvent?.name ?? localEvent?.name;
  if (!name) return { title: "Not Found" };

  return {
    title: `${name} | The Circuit | Psychedelic Safari`,
    description: sanityEvent?.description ?? localEvent?.description ?? "",
    openGraph: {
      title: `${name} | Psychedelic Safari`,
      description: sanityEvent?.description ?? localEvent?.description ?? "",
      url: `/the-circuit/${slug}`,
      type: "website",
    },
    alternates: { canonical: `/the-circuit/${slug}` },
  };
}

export default async function CircuitEventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const [sanityEvent, allSanityEvents] = await Promise.all([
    client.fetch(circuitEventBySlugQuery, { slug }).catch(() => null),
    client.fetch(circuitEventsQuery).catch(() => null),
  ]);

  const localEvent = getAllEvents().find((e) => e.slug === slug);

  if (!sanityEvent && !localEvent) notFound();

  const isSanity = !!sanityEvent;
  const ev = sanityEvent ?? (localEvent as SanityCircuitEvent | undefined);
  if (!ev) notFound();

  const name = ev.name;
  const type = ev.type ?? "";
  const dates = ev.dates ?? "";
  const location = ev.location ?? "";
  const region = ev.region ?? "";
  const description = ev.description ?? "";
  const website = ev.website;
  const relevance = (ev.relevance ?? localEvent?.relevance ?? 3) as 1 | 2 | 3 | 4 | 5;
  const category = (ev.category ?? localEvent?.category ?? "festivals") as SiteEvent["category"];
  const gradient =
    ev.gradient ?? localEvent?.gradient ?? "from-[var(--color-neon-pink)]/80 to-[var(--color-ink)]";

  const imageSrc = isSanity
    ? sanityEvent?.image?.asset
      ? urlFor(sanityEvent.image as SanityImageSource)
          .width(1200)
          .url()
      : null
    : (localEvent?.image ?? null);

  const imageAlt = ev.imageAlt ?? localEvent?.imageAlt ?? name;
  const hasImage = Boolean(imageSrc);

  // Related events (same category, excluding current)
  function sanityToSiteEvent(s: SanityCircuitEvent): SiteEvent {
    return {
      id: s._id,
      slug: s.slug ?? s._id,
      name: s.name,
      type: s.type,
      dates: s.dates,
      dateStart: s.dateStart,
      dateEnd: s.dateEnd,
      location: s.location,
      region: s.region,
      description: s.description,
      website: s.website,
      note: s.note,
      relevance: (s.relevance ?? 3) as 1 | 2 | 3 | 4 | 5,
      category: (s.category ?? "festivals") as SiteEvent["category"],
      image: s.image?.asset
        ? urlFor(s.image as SanityImageSource)
            .width(800)
            .url()
        : (CATEGORY_FALLBACK_IMAGE[s.category ?? "festivals"] ?? capeImages.alphenTrail),
      imageAlt: s.imageAlt ?? s.name,
      gradient: s.gradient ?? "from-[var(--color-neon-pink)]/80 to-[var(--color-ink)]",
      scrapeable: false,
    };
  }

  const allEvents: SiteEvent[] = allSanityEvents?.length
    ? (allSanityEvents as SanityCircuitEvent[]).map(sanityToSiteEvent)
    : getAllEvents();

  const related = allEvents.filter((e) => e.slug !== slug && e.category === category).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name,
    description,
    startDate: ev.dateStart,
    endDate: ev.dateEnd,
    location: {
      "@type": "Place",
      name: location,
      address: { "@type": "PostalAddress", addressRegion: region, addressCountry: "ZA" },
    },
    url: website,
  };

  return (
    <>
      <Nav />
      <main className="min-h-screen bg-[var(--color-cream)] text-[var(--color-ink)]">
        <JsonLd data={jsonLd} />

        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
          {/* Breadcrumb */}
          <nav className="mb-8 flex items-center gap-2 text-xs text-[var(--color-muted)]">
            <Link href="/" className="hover:text-[var(--color-ink)]">
              Home
            </Link>
            <span>/</span>
            <Link href="/the-circuit" className="hover:text-[var(--color-ink)]">
              The Circuit
            </Link>
            <span>/</span>
            <span className="text-[var(--color-neon-pink)]">{name}</span>
          </nav>

          {/* Header */}
          <header className="mb-10">
            <span className="inline-block rounded-full border border-[var(--color-ink)] bg-[var(--color-cream)] px-3 py-1 text-[0.6rem] font-bold tracking-[0.15em] uppercase">
              {type}
            </span>
            <h1 className="font-funk mt-4 text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl">
              {name}
            </h1>
            <p className="mt-3 text-sm text-[var(--color-muted)]">
              {dates} · {location}
            </p>
          </header>

          {/* Featured image — framed, contained, matching field notes style */}
          {hasImage && (
            <figure className="mb-10">
              <div className="frame-ink relative aspect-[16/10] overflow-hidden">
                <Image
                  src={imageSrc!}
                  alt={imageAlt}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 768px"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-30 mix-blend-multiply`}
                  aria-hidden="true"
                />
                <div className="memphis-dots pointer-events-none absolute inset-0 opacity-15 mix-blend-overlay" />
              </div>
            </figure>
          )}

          {/* Description */}
          <p className="text-base leading-relaxed text-[var(--color-ink)]/80">{description}</p>

          {/* Key details */}
          <div className="mt-10 grid gap-4 border-t border-[var(--color-ink)]/15 pt-8 sm:grid-cols-2">
            {dates && (
              <div>
                <p className="text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-muted)]">
                  When
                </p>
                <p className="mt-1 text-sm">{dates}</p>
              </div>
            )}
            {location && (
              <div>
                <p className="text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-muted)]">
                  Where
                </p>
                <p className="mt-1 text-sm">{location}</p>
              </div>
            )}
            {region && (
              <div>
                <p className="text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-muted)]">
                  Region
                </p>
                <p className="mt-1 text-sm">{region}</p>
              </div>
            )}
            {relevance && (
              <div>
                <p className="text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-muted)]">
                  Fit score
                </p>
                <div className="mt-2 flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span
                      key={i}
                      className="h-2 w-2 rounded-full border border-[var(--color-ink)]"
                      style={{
                        background: i <= relevance ? "var(--color-mustard)" : "transparent",
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* External link */}
          {website && (
            <div className="mt-8">
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="frame-ink shadow-hard inline-flex items-center gap-2 bg-[var(--color-cream-warm)] px-6 py-3 text-sm font-semibold text-[var(--color-teal-frame)] underline-offset-4 hover:underline"
              >
                View official event listing &rarr;
              </a>
            </div>
          )}

          {/* WhatsApp CTA */}
          <div className="frame-ink shadow-hard mt-12 bg-[var(--color-vacation-mint)] p-8 text-center">
            <p className="font-display text-xl">Building a trip around this event?</p>
            <p className="mx-auto mt-3 max-w-md text-sm text-[var(--color-ink)]/80">
              We can arrange travel, accommodation at Panorama Guest House, and integration support
              around {name}. Tell us your dates.
            </p>
            <a
              href={`https://wa.me/27795236855?text=Hi%2C+I%27m+interested+in+building+a+trip+around+${encodeURIComponent(name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="frame-ink shadow-hard-mustard mt-6 inline-flex items-center justify-center rounded-full bg-[var(--color-mustard)] px-10 py-3 font-display text-sm font-semibold text-[var(--color-ink)]"
            >
              Plan on WhatsApp
            </a>
          </div>
        </div>

        {/* Related events */}
        {related.length > 0 && (
          <section className="border-t border-[var(--color-ink)]/15 px-5 py-16 md:px-8">
            <div className="mx-auto max-w-6xl">
              <h2 className="font-funk mb-8 text-center text-xl font-bold">More on the circuit</h2>
              <div className="grid gap-8 md:grid-cols-2">
                {related.map((e) => (
                  <EventCard key={e.id} event={e} />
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
