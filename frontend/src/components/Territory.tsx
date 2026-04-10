import Image from "next/image";

import { capeImages } from "@/lib/cape-images";

const stats = [
  { value: "5+", label: "Years on the ground" },
  { value: "50+", label: "Sacred sites" },
  { value: "180°", label: "Views from base" },
  { value: "3", label: "CPT · JHB · DBN" },
];

export function Territory() {
  return (
    <section
      id="territory"
      className="border-b border-[var(--color-ink)] bg-[var(--color-vacation-mint)] px-4 py-16 md:px-8 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-funk text-[0.65rem] font-bold tracking-[0.35em] text-[var(--color-neon-cyan)] uppercase">
          <span className="text-[var(--color-neon-pink)]">◆</span> The land{" "}
          <span className="text-[var(--color-neon-pink)]">◆</span>
        </p>
        <h2 className="font-funk mt-4 text-3xl font-extrabold md:text-4xl">The territory</h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:items-start">
          <div className="space-y-6">
            <p className="font-display text-sm font-semibold tracking-[0.2em] text-[var(--color-muted)] uppercase">
              Fig. 4
            </p>
            <p className="font-display text-lg italic text-[var(--color-ink-soft)]">
              Base camp at the highest point in Newlands
            </p>
            <div className="space-y-4 text-sm leading-relaxed text-[var(--color-ink-soft)] md:text-base">
              <p>
                Panorama Guest House sits at the highest point in Newlands, at the foothills of
                Table Mountain. Direct forest access into Table Mountain National Park and the
                Contour Path network.
              </p>
              <p>
                180° views toward the ocean. 2.2km from Kirstenbosch. 14km from the cableway. Beyond
                Cape Town: relationships across Johannesburg, Durban, and the wider Cape.
              </p>
            </div>
            <div className="frame-ink-2 shadow-neon-cyan bg-[var(--color-cream)] p-6">
              <p className="font-funk text-[0.65rem] font-bold tracking-[0.2em] text-[var(--color-neon-cyan)] uppercase">
                Base camp
              </p>
              <p className="font-display mt-2 text-lg">Panorama Guest House</p>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                10 Orchard Heights, Newlands, Cape Town
              </p>
              <a
                href="https://www.panoramaguesthouse.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block font-display text-sm font-semibold underline underline-offset-4"
              >
                Visit the guest house
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <div className="frame-ink shadow-hard relative aspect-[600/380] overflow-hidden bg-[var(--color-cream)]">
              <Image
                src={capeImages.lionsHead}
                alt="Lions Head and Signal Hill above Cape Town at sunset"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="frame-ink bg-[var(--color-cream)] px-4 py-5">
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
