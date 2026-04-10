"use client";

import Image from "next/image";

import { capeImages } from "@/lib/cape-images";

/**
 * Hero photo: optional override via `.env.local` `NEXT_PUBLIC_HERO_IMAGE=/path`.
 * Default is a local file under `public/images/cape/`.
 */
export function HeroCapeImage() {
  const override = process.env.NEXT_PUBLIC_HERO_IMAGE?.trim();
  const src = override || capeImages.heroDefault;

  return (
    <Image
      src={src}
      alt="Sea Point Pavilion pools beside the Atlantic, Cape Town"
      fill
      priority
      className="object-cover opacity-95"
      sizes="100vw"
    />
  );
}
