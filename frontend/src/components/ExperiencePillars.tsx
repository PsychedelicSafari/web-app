import Image from "next/image";

import { capeImages } from "@/lib/cape-images";
import { urlFor } from "@/lib/sanity/image";
import type { SanityImageSource } from "@sanity/image-url";

interface SanityImage {
  asset?: SanityImageSource;
}

interface Pillar {
  fig?: string | null;
  caption?: string | null;
  label?: string | null;
  headline?: string | null;
  body?: string | null;
  tag?: string | null;
  image?: SanityImage | null;
  imageAlt?: string | null;
}

interface ExperiencePillarsData {
  eyebrow?: string | null;
  heading?: string | null;
  pillars?: Pillar[] | null;
}

const DEFAULT_PILLARS: Required<Pillar>[] = [
  {
    fig: "Fig. 1",
    caption: "Afro Temperate forest and ancient trails",
    label: "Forest walks",
    headline: "Into the ancient forest",
    body: "Sea level to summit through forest that has held ceremony for thousands of years. Newlands, Skeleton's George, the Contour Path. Fair warning: you will develop a personal relationship with at least one specific rock.",
    tag: "Licensed guide",
    image: null as unknown as SanityImage,
    imageAlt: "Forest trail with rocks and trees near Cape Town",
  },
  {
    fig: "Fig. 2",
    caption: "Sacred space across the network",
    label: "Sacred sites",
    headline: "Ceremony and integration",
    body: "Circles, sound, cacao, and integration across Cape Town, Johannesburg, and Durban. Everyone wants the ceremony. We are more interested in the six months after it.",
    tag: "Facilitator network",
    image: null as unknown as SanityImage,
    imageAlt: "Contemporary art museum architecture in Cape Town",
  },
  {
    fig: "Fig. 3",
    caption: "The conscious festival map",
    label: "Festival circuit",
    headline: "The scene we live in",
    body: "Tankwa Karoo gatherings, forest psy, Cape Town workshop season. Custom itineraries built around what you actually want to attend, not a generic wellness package.",
    tag: "Event partners",
    image: null as unknown as SanityImage,
    imageAlt: "Colourful crafts and market goods, Cape Town",
  },
];

const DEFAULT_LOCAL_IMAGES = [
  capeImages.alphenTrail,
  capeImages.norvalFoundation,
  capeImages.market,
];
const BORDER_COLORS = ["border-[#2b5d8e]", "border-[#d4a84b]", "border-[#4a9b8e]"];

export function ExperiencePillars({ data }: { data?: ExperiencePillarsData | null }) {
  const eyebrow = data?.eyebrow ?? "The work";
  const heading = data?.heading ?? "The experience";
  const pillars = data?.pillars?.length ? data.pillars : DEFAULT_PILLARS;

  return (
    <section className="border-b border-[var(--color-ink)] bg-[var(--color-cream)] px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-center font-funk text-[0.65rem] font-bold tracking-[0.35em] text-[var(--color-neon-pink)] uppercase">
          <span className="text-[var(--color-neon-cyan)]">◆</span> {eyebrow}{" "}
          <span className="text-[var(--color-neon-cyan)]">◆</span>
        </p>
        <h2 className="font-funk mt-4 text-center text-3xl font-extrabold md:text-4xl">
          {heading}
        </h2>

        <div className="mt-14 space-y-16 md:space-y-24">
          {pillars.map((p, index) => {
            const imgSrc = p.image?.asset
              ? urlFor(p.image as SanityImageSource)
                  .width(800)
                  .url()
              : (DEFAULT_LOCAL_IMAGES[index] ?? capeImages.alphenTrail);
            const imgAlt = p.imageAlt ?? DEFAULT_PILLARS[index]?.imageAlt ?? "";
            const border = BORDER_COLORS[index % BORDER_COLORS.length];

            return (
              <div
                key={p.label ?? index}
                className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12"
              >
                <div
                  className={`frame-ink relative aspect-[4/3] overflow-hidden bg-[var(--color-vacation-mint)] ${border} border-2 ${index % 2 === 1 ? "lg:order-2" : ""}`}
                >
                  <Image
                    src={imgSrc}
                    alt={imgAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 to-transparent"
                    aria-hidden="true"
                  />
                  <p className="absolute bottom-4 left-4 z-10 font-display text-xs font-semibold tracking-[0.2em] text-[var(--color-ink)] uppercase drop-shadow-sm">
                    {p.fig}
                  </p>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <p className="font-display text-sm italic text-[var(--color-muted)]">
                    {p.caption}
                  </p>
                  <p className="mt-6 font-funk text-[0.65rem] font-bold tracking-[0.25em] text-[var(--color-neon-pink)] uppercase">
                    {p.label}
                  </p>
                  <h3 className="font-funk mt-2 text-2xl font-bold md:text-3xl">{p.headline}</h3>
                  <p className="mt-5 text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
                    {p.body}
                  </p>
                  <span className="frame-ink mt-8 inline-block bg-[var(--color-mustard)]/40 px-3 py-1.5 font-display text-[0.65rem] font-semibold tracking-[0.15em] uppercase">
                    {p.tag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
