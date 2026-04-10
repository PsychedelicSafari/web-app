const perks = [
  "Screening before any facilitated experience we help arrange",
  "Integration support in every itinerary conversation",
  "You work directly with vetted facilitators. We connect, we don't replace.",
  "Plain-language legal context for South Africa and your home country",
];

export function CorporateCta() {
  return (
    <section className="border-b border-[var(--color-ink)] bg-[var(--color-navy-deep)] px-4 py-16 text-[var(--color-cream)] md:px-8 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <h2 className="font-funk text-3xl font-extrabold leading-tight md:text-4xl">
            Show us you take this work{" "}
            <em className="not-italic text-[var(--color-neon-cyan)]">seriously</em>.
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
          <div className="frame-ink-2 shadow-hard-pink w-full max-w-md rotate-1 bg-[#f0ebe3] px-8 py-10 text-[var(--color-ink)]">
            {/* Top rule */}
            <div className="mx-auto mb-6 h-[2px] w-16 bg-[var(--color-neon-pink)]" />

            <p className="font-funk text-center text-3xl font-extrabold uppercase tracking-[0.15em]">
              Psychedelic
            </p>
            <p className="font-funk text-center text-3xl font-extrabold uppercase tracking-[0.15em]">
              Safari
            </p>

            {/* Divider */}
            <div className="mx-auto my-4 h-px w-full bg-[var(--color-ink)]/30" />

            <p className="text-center font-display text-xs italic leading-relaxed text-[var(--color-muted)]">
              Go further. Come back different.
            </p>

            <div className="mx-auto mt-5 h-px w-full bg-[var(--color-ink)]/30" />

            <div className="mt-5 flex justify-between font-display text-[10px] uppercase tracking-[0.2em] text-[var(--color-muted)]">
              <span>Small groups</span>
              <span>Vetted guides</span>
              <span>Built for you</span>
            </div>

            {/* Bottom rule */}
            <div className="mx-auto mt-6 h-[2px] w-16 bg-[var(--color-neon-cyan)]" />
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
