"use client";

import { useEffect, useState } from "react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import styles from "./page.module.css";

type Item = { src: string; label: string; span: keyof typeof SPANS };

const SPANS = {
  wideTall: styles.s_wide_tall,
  wide: styles.s_wide,
  sqLg: styles.s_sq_lg,
  tall: styles.s_tall,
  sq: styles.s_sq,
  sqSm: styles.s_sq_sm,
  wideSm: styles.s_wide_sm,
} as const;

const ITEMS: Item[] = [
  {
    src: "/images/gallery/kesh-photo-040.jpg",
    label: "Cape coastline from the trail",
    span: "wideTall",
  },
  { src: "/images/gallery/kesh-photo-091.jpg", label: "Moonlit ocean dusk", span: "sqLg" },
  { src: "/images/gallery/kesh-photo-004.jpg", label: "Newlands forest with family", span: "sq" },
  {
    src: "/images/gallery/earthing-cape-of-good-hope.jpg",
    label: "Cape of Good Hope",
    span: "wide",
  },
  {
    src: "/images/gallery/dalle-safari-protea-table-mountain.webp",
    label: "Psychedelic safari, Table Mountain",
    span: "sqLg",
  },
  {
    src: "/images/gallery/kesh-photo-008.jpg",
    label: "Spring wildflower, Karoo light",
    span: "tall",
  },
  { src: "/images/gallery/kesh-photo-013.jpg", label: "Feet in the river", span: "sq" },
  { src: "/images/gallery/kesh-photo-012.jpg", label: "Langeberg traverse", span: "sq" },
  {
    src: "/images/gallery/newlands-tree-hugging.jpg",
    label: "Tree practice, Newlands forest",
    span: "wide",
  },
  { src: "/images/gallery/kesh-photo-067.jpg", label: "Hout Bay from the saddle", span: "sqLg" },
  { src: "/images/gallery/kesh-photo-042.jpg", label: "Sunset over the city bowl", span: "sqSm" },
  { src: "/images/gallery/kesh-photo-015.jpg", label: "Tabletop pass overlook", span: "sq" },
  {
    src: "/images/gallery/earthing-cape-view-meditation.jpg",
    label: "Stillness above Hout Bay",
    span: "wide",
  },
  {
    src: "/images/gallery/kesh-photo-017.jpg",
    label: "The whole family in the fynbos",
    span: "sqLg",
  },
  { src: "/images/gallery/kesh-photo-020.jpg", label: "Storm clouds at last light", span: "sq" },
  { src: "/images/gallery/kesh-photo-021.jpg", label: "Kshetra, in his element", span: "tall" },
  {
    src: "/images/gallery/newlands-meditation-rocks.jpg",
    label: "Meditation in the gorge",
    span: "wide",
  },
  { src: "/images/gallery/kesh-photo-025.jpg", label: "Pine forest crossing", span: "sq" },
  { src: "/images/gallery/kesh-photo-028.jpg", label: "Fynbos in bloom", span: "sqSm" },
  { src: "/images/gallery/kesh-photo-033.jpg", label: "Mountain self portrait", span: "sq" },
  { src: "/images/gallery/kesh-photo-034.jpg", label: "Through the riverbed", span: "tall" },
  {
    src: "/images/gallery/kesh-photo-007.jpg",
    label: "False Bay overlook with Anita",
    span: "wide",
  },
  { src: "/images/gallery/kesh-photo-041.jpg", label: "Living room circle", span: "sqLg" },
  { src: "/images/gallery/kesh-photo-044.jpg", label: "Bracket fungus on driftwood", span: "sq" },
  { src: "/images/gallery/kesh-photo-048.jpg", label: "Skeleton Gorge stream", span: "wideSm" },
  {
    src: "/images/gallery/newlands-canyon-stream.jpg",
    label: "Orange Kloof crossing",
    span: "tall",
  },
  { src: "/images/gallery/kesh-photo-052.jpg", label: "The kloof, descending", span: "sq" },
  { src: "/images/gallery/kesh-photo-053.jpg", label: "Yellow Karoo wildflower", span: "sqSm" },
  { src: "/images/gallery/kesh-photo-072.jpg", label: "Skeleton Gorge sunbeam", span: "wide" },
  {
    src: "/images/gallery/kesh-photo-084.jpg",
    label: "Inside the dome at AfrikaBurn",
    span: "sqLg",
  },
  {
    src: "/images/gallery/kesh-photo-086.jpg",
    label: "Hangberg from the harbour wall",
    span: "sq",
  },
  {
    src: "/images/gallery/kesh-photo-096.jpg",
    label: "After the walk, Devil's Peak",
    span: "sqSm",
  },
  { src: "/images/gallery/kesh-photo-103.jpg", label: "Lion's Head with the rabbi", span: "sq" },
  { src: "/images/gallery/kesh-photo-109.jpg", label: "Rainbow over Cape Point", span: "wide" },
  { src: "/images/gallery/kesh-photo-114.jpg", label: "The Bedford in the trees", span: "sqLg" },
  { src: "/images/gallery/kesh-photo-115.jpg", label: "Red kloof descent", span: "tall" },
  {
    src: "/images/gallery/dalle-safari-baboons-protea.webp",
    label: "Protea, baboons, the Micra",
    span: "wide",
  },
];

export default function GalleryPage() {
  const [open, setOpen] = useState<Item | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <Nav />
      <main className={styles.page}>
        <section className={styles.hero}>
          <p className={styles.eyebrow}>◆ THE GROUND ◆</p>
          <h1 className={styles.title}>The mountain, the forest, the people.</h1>
          <p className={styles.lead}>
            Cape Town through the lens of the work. Walks on Table Mountain, ceremony in the fynbos,
            the kloofs and beaches and quiet rooms where the practice actually happens. Photography
            from the past several seasons.
          </p>
        </section>

        <section className={styles.section}>
          <div className={styles.intro}>
            <h2 className={styles.introHeading}>Western Cape, 2024 to 2026</h2>
            <p className={styles.introCaption}>
              From Newlands Forest to Cape Point. Shared with Kshetra's permission.
            </p>
          </div>

          <div className={styles.mosaic}>
            {ITEMS.map((it, i) => (
              <button
                key={it.src}
                type="button"
                className={`${styles.cell} ${SPANS[it.span]}`}
                onClick={() => setOpen(it)}
                aria-label={`View photo: ${it.label}`}
              >
                <img
                  className={styles.cellImg}
                  src={it.src}
                  alt={it.label}
                  loading={i < 4 ? "eager" : "lazy"}
                  decoding="async"
                />
                <span className={styles.caption}>{it.label}</span>
              </button>
            ))}
          </div>

          <p className={styles.footnote}>
            Photography shared with permission. The Western Cape through Kshetra's lens.
          </p>
        </section>
      </main>
      <Footer />

      {open ? (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(null);
          }}
        >
          <button
            type="button"
            className={styles.lightboxClose}
            onClick={() => setOpen(null)}
            aria-label="Close image viewer"
          >
            ×
          </button>
          <div className={styles.lightboxInner}>
            <img className={styles.lightboxImg} src={open.src} alt={open.label} />
            <div className={styles.lightboxCaption}>{open.label}</div>
          </div>
        </div>
      ) : null}
    </>
  );
}
