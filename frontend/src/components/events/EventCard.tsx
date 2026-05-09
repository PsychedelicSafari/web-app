import Image from "next/image";
import Link from "next/link";

import type { SiteEvent } from "@/lib/events";

function RelevanceDots({ score }: { score: number }) {
  return (
    <div className="flex gap-1" aria-label={`Relevance: ${score} of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className="h-2 w-2 rounded-full border border-[var(--color-ink)]"
          style={{
            background: i <= score ? "var(--color-mustard)" : "transparent",
          }}
        />
      ))}
    </div>
  );
}

export function EventCard({ event }: { event: SiteEvent }) {
  const hasImage = Boolean(event.image);

  return (
    <Link
      href={`/the-circuit/${event.slug}`}
      className="frame-ink shadow-hard group flex flex-col overflow-hidden bg-[var(--color-cream-warm)] transition-shadow hover:shadow-hard-mustard md:flex-row"
    >
      {/* Image panel — fixed aspect, stretches to fill card height */}
      <div className="relative h-52 shrink-0 overflow-hidden md:h-auto md:w-[40%]">
        {hasImage ? (
          <Image
            src={event.image}
            alt={event.imageAlt}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 35vw"
          />
        ) : null}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${event.gradient} ${hasImage ? "opacity-55 mix-blend-multiply" : "opacity-90"}`}
          aria-hidden="true"
        />
        <div className="memphis-dots pointer-events-none absolute inset-0 opacity-35 mix-blend-overlay" />
      </div>

      {/* Content panel */}
      <div className="flex flex-1 flex-col p-6">
        <span className="w-fit rounded-full border border-[var(--color-ink)] bg-[var(--color-cream)] px-3 py-1 text-[0.65rem] font-bold tracking-[0.15em] uppercase">
          {event.type}
        </span>
        <h3 className="font-display mt-4 text-xl group-hover:text-[var(--color-neon-pink)]">
          {event.name}
        </h3>
        <p className="mt-2 text-xs text-[var(--color-muted)]">
          {event.dates} · {event.location}
        </p>
        <p className="mt-4 flex-1 line-clamp-3 text-sm leading-relaxed text-[var(--color-muted)]">
          {event.description}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-[var(--color-ink)]/15 pt-4">
          <RelevanceDots score={event.relevance} />
          <span className="text-sm font-semibold text-[var(--color-teal-frame)] underline-offset-4 group-hover:underline">
            View event &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
