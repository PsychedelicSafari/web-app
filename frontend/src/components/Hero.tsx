import Image from "next/image";

import { HeroCapeImage } from "@/components/HeroCapeImage";
import { capeImages } from "@/lib/cape-images";

export function Hero() {
  return (
    <div className="bg-[var(--color-cream)] text-[var(--color-ink)]">
      {/* Visual band: sunset gradient overlay for Miami Vice vibe */}
      <section className="relative min-h-[min(72vh,720px)] overflow-hidden border-b border-[var(--color-ink)]">
        {/* Base gradient fallback */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#2a0f3f] via-[#6a2cb5] to-[#c23b78]"
          aria-hidden="true"
        />
        {/* Photo layer */}
        <div className="absolute inset-0">
          <HeroCapeImage />
        </div>
        {/* Slight white wash for readability over busy pool / sky */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-white/35 via-white/12 to-white/28"
          aria-hidden="true"
        />
        {/* Sunset overlay — the Miami Vice color grade */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#2a0f3f]/60 via-[#c23b78]/40 to-[#ff7a2a]/35 mix-blend-overlay"
          aria-hidden="true"
        />
        {/* Warm bottom fade for text legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1a0a25]/70 via-transparent to-transparent"
          aria-hidden="true"
        />
        {/* Subtle scanline texture — CRT / 80s feel */}
        <div className="pattern-scanlines absolute inset-0 opacity-20" aria-hidden="true" />
        {/* Grain */}
        <div className="grain absolute inset-0 mix-blend-overlay" aria-hidden="true" />

        {/* Thin accent bar — bottom only, subtle */}
        <div className="bar-rainbow absolute right-0 bottom-0 left-0 h-[3px]" aria-hidden="true" />

        {/* Soft white wash behind CTA for legibility */}
        <div
          className="absolute inset-0 z-[5] bg-gradient-to-b from-transparent via-white/40 to-transparent"
          style={{ top: "25%", bottom: "10%" }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex min-h-[min(72vh,720px)] max-w-5xl flex-col items-center justify-center px-5 pb-20 pt-12 text-center md:px-8">
          <p className="font-funk text-sm font-bold tracking-[0.28em] uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)] md:text-lg md:tracking-[0.32em] lg:text-xl">
            <span className="text-glow-cyan">Cape Town</span>
            <span className="mx-2 text-white/50">·</span>
            <span className="text-glow-pink">South Africa</span>
          </p>
          <h1 className="font-funk mt-8 text-[clamp(2rem,6vw,4rem)] font-extrabold leading-[1.02] tracking-tight drop-shadow-[0_3px_20px_rgba(0,0,0,0.7)]">
            <span className="text-chrome block">Psychedelic</span>
            <span className="text-chrome block">Safari</span>
          </h1>
          <a
            href="#tours"
            className="frame-ink-2 shadow-hard-pink mt-10 inline-flex rounded-full bg-[var(--color-mustard)] px-10 py-3.5 font-funk text-xs font-bold tracking-[0.18em] text-[var(--color-ink)] uppercase hover:-translate-y-0.5"
          >
            Book a private tour
          </a>
        </div>
      </section>

      {/* Sub-hero editorial band — description + photos */}
      <section className="border-b border-[var(--color-ink)] bg-[var(--color-cream)] px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
            A small, screened guide network for forest walks, sacred sites, and the conscious
            festival circuit. Five years on the ground from Newlands Forest across Southern Africa.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs font-bold tracking-[0.1em] text-[var(--color-muted)] uppercase">
            <span className="font-funk">Licensed guide</span>
            <span aria-hidden="true" className="text-[var(--color-neon-pink)]">
              ◆
            </span>
            <span className="font-funk">Screening-first</span>
            <span aria-hidden="true" className="text-[var(--color-neon-cyan)]">
              ◆
            </span>
            <span className="font-funk">5+ years on the ground</span>
          </div>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#tours"
              className="frame-ink shadow-hard inline-flex rounded-full bg-[var(--color-mustard)] px-12 py-3.5 font-funk text-xs font-bold tracking-[0.2em] text-[var(--color-ink)] uppercase"
            >
              Book a private tour
            </a>
            <a
              href="#events"
              className="font-funk text-sm font-semibold text-[var(--color-neon-pink)] underline decoration-[var(--color-neon-cyan)] decoration-2 underline-offset-4"
            >
              See the circuit
            </a>
          </div>

          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-2 sm:gap-3">
            <figure className="frame-ink shadow-hard relative aspect-[4/3] overflow-hidden bg-[var(--color-vacation-mint)]">
              <Image
                src={capeImages.muizenbergBeach}
                alt="Colourful beach huts on Muizenberg beach, Cape Town"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 280px"
              />
            </figure>
            <figure className="frame-ink shadow-hard relative aspect-[4/3] overflow-hidden bg-[var(--color-vacation-mint)]">
              <Image
                src={capeImages.booKaapStreet}
                alt="Brightly painted houses in Bo-Kaap, Cape Town"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 280px"
              />
            </figure>
            <figure className="frame-ink shadow-hard relative aspect-[4/3] overflow-hidden bg-[var(--color-vacation-mint)]">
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
