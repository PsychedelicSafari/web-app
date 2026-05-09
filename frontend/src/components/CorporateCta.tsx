interface CorporateCtaData {
  headline?: string | null;
  subheading?: string | null;
  perks?: string[] | null;
  couponTitle?: string | null;
  couponDiscount?: string | null;
  couponDiscountLabel?: string | null;
  couponFinePrint?: string | null;
  cta1Label?: string | null;
  cta1Href?: string | null;
  cta2Label?: string | null;
  cta2Href?: string | null;
}

const DEFAULT_PERKS = [
  "We get to know you before we connect you with a facilitator.",
  "Integration support is built into every trip, not bolted on after.",
  "You work directly with the guides. We make the intro, then step back.",
  "We'll walk you through the legal landscape, plain English, no jargon.",
];

export function CorporateCta({ data }: { data?: CorporateCtaData | null }) {
  const headline = data?.headline ?? "Show us you take this work seriously.";
  const subheading =
    data?.subheading ??
    "Somewhere between a travel agency and a consciousness upgrade. We find that funny too.";
  const perks = data?.perks?.length ? data.perks : DEFAULT_PERKS;
  const couponTitle = data?.couponTitle ?? "The Safari Clipper";
  const couponDiscount = data?.couponDiscount ?? "30% OFF";
  const couponDiscountLabel = data?.couponDiscountLabel ?? "Changing your mind";
  const couponFinePrint =
    data?.couponFinePrint ??
    "Valid for one (1) perspective shift per person. Redeemable at any Psychedelic Safari experience in the Western Cape. Side effects may include unsolicited gratitude, prolonged eye contact with sunsets, and an inability to take yourself too seriously. Not valid with ego. See facilitator for details.";
  const cta1Label = data?.cta1Label ?? "Map the territory";
  const cta1Href = data?.cta1Href ?? "#territory";
  const cta2Label = data?.cta2Label ?? "Start an enquiry";
  const cta2Href = data?.cta2Href ?? "#contact";

  return (
    <section className="border-b border-[var(--color-ink)] bg-[var(--color-navy-deep)] px-4 py-16 text-[var(--color-cream)] md:px-8 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <h2 className="font-funk text-3xl font-extrabold leading-tight md:text-4xl">
            {headline.replace("seriously.", "")}
            <em className="not-italic text-[var(--color-neon-cyan)]">seriously</em>.
          </h2>
          <p className="mt-6 font-display text-lg text-[var(--color-cream)]/90">{subheading}</p>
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
          <div className="w-full max-w-md">
            <div className="flex items-center gap-2 px-1 pb-2">
              <span className="text-lg text-[var(--color-cream)]/50">✂</span>
              <div className="flex-1 border-t border-dashed border-[var(--color-cream)]/30" />
              <span className="font-mono text-[9px] tracking-[0.3em] text-[var(--color-cream)]/40 uppercase">
                clip &amp; save
              </span>
              <div className="flex-1 border-t border-dashed border-[var(--color-cream)]/30" />
            </div>

            <div className="relative overflow-hidden border-[3px] border-dashed border-[var(--color-ink)]/60 bg-[#f4efe7] p-5 text-[var(--color-ink)] md:p-7">
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage: "radial-gradient(circle, #000 0.5px, transparent 0.5px)",
                  backgroundSize: "6px 6px",
                }}
                aria-hidden="true"
              />
              <div className="relative flex items-start justify-between">
                <p className="font-funk text-[10px] font-bold tracking-[0.25em] text-[var(--color-muted)] uppercase">
                  {couponTitle}
                </p>
                <p className="font-mono text-[9px] tracking-[0.15em] text-[var(--color-muted)]">
                  No. 000001
                </p>
              </div>
              <div className="my-3 h-px bg-[var(--color-ink)]/20" />
              <div className="relative py-4 text-center">
                <p className="font-funk text-[0.65rem] font-bold tracking-[0.3em] text-[var(--color-ink)]/60 uppercase">
                  Redeem for
                </p>
                <p className="font-funk mt-1 text-5xl font-extrabold leading-none tracking-tight md:text-6xl">
                  {couponDiscount}
                </p>
                <p className="font-funk mt-2 text-sm font-bold tracking-[0.2em] text-[var(--color-neon-pink)] uppercase">
                  {couponDiscountLabel}
                </p>
              </div>
              <div className="my-3 h-px bg-[var(--color-ink)]/20" />
              <p className="relative text-center font-display text-[10px] leading-relaxed text-[var(--color-ink)]/55">
                {couponFinePrint}
              </p>
              <div className="relative mt-4 flex items-end justify-between">
                <p className="font-mono text-[8px] tracking-widest text-[var(--color-ink)]/35">
                  psychedelicsafari.guide
                </p>
                <div className="flex items-end gap-px" aria-hidden="true">
                  {[3, 5, 2, 4, 6, 2, 5, 3, 4, 2, 6, 3, 5, 4, 2, 3, 5, 6, 2, 4, 3, 5].map(
                    (h, idx) => (
                      <div
                        key={idx}
                        className="bg-[var(--color-ink)]/50"
                        style={{ width: "1px", height: `${h * 2 + 4}px` }}
                      />
                    ),
                  )}
                  <span className="ml-1 font-mono text-[7px] text-[var(--color-ink)]/35">
                    0 27795 23685 5
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={cta1Href}
              className="frame-ink rounded-full bg-[var(--color-pool-blue)] px-8 py-3 font-display text-sm font-semibold tracking-wide text-white"
            >
              {cta1Label}
            </a>
            <a
              href={cta2Href}
              className="frame-ink rounded-full bg-[var(--color-mustard)] px-8 py-3 font-display text-sm font-semibold tracking-wide text-[var(--color-ink)]"
            >
              {cta2Label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
