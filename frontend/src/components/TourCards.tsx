import Image from "next/image";

import { capeImages } from "@/lib/cape-images";
import { urlFor } from "@/lib/sanity/image";
import type { SanityImageSource } from "@sanity/image-url";

interface SanityImage {
  asset?: SanityImageSource;
}

interface IndexRow {
  id?: string | null;
  name?: string | null;
  meta?: string | null;
  href?: string | null;
}

interface TourIndexData {
  yearLabel?: string | null;
  footerNote?: string | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  indexRows?: IndexRow[] | null;
}

interface TourCard {
  _id: string;
  label?: string | null;
  name?: string | null;
  tagline?: string | null;
  duration?: string | null;
  groupSize?: string | null;
  price?: string | null;
  priceUnit?: string | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  ctaExternal?: boolean | null;
  image?: SanityImage | null;
  imageAlt?: string | null;
}

interface TourCardsProps {
  indexData?: TourIndexData | null;
  cards?: TourCard[] | null;
}

const DEFAULT_INDEX_ROWS: IndexRow[] = [
  {
    id: "a",
    name: "Kirstenbosch Wild Side",
    meta: "Half day · from R300 / hr",
    href: "https://www.viator.com/tours/Cape-Town/Explore-the-wild-side-of-Kirstenbosch-Gardens/d318-5529942P2",
  },
  {
    id: "b",
    name: "Half-Day Peninsula Safari",
    meta: "Private · from R2,000 / group",
    href: "https://wa.me/27795236855?text=Half-Day%20Peninsula%20Safari",
  },
  {
    id: "c",
    name: "Full-Day Private Safari",
    meta: "Private · from R3,000 / group",
    href: "https://wa.me/27795236855?text=Full-Day%20Private%20Safari",
  },
  { id: "d", name: "Custom festival itinerary", meta: "By arrangement", href: "#contact" },
];

const DEFAULT_CARDS = [
  {
    _id: "forest-walk",
    label: "Signature tour",
    name: "Kirstenbosch Wild Side",
    tagline: "Wild edges of Kirstenbosch: indigenous forest and Afro Temperate biodiversity.",
    duration: "Half day",
    groupSize: "Up to 6",
    price: "R300",
    priceUnit: "per hour",
    ctaLabel: "Book on Viator",
    ctaHref:
      "https://www.viator.com/tours/Cape-Town/Explore-the-wild-side-of-Kirstenbosch-Gardens/d318-5529942P2",
    ctaExternal: true,
    image: null,
    imageAlt: "Forest trail and boulders near Cape Town",
    localImage: capeImages.alphenTrail,
    grad: "from-[#6a9e8e] to-[#3d6b5c]",
  },
  {
    _id: "half-day",
    label: "Most popular",
    name: "Half-Day Peninsula Safari",
    tagline: "Sacred sites, mountain paths, and coastline in one focused half day.",
    duration: "4–5 hours",
    groupSize: "Up to 3",
    price: "R2,000",
    priceUnit: "per group",
    ctaLabel: "WhatsApp",
    ctaHref:
      "https://wa.me/27795236855?text=Hi%2C+I%27m+interested+in+the+Half-Day+Peninsula+Safari",
    ctaExternal: true,
    image: null,
    imageAlt: "Coastal cliffs and bay view, Cape Peninsula",
    localImage: capeImages.coastalCliffs,
    grad: "from-[#c97a8f] to-[#7a3d4f]",
  },
  {
    _id: "full-day",
    label: "Signature experience",
    name: "Full-Day Private Safari",
    tagline: "Forest, mountain, ceremony space, and coast. Pack light. You won't need the baggage.",
    duration: "Full day",
    groupSize: "Up to 3",
    price: "R3,000",
    priceUnit: "per group",
    ctaLabel: "WhatsApp",
    ctaHref: "https://wa.me/27795236855?text=Hi%2C+I%27m+interested+in+the+Full-Day+Private+Safari",
    ctaExternal: true,
    image: null,
    imageAlt: "Harbour and mountains at Hout Bay, Cape Town",
    localImage: capeImages.houtBay,
    grad: "from-[#d4a84b] to-[#8a6a2a]",
  },
];

const CARD_SHADOWS = ["shadow-hard-pink", "shadow-hard-cyan", "shadow-hard-sunset"] as const;
const GRADS = [
  "from-[#6a9e8e] to-[#3d6b5c]",
  "from-[#c97a8f] to-[#7a3d4f]",
  "from-[#d4a84b] to-[#8a6a2a]",
];
const _LOCAL_IMAGES = [capeImages.alphenTrail, capeImages.coastalCliffs, capeImages.houtBay];

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export function TourCards({ indexData, cards }: TourCardsProps) {
  const yearLabel = indexData?.yearLabel ?? "2026 Exclusives";
  const footerNote =
    indexData?.footerNote ?? "Small groups only. We prefer quality breakthroughs over quantity.";
  const ctaLabel = indexData?.ctaLabel ?? "Book the collection";
  const ctaHref = indexData?.ctaHref ?? "#contact";
  const indexRows = indexData?.indexRows?.length ? indexData.indexRows : DEFAULT_INDEX_ROWS;
  const tours = cards?.length ? cards : DEFAULT_CARDS;

  return (
    <section
      id="tours"
      className="relative border-b border-[var(--color-ink)] bg-[var(--color-vacation-mint)] px-4 py-16 md:px-8 md:py-24"
    >
      <div className="grain pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        className="pattern-triangles pointer-events-none absolute inset-0 opacity-30"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="frame-ink shadow-hard flex flex-col bg-[var(--color-cream)]/90 p-6 backdrop-blur-sm lg:col-span-5">
            <p className="font-funk text-2xl font-extrabold leading-tight md:text-3xl">
              Psychedelic Safari
            </p>
            <p className="font-funk mt-2 text-lg font-semibold text-[var(--color-neon-pink)]">
              {yearLabel}
            </p>
            <table className="mt-8 w-full border-collapse font-display text-sm">
              <tbody>
                {indexRows.map((row) => (
                  <tr
                    key={row.id}
                    className="border-t border-[var(--color-ink)]/15 first:border-t-0"
                  >
                    <td className="w-10 py-3 align-top font-semibold">
                      {(row.id ?? "").toUpperCase()}.
                    </td>
                    <td className="py-3">
                      <a
                        href={row.href ?? "#"}
                        className="font-semibold text-[var(--color-ink)] underline-offset-2 hover:underline"
                      >
                        {row.name}
                      </a>
                      <div className="mt-1 text-xs font-normal text-[var(--color-muted)]">
                        {row.meta}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <a
              href={ctaHref}
              className="frame-ink shadow-hard-mustard mt-8 inline-flex w-full items-center justify-center rounded-full bg-[var(--color-mustard)] py-3.5 text-center font-display text-xs font-semibold tracking-[0.15em] text-[var(--color-ink)] uppercase"
            >
              {ctaLabel}
            </a>
            <p className="mt-4 text-center font-display text-[10px] text-[var(--color-muted)]">
              {footerNote}
            </p>
          </div>

          <div className="flex flex-col gap-8 lg:col-span-7">
            {tours.map((tour, i) => {
              const sanityImg = (tour as TourCard).image;
              const imgSrc = sanityImg?.asset
                ? urlFor(sanityImg as SanityImageSource)
                    .width(600)
                    .url()
                : (DEFAULT_CARDS[i]?.localImage ?? capeImages.alphenTrail);
              const grad = GRADS[i % GRADS.length];
              const isWhatsApp = (tour.ctaLabel ?? "").toLowerCase().includes("whatsapp");

              return (
                <article
                  key={tour._id}
                  className={`frame-ink-2 flex flex-col overflow-hidden bg-[var(--color-cream)] sm:flex-row ${CARD_SHADOWS[i % CARD_SHADOWS.length]}`}
                >
                  <div
                    className={`relative aspect-[4/3] w-full shrink-0 overflow-hidden sm:aspect-auto sm:h-auto sm:min-h-[220px] sm:w-[42%] ${grad}`}
                  >
                    <Image
                      src={imgSrc}
                      alt={tour.imageAlt ?? ""}
                      fill
                      className="object-cover mix-blend-normal"
                      sizes="(max-width: 640px) 100vw, 40vw"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.2),transparent_55%)]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <p className="text-[0.65rem] font-semibold tracking-[0.25em] text-[var(--color-muted)] uppercase">
                      {tour.label}
                    </p>
                    <h3 className="font-display mt-2 text-2xl">{tour.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                      {tour.tagline}
                    </p>
                    <p className="mt-4 text-xs text-[var(--color-muted)]">
                      {tour.duration} · {tour.groupSize}
                    </p>
                    <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-[var(--color-ink)]/10 pt-6">
                      <p className="font-display text-3xl">
                        {tour.price}{" "}
                        <span className="text-sm font-sans font-normal text-[var(--color-muted)]">
                          {tour.priceUnit}
                        </span>
                      </p>
                      <a
                        href={tour.ctaHref ?? "#"}
                        target={tour.ctaExternal ? "_blank" : undefined}
                        rel={tour.ctaExternal ? "noopener noreferrer" : undefined}
                        className="frame-ink inline-flex items-center gap-2 rounded-full bg-[var(--color-mustard)] px-6 py-2.5 text-sm font-semibold text-[var(--color-ink)]"
                      >
                        {isWhatsApp && <WhatsAppIcon />}
                        {tour.ctaLabel}
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
