import Image from "next/image";

import { HeroCapeImage } from "@/components/HeroCapeImage";
import { capeImages } from "@/lib/cape-images";
import { urlFor } from "@/lib/sanity/image";
import type { SanityImageSource } from "@sanity/image-url";

interface SanityHeroImage {
  asset?: SanityImageSource;
}

interface SubHeroImage {
  image?: SanityHeroImage | null;
  alt?: string | null;
}

interface HeroData {
  badgeLeft?: string | null;
  badgeRight?: string | null;
  heroCtaLabel?: string | null;
  heroCtaHref?: string | null;
  heroImage?: SanityHeroImage | null;
  subHeroBody?: string | null;
  subHeroChips?: string[] | null;
  subHeroPrimaryCtaLabel?: string | null;
  subHeroPrimaryCtaHref?: string | null;
  subHeroSecondaryLabel?: string | null;
  subHeroSecondaryHref?: string | null;
  subHeroImages?: SubHeroImage[] | null;
}

const DEFAULT_CHIPS = ["Licensed guide", "Screening-first", "5+ years on the ground"];

const DEFAULT_GRID_IMAGES = [
  { src: capeImages.muizenbergBeach, alt: "Colourful beach huts on Muizenberg beach, Cape Town" },
  { src: capeImages.booKaapStreet, alt: "Brightly painted houses in Bo-Kaap, Cape Town" },
  { src: capeImages.colorfulHouses, alt: "Colourful Cape Town street facades" },
];

export function Hero({ data }: { data?: HeroData | null }) {
  const badgeLeft = data?.badgeLeft ?? "Cape Town";
  const badgeRight = data?.badgeRight ?? "South Africa";
  const heroCtaLabel = data?.heroCtaLabel ?? "Book a private tour";
  const heroCtaHref = data?.heroCtaHref ?? "#tours";
  const subHeroBody =
    data?.subHeroBody ??
    "A screened guide network for forest walks, sacred sites, and the conscious festival circuit. Five years on the ground, zero ceremonies skipped, several egos gently resolved.";
  const chips = data?.subHeroChips?.length ? data.subHeroChips : DEFAULT_CHIPS;
  const primaryCtaLabel = data?.subHeroPrimaryCtaLabel ?? "Book a private tour";
  const primaryCtaHref = data?.subHeroPrimaryCtaHref ?? "#tours";
  const secondaryLabel = data?.subHeroSecondaryLabel ?? "See the circuit";
  const secondaryHref = data?.subHeroSecondaryHref ?? "#events";

  const gridImages = data?.subHeroImages?.length
    ? data.subHeroImages.map((img, i) => ({
        src: img.image?.asset
          ? urlFor(img.image as SanityImageSource)
              .width(560)
              .url()
          : (DEFAULT_GRID_IMAGES[i]?.src ?? ""),
        alt: img.alt ?? DEFAULT_GRID_IMAGES[i]?.alt ?? "",
        sanity: !!img.image?.asset,
      }))
    : DEFAULT_GRID_IMAGES.map((img) => ({ ...img, sanity: false }));

  const hasSanityHero = !!data?.heroImage?.asset;

  return (
    <div className="bg-[var(--color-cream)] text-[var(--color-ink)]">
      <section className="relative min-h-[min(72vh,720px)] overflow-hidden border-b border-[var(--color-ink)]">
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#2a0f3f] via-[#6a2cb5] to-[#c23b78]"
          aria-hidden="true"
        />
        <div className="absolute inset-0">
          {hasSanityHero ? (
            <Image
              src={urlFor(data!.heroImage as SanityImageSource)
                .width(1600)
                .url()}
              alt="Psychedelic Safari — Cape Town"
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          ) : (
            <HeroCapeImage />
          )}
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-b from-white/35 via-white/12 to-white/28"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#2a0f3f]/60 via-[#c23b78]/40 to-[#ff7a2a]/35 mix-blend-overlay"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1a0a25]/70 via-transparent to-transparent"
          aria-hidden="true"
        />
        <div className="pattern-scanlines absolute inset-0 opacity-20" aria-hidden="true" />
        <div className="grain absolute inset-0 mix-blend-overlay" aria-hidden="true" />
        <div className="bar-rainbow absolute right-0 bottom-0 left-0 h-[3px]" aria-hidden="true" />

        <div className="relative z-10 mx-auto flex min-h-[min(72vh,720px)] max-w-5xl flex-col items-center justify-center px-5 pb-20 pt-12 text-center md:px-8">
          <p className="font-funk text-sm font-bold tracking-[0.28em] uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)] md:text-lg md:tracking-[0.32em] lg:text-xl">
            <span className="text-glow-cyan">{badgeLeft}</span>
            <span className="mx-2 text-white/50">·</span>
            <span className="text-glow-pink">{badgeRight}</span>
          </p>
          <h1 className="font-funk mt-8 text-[clamp(2rem,6vw,4rem)] font-extrabold leading-[1.02] tracking-tight drop-shadow-[0_3px_20px_rgba(0,0,0,0.7)]">
            <span className="text-chrome block">Psychedelic</span>
            <span className="text-chrome block">Safari</span>
          </h1>
          <a
            href={heroCtaHref}
            className="frame-ink-2 shadow-hard-pink mt-10 inline-flex rounded-full bg-[var(--color-mustard)] px-10 py-3.5 font-funk text-xs font-bold tracking-[0.18em] text-[var(--color-ink)] uppercase hover:-translate-y-0.5"
          >
            {heroCtaLabel}
          </a>
        </div>
      </section>

      <section className="border-b border-[var(--color-ink)] bg-[var(--color-cream)] px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
            {subHeroBody}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs font-bold tracking-[0.1em] text-[var(--color-muted)] uppercase">
            {chips.map((chip, i) => (
              <>
                <span key={chip} className="font-funk">
                  {chip}
                </span>
                {i < chips.length - 1 && (
                  <span
                    key={`sep-${i}`}
                    aria-hidden="true"
                    className={
                      i % 2 === 0
                        ? "text-[var(--color-neon-pink)]"
                        : "text-[var(--color-neon-cyan)]"
                    }
                  >
                    ◆
                  </span>
                )}
              </>
            ))}
          </div>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={primaryCtaHref}
              className="frame-ink shadow-hard inline-flex rounded-full bg-[var(--color-mustard)] px-12 py-3.5 font-funk text-xs font-bold tracking-[0.2em] text-[var(--color-ink)] uppercase"
            >
              {primaryCtaLabel}
            </a>
            <a
              href={secondaryHref}
              className="font-funk text-sm font-semibold text-[var(--color-neon-pink)] underline decoration-[var(--color-neon-cyan)] decoration-2 underline-offset-4"
            >
              {secondaryLabel}
            </a>
          </div>

          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-2 sm:gap-3">
            {gridImages.slice(0, 3).map((img, i) => (
              <figure
                key={i}
                className="frame-ink shadow-hard relative aspect-[4/3] overflow-hidden bg-[var(--color-vacation-mint)]"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 33vw, 280px"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
