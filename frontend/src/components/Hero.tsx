import Image from "next/image";

import { HeroCapeImage } from "@/components/HeroCapeImage";
import { capeImages } from "@/lib/cape-images";

export function Hero() {
  const headline = "Curated wellness tourism in Southern Africa";

  return (
    <div className="bg-[var(--color-cream)] text-[var(--color-ink)]">
      {/* Visual band: vacation-style saturated leisure photo feel (gradient + grain, optional licensed image) */}
      <section className="relative min-h-[min(72vh,720px)] overflow-hidden border-b border-[var(--color-ink)]">
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#c76b7e] via-[#8b3d4f] to-[#4a2840]"
          aria-hidden="true"
        />
        <div className="absolute inset-0">
          <HeroCapeImage />
        </div>
        <div className="grain absolute inset-0 mix-blend-overlay" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex min-h-[min(72vh,720px)] max-w-5xl flex-col items-center justify-center px-5 pb-20 pt-12 text-center md:px-8">
          <p className="font-display text-sm font-medium tracking-[0.2em] text-white/95 uppercase md:text-base">
            Cape Town, South Africa
          </p>
          <p className="font-display mt-6 max-w-xl text-2xl leading-tight font-semibold text-white md:text-3xl">
            Psychedelic Safari®
          </p>
          <p className="mt-4 max-w-lg font-display text-lg italic text-white/90 md:text-xl">
            &ldquo;{headline}&rdquo;
          </p>
          <a
            href="#tours"
            className="frame-ink shadow-hard-mustard mt-10 inline-flex rounded-full bg-[var(--color-mustard)] px-10 py-3 font-display text-xs font-semibold tracking-[0.18em] text-[var(--color-ink)] uppercase hover:-translate-y-0.5 md:text-sm"
          >
            Book a private tour
          </a>
        </div>
      </section>

      {/* Repeated serif headline block (vacation.inc stacks the same line twice) */}
      <section className="border-b border-[var(--color-ink)] bg-[var(--color-cream)] px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-display text-[clamp(1.75rem,5vw,3rem)] font-semibold leading-[1.1] tracking-tight">
            &ldquo;{headline}&rdquo;
          </h1>
          <p className="font-display mt-6 text-[clamp(1.5rem,4vw,2.5rem)] font-medium leading-tight text-[var(--color-ink-soft)]">
            &ldquo;{headline}&rdquo;
          </p>
          <p className="mx-auto mt-10 max-w-2xl text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
            A small, screened guide network for forest walks, sacred sites, and the conscious
            festival circuit. Five years on the ground from Newlands Forest across Southern Africa.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2 text-xs font-medium tracking-[0.08em] text-[var(--color-muted)] uppercase">
            <span>Licensed guide</span>
            <span aria-hidden="true" className="text-[var(--color-ink)]/30">
              ·
            </span>
            <span>Screening-first</span>
            <span aria-hidden="true" className="text-[var(--color-ink)]/30">
              ·
            </span>
            <span>5+ years on the ground</span>
          </div>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#tours"
              className="frame-ink shadow-hard inline-flex rounded-full bg-[var(--color-mustard)] px-12 py-3.5 font-display text-xs font-semibold tracking-[0.2em] text-[var(--color-ink)] uppercase"
            >
              Book a private tour
            </a>
            <a
              href="#events"
              className="font-display text-sm underline decoration-[var(--color-teal-frame)] decoration-2 underline-offset-4"
            >
              See the circuit
            </a>
          </div>

          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-2 sm:gap-3">
            <figure className="frame-ink relative aspect-[4/3] overflow-hidden bg-[var(--color-vacation-mint)]">
              <Image
                src={capeImages.muizenbergBeach}
                alt="Colourful beach huts on Muizenberg beach, Cape Town"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 280px"
              />
            </figure>
            <figure className="frame-ink relative aspect-[4/3] overflow-hidden bg-[var(--color-vacation-mint)]">
              <Image
                src={capeImages.booKaapStreet}
                alt="Brightly painted houses in Bo-Kaap, Cape Town"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 280px"
              />
            </figure>
            <figure className="frame-ink relative aspect-[4/3] overflow-hidden bg-[var(--color-vacation-mint)]">
              <Image
                src={capeImages.colorfulHouses}
                alt="Colourful Cape Town street facades"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 280px"
              />
            </figure>
          </div>
        </div>
      </section>
    </div>
  );
}
