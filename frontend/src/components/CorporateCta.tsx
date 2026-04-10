const perks = [
  "We get to know you before we connect you with a facilitator.",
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
          {/* Coupon — vacation.inc clipper style */}
          <div className="w-full max-w-lg rotate-1">
            {/* Scissors + title */}
            <p className="mb-2 text-center font-display text-sm tracking-wide text-[var(--color-cream)]/60">
              The Safari Clipper ✂
            </p>

            {/* Coupon card — dashed border like a cut-out */}
            <div className="border-2 border-dashed border-[var(--color-cream)]/40 bg-[#f0ebe3] p-6 text-[var(--color-ink)] md:p-8">
              {/* Barcode-style number */}
              <p className="text-right font-mono text-[10px] tracking-widest text-[var(--color-muted)]">
                No. 000001
              </p>

              {/* Main offer */}
              <div className="mt-2 text-center">
                <p className="font-funk text-4xl font-extrabold leading-none md:text-5xl">
                  30% OFF
                </p>
                <p className="font-funk mt-1 text-sm font-bold uppercase tracking-[0.2em] text-[var(--color-neon-pink)]">
                  Changing your mind
                </p>
              </div>

              {/* Divider */}
              <div className="mx-auto my-5 h-px w-full bg-[var(--color-ink)]/15" />

              {/* Fine print — the joke */}
              <p className="text-center font-display text-[11px] leading-relaxed text-[var(--color-muted)]">
                Valid for one (1) perspective shift per person. Redeemable at any Psychedelic Safari
                experience in the Western Cape. Side effects may include unsolicited gratitude,
                prolonged eye contact with sunsets, and an inability to take yourself too seriously.
                Not valid with ego. See facilitator for details. psychedelicsafari.guide
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#territory"
              className="frame-ink rounded-full bg-[var(--color-pool-blue)] px-8 py-3 font-display text-sm font-semibold tracking-wide text-white"
            >
              Map the territory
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
