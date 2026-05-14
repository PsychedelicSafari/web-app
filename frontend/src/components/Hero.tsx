// Hero — homepage hero section. All copy comes from the heroSection singleton.

import { DitherField } from "@/components/DitherField";
import { TableMountain } from "@/components/TableMountain";
import type { HeroSectionData } from "@/lib/sanity/types/home";

const DEFAULTS = {
  stampLeft: "Cape Town",
  stampRight: "South Africa",
  headlineWord1: "Psychedelic",
  headlineWord2: "Safari",
  subCopy:
    "A screened guide network for forest walks, sacred sites, and the conscious festival circuit. Five years on the ground, several egos gently resolved.",
  primaryCtaLabel: "Book a private tour",
  primaryCtaHref: "#register",
  secondaryCtaLabel: "See the circuit →",
  secondaryCtaHref: "#circuit",
  chips: ["Licensed guide", "Screening-first", "5+ years on the ground"],
};

export function Hero({ data }: { data: HeroSectionData | null }) {
  const stampLeft = data?.stampLeft?.trim() || DEFAULTS.stampLeft;
  const stampRight = data?.stampRight?.trim() || DEFAULTS.stampRight;
  const headlineWord1 = data?.headlineWord1?.trim() || DEFAULTS.headlineWord1;
  const headlineWord2 = data?.headlineWord2?.trim() || DEFAULTS.headlineWord2;
  const subCopy = data?.subCopy?.trim() || DEFAULTS.subCopy;
  const primaryCtaLabel = data?.primaryCtaLabel?.trim() || DEFAULTS.primaryCtaLabel;
  const primaryCtaHref = data?.primaryCtaHref?.trim() || DEFAULTS.primaryCtaHref;
  const secondaryCtaLabel = data?.secondaryCtaLabel?.trim() || DEFAULTS.secondaryCtaLabel;
  const secondaryCtaHref = data?.secondaryCtaHref?.trim() || DEFAULTS.secondaryCtaHref;
  const chips = data?.chips && data.chips.length > 0 ? data.chips : DEFAULTS.chips;

  return (
    <section className="hero" id="top">
      <TableMountain />
      <DitherField enabled={true} />
      <div className="hero-mix" aria-hidden="true" />
      <div className="hero-scanlines" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-stamp">
          <span className="glow-cyan">{stampLeft}</span>
          <span aria-hidden="true" style={{ opacity: 0.5 }}>
            ·
          </span>
          <span className="glow-pink">{stampRight}</span>
        </div>

        <h1 className="hero-headline">
          <span className="chrome">{headlineWord1}</span>
          <span className="chrome">{headlineWord2}</span>
        </h1>

        <p className="hero-sub">{subCopy}</p>

        <div className="hero-ctas">
          <a className="btn btn-primary btn-lg" href={primaryCtaHref}>
            {primaryCtaLabel}
          </a>
          <a className="btn btn-ghost btn-lg" href={secondaryCtaHref}>
            {secondaryCtaLabel}
          </a>
        </div>

        <ul className="hero-chips" aria-label="Credentials">
          {chips.flatMap((chip, i) => {
            const items = [<li key={`chip-${i}`}>{chip}</li>];
            if (i < chips.length - 1) {
              items.push(
                <li
                  key={`sep-${i}`}
                  aria-hidden="true"
                  className={i % 2 === 0 ? "sep" : "sep pink"}
                >
                  ◆
                </li>,
              );
            }
            return items;
          })}
        </ul>
      </div>

      <div className="hero-rainbow-bottom" aria-hidden="true" />
    </section>
  );
}
