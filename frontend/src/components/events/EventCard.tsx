import Image from "next/image";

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
  return (
    <article className="frame-ink shadow-hard flex flex-col overflow-hidden bg-[var(--color-cream-warm)] md:flex-row">
      <div className="relative h-44 shrink-0 overflow-hidden md:h-auto md:min-h-[200px] md:w-[42%]">
        <Image
          src={event.image}
          alt={event.imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 35vw"
        />
        <div
          className={`absolute inset-0 bg-gradient-to-br ${event.gradient} opacity-55 mix-blend-multiply`}
          aria-hidden="true"
        />
        <div className="memphis-dots pointer-events-none absolute inset-0 opacity-35 mix-blend-overlay" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span className="w-fit rounded-full border border-[var(--color-ink)] bg-[var(--color-cream)] px-3 py-1 text-[0.65rem] font-bold tracking-[0.15em] uppercase">
          {event.type}
        </span>
        <h3 className="font-display mt-4 text-xl">{event.name}</h3>
        <p className="mt-2 text-xs text-[var(--color-muted)]">
          {event.dates} · {event.location}
        </p>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">
          {event.description}
        </p>
        {event.note && (
          <p className="mt-3 text-xs italic text-[var(--color-muted)]">{event.note}</p>
        )}

        <div className="mt-6 flex items-center justify-between border-t border-[var(--color-ink)]/15 pt-4">
          <RelevanceDots score={event.relevance} />
          {event.href ? (
            <a
              href={event.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[var(--color-teal-frame)] underline-offset-4 hover:underline"
            >
              View event
            </a>
          ) : event.website ? (
            <a
              href={event.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[var(--color-teal-frame)] underline-offset-4 hover:underline"
            >
              View event
            </a>
          ) : (
            <a
              href="#contact"
              className="text-sm font-bold text-[var(--color-muted)] hover:text-[var(--color-ink)]"
            >
              Ask us
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
