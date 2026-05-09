"use client";

import Image from "next/image";
import { useState } from "react";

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
  const [expanded, setExpanded] = useState(false);
  const hasImage = Boolean(event.image);

  return (
    <article className="frame-ink shadow-hard flex flex-col overflow-hidden bg-[var(--color-cream-warm)] md:flex-row">
      {/* Image panel — fixed aspect, no stretching */}
      <div className="relative h-52 shrink-0 overflow-hidden md:h-auto md:w-[40%]">
        {hasImage ? (
          <Image
            src={event.image}
            alt={event.imageAlt}
            fill
            className="object-cover"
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
        <h3 className="font-display mt-4 text-xl">{event.name}</h3>
        <p className="mt-2 text-xs text-[var(--color-muted)]">
          {event.dates} · {event.location}
        </p>

        {/* Description — clamped by default, full when expanded */}
        <p
          className={`mt-4 flex-1 text-sm leading-relaxed text-[var(--color-muted)] ${expanded ? "" : "line-clamp-3"}`}
        >
          {event.description}
        </p>

        {/* Expanded detail panel */}
        {expanded && (
          <div className="mt-4 space-y-3 border-t border-[var(--color-ink)]/10 pt-4 text-sm text-[var(--color-muted)]">
            {event.website && (
              <p>
                <span className="font-semibold text-[var(--color-ink)]">Event listing: </span>
                <a
                  href={event.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-[var(--color-teal-frame)]"
                >
                  {event.website.replace(/^https?:\/\//, "")}
                </a>
              </p>
            )}
            {event.dates && (
              <p>
                <span className="font-semibold text-[var(--color-ink)]">When: </span>
                {event.dates}
              </p>
            )}
            {event.location && (
              <p>
                <span className="font-semibold text-[var(--color-ink)]">Where: </span>
                {event.location}
              </p>
            )}
          </div>
        )}

        {/* Footer row */}
        <div className="mt-6 flex items-center justify-between border-t border-[var(--color-ink)]/15 pt-4">
          <RelevanceDots score={event.relevance} />
          <div className="flex items-center gap-4">
            <button
              onClick={() => setExpanded((v) => !v)}
              className="text-xs text-[var(--color-muted)] underline-offset-4 hover:underline"
            >
              {expanded ? "Close" : "More info"}
            </button>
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
      </div>
    </article>
  );
}
