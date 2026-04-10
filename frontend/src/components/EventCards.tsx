import Image from "next/image";

import { capeImages } from "@/lib/cape-images";

const events = [
  {
    id: "tankwa",
    name: "Tankwa Karoo Gathering",
    dates: "Late April – Early May 2026",
    location: "Tankwa Karoo, Northern Cape",
    type: "Transformational gathering",
    relevance: 5,
    description:
      "Radical self-expression in the Karoo desert. We help with itinerary planning, camp logistics, and adjacent experiences. Ask us for details.",
    note: "Invitation-only. We can connect you.",
    href: null,
    grad: "from-[#ff2d78]/80 to-[#4a0a28]",
    image: capeImages.waterfrontDusk,
    imageAlt: "Sunset light over Cape Town and the Atlantic",
  },
  {
    id: "phoenix-rising",
    name: "Phoenix Rising",
    dates: "15–19 April 2026",
    location: "Cape Town area",
    type: "Transformational gathering",
    relevance: 4,
    description:
      "Workshops, ceremonies, and community. A supported container without a full retreat commitment.",
    href: null,
    grad: "from-[#00e5cc]/70 to-[#0a3d38]",
    image: capeImages.boKaap,
    imageAlt: "Colourful Bo-Kaap neighbourhood, Cape Town",
  },
  {
    id: "ecstasis",
    name: "ECSTASIS — Movement Medicine",
    dates: "10–12 April 2026",
    location: "Spaanschemat River Rd, Cape Town",
    type: "Workshop",
    relevance: 4,
    description:
      "Three-day intensive with Ya'Acov Darling Khan. Somatic release and embodiment. Strong complement to plant medicine prep or integration.",
    href: "https://solocommunity.online/listing/ecstasis-intensive-movement-medicine-workshop-with-yaacov-darling-kahn/",
    grad: "from-[#ffb347]/80 to-[#5a3a10]",
    image: capeImages.harborBoats,
    imageAlt: "Victoria & Alfred Waterfront harbour, Cape Town",
  },
  {
    id: "organik",
    name: "Organik — Love Project",
    dates: "11 April 2026",
    location: "South Africa",
    type: "Festival",
    relevance: 4,
    description:
      "Dark psytrance and electronic music. Strong overlap with the network we move inside.",
    href: "https://psymedia.co.za/festival/organik-love-project/",
    grad: "from-[#5fb7b2] to-[#1a4a45]",
    image: capeImages.woodstockArt,
    imageAlt: "Street art mural, Woodstock, Cape Town",
  },
  {
    id: "soma-retreat",
    name: "Soma Hero Journey Retreat",
    dates: "4–5 April 2026",
    location: "2 Red Roman Way, Cape Town",
    type: "Ceremony retreat",
    relevance: 5,
    description:
      "Small-group plant medicine retreat with facilitation and overnight stay. We can help you prepare and integrate.",
    href: "https://solocommunity.online/listing/small-group-overnight-retreat-soma-hero-journey-psilocybin-mushrooms-5-gr/",
    grad: "from-[#2a1a4a] to-[#0a0a14]",
    image: capeImages.beachCove,
    imageAlt: "Turquoise bay and boulders, Cape Town coastline",
  },
  {
    id: "habitat",
    name: "Habitat – Whisper in the Woods",
    dates: "28–29 March 2026",
    location: "South Africa",
    type: "Festival",
    relevance: 4,
    description: "Psytrance and progressive electronic music with a forest gathering vibe.",
    href: "https://psymedia.co.za/festival/habitat-whisper-in-the-woods/",
    grad: "from-[#1e4a3a] to-[#0a1a12]",
    image: capeImages.alphenTrail,
    imageAlt: "Shaded forest trail with rocks, Cape Town",
  },
];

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

export function EventCards() {
  return (
    <section
      id="events"
      className="bg-[var(--color-cream)] px-5 py-20 text-[var(--color-ink)] md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center md:mb-20">
          <p className="font-funk text-[0.65rem] font-bold tracking-[0.35em] text-[var(--color-neon-pink)] uppercase">
            <span className="text-[var(--color-neon-cyan)]">◆</span> The circuit{" "}
            <span className="text-[var(--color-neon-cyan)]">◆</span>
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
            <article
              key={event.id}
              className="frame-ink shadow-hard flex flex-col overflow-hidden bg-[var(--color-cream-warm)] md:flex-row"
            >
              <div className="relative h-44 shrink-0 overflow-hidden md:h-auto md:min-h-[200px] md:w-[42%]">
                <Image
                  src={event.image}
                  alt={event.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 35vw"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${event.grad} opacity-55 mix-blend-multiply`}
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
          ))}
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
