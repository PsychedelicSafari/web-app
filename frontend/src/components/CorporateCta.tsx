const perks = [
  "Screening before any facilitated experience we help arrange",
  "Integration support in every itinerary conversation",
  "You stay with vetted facilitators. No disintermediation.",
  "Plain-language legal context for South Africa and your home country",
];

export function CorporateCta() {
  return (
    <section className="border-b border-[var(--color-ink)] bg-[var(--color-navy-deep)] px-4 py-16 text-[var(--color-cream)] md:px-8 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <h2 className="font-display text-3xl leading-tight md:text-4xl">
            Show the world you mean{" "}
            <em className="not-italic underline decoration-[var(--color-mustard)]">business</em>.
          </h2>
          <p className="mt-6 font-display text-lg text-[var(--color-cream)]/90">
            Claim your place in a screened, integration-first network.
          </p>
          <ul className="mt-8 space-y-3 font-display text-sm leading-relaxed text-[var(--color-cream)]/85">
            {perks.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-[var(--color-mustard)]" aria-hidden="true">
                  •
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-center gap-6">
          <div className="frame-ink shadow-hard-cream w-full max-w-md rotate-1 bg-[#f0ebe3] p-8 text-[var(--color-ink)]">
            <p className="font-display text-center text-xl font-semibold">Psychedelic Safari®</p>
            <p className="mt-6 text-center font-display text-sm italic">Your name here</p>
            <p className="mt-2 text-center font-display text-xs text-[var(--color-muted)]">
              Chief Integration Liaison, Newlands Desk
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#territory"
              className="frame-ink rounded-full bg-[var(--color-pool-blue)] px-8 py-3 font-display text-sm font-semibold tracking-wide text-white"
            >
              Read the territory
            </a>
            <a
              href="#contact"
              className="frame-ink rounded-full bg-[var(--color-mustard)] px-8 py-3 font-display text-sm font-semibold tracking-wide text-[var(--color-ink)]"
            >
              Start an enquiry
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
