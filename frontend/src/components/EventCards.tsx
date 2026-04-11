import Link from "next/link";

import { EventCard } from "@/components/events/EventCard";
import { getPreviewEvents } from "@/lib/events";

export function EventCards() {
  const events = getPreviewEvents(6);

  return (
    <section
      id="events"
      className="bg-[var(--color-cream)] px-5 py-20 text-[var(--color-ink)] md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center md:mb-20">
          <p className="font-funk text-[0.65rem] font-bold tracking-[0.35em] text-[var(--color-neon-pink)] uppercase">
            <span className="text-[var(--color-neon-cyan)]">&#9670;</span> The circuit{" "}
            <span className="text-[var(--color-neon-cyan)]">&#9670;</span>
          </p>
          <h2 className="font-funk mt-4 text-3xl font-extrabold tracking-tight md:text-4xl">
            Events on the circuit
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[var(--color-muted)]">
            Festivals, ceremonies, and workshops across the region. We help you plan around what you
            already want to attend.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/the-circuit"
            className="font-funk text-sm font-bold tracking-wide text-[var(--color-neon-pink)] underline-offset-4 hover:underline"
          >
            See the full circuit &rarr;
          </Link>
        </div>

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
    </section>
  );
}
