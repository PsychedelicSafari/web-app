import Image from "next/image";

import { capeImages } from "@/lib/cape-images";
import { urlFor } from "@/lib/sanity/image";
import type { SanityImageSource } from "@sanity/image-url";

interface SanityImage {
  asset?: SanityImageSource;
}

interface Stat {
  value?: string | null;
  label?: string | null;
}

interface TerritoryData {
  eyebrow?: string | null;
  heading?: string | null;
  figLabel?: string | null;
  italicSubheading?: string | null;
  bodyParagraph1?: string | null;
  bodyParagraph2?: string | null;
  baseCampLabel?: string | null;
  baseCampName?: string | null;
  baseCampAddress?: string | null;
  baseCampLinkLabel?: string | null;
  baseCampLinkHref?: string | null;
  mainImage?: SanityImage | null;
  mainImageAlt?: string | null;
  stats?: Stat[] | null;
}

const DEFAULT_STATS: Stat[] = [
  { value: "5+", label: "Years on the ground" },
  { value: "50+", label: "Sacred sites" },
  { value: "180°", label: "Views from base" },
  { value: "3", label: "CPT · JHB · DBN" },
];

export function Territory({ data }: { data?: TerritoryData | null }) {
  const eyebrow = data?.eyebrow ?? "The land";
  const heading = data?.heading ?? "The territory";
  const figLabel = data?.figLabel ?? "Fig. 4";
  const italicSubheading = data?.italicSubheading ?? "Base camp at the highest point in Newlands";
  const body1 =
    data?.bodyParagraph1 ??
    "Panorama Guest House sits at the highest point in Newlands, at the foothills of Table Mountain. Direct forest access into Table Mountain National Park and the Contour Path network.";
  const body2 =
    data?.bodyParagraph2 ??
    "180° views toward the ocean. 2.2km from Kirstenbosch. 14km from the cableway. Beyond Cape Town: relationships across Johannesburg, Durban, and the wider Cape.";
  const baseCampLabel = data?.baseCampLabel ?? "Base camp";
  const baseCampName = data?.baseCampName ?? "Panorama Guest House";
  const baseCampAddress = data?.baseCampAddress ?? "10 Orchard Heights, Newlands, Cape Town";
  const baseCampLinkLabel = data?.baseCampLinkLabel ?? "Visit the guest house";
  const baseCampLinkHref = data?.baseCampLinkHref ?? "https://www.panoramaguesthouse.com/";
  const stats = data?.stats?.length ? data.stats : DEFAULT_STATS;

  const imgSrc = data?.mainImage?.asset
    ? urlFor(data.mainImage as SanityImageSource)
        .width(1200)
        .url()
    : capeImages.lionsHead;
  const imgAlt = data?.mainImageAlt ?? "Lions Head and Signal Hill above Cape Town at sunset";

  return (
    <section
      id="territory"
      className="border-b border-[var(--color-ink)] bg-[var(--color-vacation-mint)] px-4 py-16 md:px-8 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-funk text-[0.65rem] font-bold tracking-[0.35em] text-[var(--color-neon-pink)] uppercase">
          <span aria-hidden>◆</span> {eyebrow} <span aria-hidden>◆</span>
        </p>
        <h2 className="font-funk mt-4 text-3xl font-extrabold md:text-4xl">{heading}</h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:items-start">
          <div className="space-y-6">
            <p className="font-display text-sm font-semibold tracking-[0.2em] text-[var(--color-muted)] uppercase">
              {figLabel}
            </p>
            <p className="font-display text-lg italic text-[var(--color-ink-soft)]">
              {italicSubheading}
            </p>
            <div className="space-y-4 text-sm leading-relaxed text-[var(--color-ink-soft)] md:text-base">
              <p>{body1}</p>
              <p>{body2}</p>
            </div>
            <div className="frame-ink-2 shadow-neon-cyan bg-[var(--color-cream)] p-6">
              <p className="font-funk text-[0.65rem] font-bold tracking-[0.2em] text-[var(--color-neon-cyan)] uppercase">
                {baseCampLabel}
              </p>
              <p className="font-display mt-2 text-lg">{baseCampName}</p>
              <p className="mt-2 text-sm text-[var(--color-muted)]">{baseCampAddress}</p>
              <a
                href={baseCampLinkHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block font-display text-sm font-semibold underline underline-offset-4"
              >
                {baseCampLinkLabel}
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <div className="frame-ink shadow-hard relative aspect-[600/380] overflow-hidden bg-[var(--color-cream)]">
              <Image
                src={imgSrc}
                alt={imgAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <div key={i} className="frame-ink bg-[var(--color-cream)] px-4 py-5">
                  <p className="font-display text-3xl font-semibold">{s.value}</p>
                  <p className="mt-1 text-xs text-[var(--color-muted)]">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
