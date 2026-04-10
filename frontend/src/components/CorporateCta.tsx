const perks = [
  "Everyone is screened before we connect them with a facilitator.",
  "Integration support is built into every trip, not bolted on after.",
  "You work directly with the guides. We make the intro, then step back.",
  "We'll walk you through the legal landscape, plain English, no jargon.",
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
          <div className="frame-ink-2 shadow-hard-pink w-full max-w-lg rotate-1 bg-[#f0ebe3] px-10 py-8 text-[var(--color-ink)]">
            {/* Name - bold, top center */}
            <p className="font-funk text-center text-xl font-extrabold uppercase tracking-wide md:text-2xl">
              Psychedelic Safari
            </p>

            {/* Subtitle */}
            <p className="mt-1 text-center font-display text-xs uppercase tracking-[0.25em] text-[var(--color-muted)]">
              Where the map ends, the real journey starts.
            </p>

            {/* Spacer */}
            <div className="mt-12" />

            {/* Two columns at the bottom, like Frank Shor's card */}
            <div className="flex items-end justify-between">
              <div className="font-display text-xs leading-relaxed">
                <p className="font-semibold">Curated tours</p>
                <p>Screening-first</p>
                <p>Integration support</p>
                <p>Vetted facilitators</p>
              </div>
              <div className="text-right font-display text-xs leading-relaxed">
                <p className="font-semibold">Newlands Forest</p>
                <p>Cape Town</p>
                <p>South Africa</p>
                <p className="text-[var(--color-neon-pink)]">psychedelicsafari.guide</p>
              </div>
            </div>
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
