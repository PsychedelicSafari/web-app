import Image from "next/image";

import { IllustratedPlate, plateForSlug } from "@/components/IllustratedPlate";

const SACRED_CALENDAR_ARTWORK: Record<string, { src: string; alt: string }> = {
  "assumption-body-vessel-of-hope": {
    src: "/images/field-notes/sacred-calendar-2026/assumption-body-vessel-of-hope.png",
    alt: "White lilies beside a luminous path rising through a deep blue celestial landscape",
  },
  "onam-king-who-returns": {
    src: "/images/field-notes/sacred-calendar-2026/onam-king-who-returns.png",
    alt: "A Kerala pookkalam, harvest feast, lamp, boat race, and returning footprints",
  },
  "mawlid-mercy-memory-messenger": {
    src: "/images/field-notes/sacred-calendar-2026/mawlid-mercy-memory-messenger.png",
    alt: "A luminous Islamic arch with geometric latticework, a lantern, and olive branches",
  },
  "raksha-bandhan-thread-promise": {
    src: "/images/field-notes/sacred-calendar-2026/raksha-bandhan-thread-promise.png",
    alt: "Hands tying a bright rakhi thread in a warm ceremonial setting",
  },
  "janmashtami-divine-child-midnight": {
    src: "/images/field-notes/sacred-calendar-2026/janmashtami-divine-child-midnight.png",
    alt: "A moonlit cradle beside a flute, butter pot, peacock feather, and river",
  },
};

export function fieldNoteArtworkForSlug(slug: string) {
  return SACRED_CALENDAR_ARTWORK[slug] ?? null;
}

export function FieldNoteArtwork({
  slug,
  idx,
  priority = false,
  sizes = "100vw",
  preserveAspectRatio,
}: {
  slug: string;
  idx: number;
  priority?: boolean;
  sizes?: string;
  preserveAspectRatio?: string;
}) {
  const artwork = fieldNoteArtworkForSlug(slug);

  if (artwork) {
    return (
      <Image
        src={artwork.src}
        alt={artwork.alt}
        width={1536}
        height={1024}
        priority={priority}
        sizes={sizes}
        className="field-note-artwork-image"
      />
    );
  }

  return (
    <IllustratedPlate
      type={plateForSlug(slug)}
      idx={idx}
      preserveAspectRatio={preserveAspectRatio}
    />
  );
}
