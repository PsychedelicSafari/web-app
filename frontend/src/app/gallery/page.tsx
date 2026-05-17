"use client";

import { useState } from "react";
import { RowsPhotoAlbum } from "react-photo-album";
import "react-photo-album/rows.css";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import styles from "./page.module.css";

type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
};

const PHOTOS: Photo[] = [
  {
    src: "/images/gallery/kesh-photo-040.jpg",
    width: 2048,
    height: 1536,
    alt: "Cape coastline from the trail",
    title: "Cape coastline from the trail",
  },
  {
    src: "/images/gallery/kesh-photo-091.jpg",
    width: 2048,
    height: 1536,
    alt: "Moonlit ocean dusk",
    title: "Moonlit ocean dusk",
  },
  {
    src: "/images/gallery/kesh-photo-004.jpg",
    width: 2048,
    height: 922,
    alt: "Newlands forest with family",
    title: "Newlands forest with family",
  },
  {
    src: "/images/gallery/earthing-cape-of-good-hope.jpg",
    width: 2000,
    height: 1500,
    alt: "Cape of Good Hope",
    title: "Cape of Good Hope",
  },
  {
    src: "/images/gallery/dalle-safari-protea-table-mountain.webp",
    width: 1792,
    height: 1024,
    alt: "Psychedelic safari, Table Mountain",
    title: "Psychedelic safari, Table Mountain",
  },
  {
    src: "/images/gallery/kesh-photo-008.jpg",
    width: 1920,
    height: 1080,
    alt: "Spring wildflower, Karoo light",
    title: "Spring wildflower, Karoo light",
  },
  {
    src: "/images/gallery/kesh-photo-013.jpg",
    width: 2048,
    height: 922,
    alt: "Feet in the river",
    title: "Feet in the river",
  },
  {
    src: "/images/gallery/kesh-photo-012.jpg",
    width: 2048,
    height: 922,
    alt: "Langeberg traverse",
    title: "Langeberg traverse",
  },
  {
    src: "/images/gallery/newlands-tree-hugging.jpg",
    width: 2000,
    height: 900,
    alt: "Tree practice, Newlands forest",
    title: "Tree practice, Newlands forest",
  },
  {
    src: "/images/gallery/kesh-photo-067.jpg",
    width: 2048,
    height: 922,
    alt: "Hout Bay from the saddle",
    title: "Hout Bay from the saddle",
  },
  {
    src: "/images/gallery/kesh-photo-042.jpg",
    width: 2048,
    height: 1536,
    alt: "Sunset over the city bowl",
    title: "Sunset over the city bowl",
  },
  {
    src: "/images/gallery/kesh-photo-015.jpg",
    width: 2048,
    height: 922,
    alt: "Tabletop pass overlook",
    title: "Tabletop pass overlook",
  },
  {
    src: "/images/gallery/earthing-cape-view-meditation.jpg",
    width: 2000,
    height: 933,
    alt: "Stillness above Hout Bay",
    title: "Stillness above Hout Bay",
  },
  {
    src: "/images/gallery/kesh-photo-017.jpg",
    width: 2048,
    height: 1536,
    alt: "The whole family in the fynbos",
    title: "The whole family in the fynbos",
  },
  {
    src: "/images/gallery/kesh-photo-020.jpg",
    width: 2048,
    height: 922,
    alt: "Storm clouds at last light",
    title: "Storm clouds at last light",
  },
  {
    src: "/images/gallery/kesh-photo-021.jpg",
    width: 1536,
    height: 2048,
    alt: "Kshetra, in his element",
    title: "Kshetra, in his element",
  },
  {
    src: "/images/gallery/newlands-meditation-rocks.jpg",
    width: 2000,
    height: 934,
    alt: "Meditation in the gorge",
    title: "Meditation in the gorge",
  },
  {
    src: "/images/gallery/kesh-photo-025.jpg",
    width: 922,
    height: 2048,
    alt: "Pine forest crossing",
    title: "Pine forest crossing",
  },
  {
    src: "/images/gallery/kesh-photo-028.jpg",
    width: 1536,
    height: 2048,
    alt: "Fynbos in bloom",
    title: "Fynbos in bloom",
  },
  {
    src: "/images/gallery/kesh-photo-033.jpg",
    width: 2048,
    height: 1536,
    alt: "Mountain self portrait",
    title: "Mountain self portrait",
  },
  {
    src: "/images/gallery/kesh-photo-034.jpg",
    width: 922,
    height: 2048,
    alt: "Through the riverbed",
    title: "Through the riverbed",
  },
  {
    src: "/images/gallery/kesh-photo-007.jpg",
    width: 2048,
    height: 922,
    alt: "False Bay overlook with Anita",
    title: "False Bay overlook with Anita",
  },
  {
    src: "/images/gallery/kesh-photo-041.jpg",
    width: 2048,
    height: 956,
    alt: "Living room circle",
    title: "Living room circle",
  },
  {
    src: "/images/gallery/kesh-photo-044.jpg",
    width: 1024,
    height: 1024,
    alt: "Bracket fungus on driftwood",
    title: "Bracket fungus on driftwood",
  },
  {
    src: "/images/gallery/kesh-photo-048.jpg",
    width: 2048,
    height: 922,
    alt: "Skeleton Gorge stream",
    title: "Skeleton Gorge stream",
  },
  {
    src: "/images/gallery/newlands-canyon-stream.jpg",
    width: 900,
    height: 2000,
    alt: "Orange Kloof crossing",
    title: "Orange Kloof crossing",
  },
  {
    src: "/images/gallery/kesh-photo-052.jpg",
    width: 922,
    height: 2048,
    alt: "The kloof, descending",
    title: "The kloof, descending",
  },
  {
    src: "/images/gallery/kesh-photo-053.jpg",
    width: 1536,
    height: 2048,
    alt: "Yellow Karoo wildflower",
    title: "Yellow Karoo wildflower",
  },
  {
    src: "/images/gallery/kesh-photo-072.jpg",
    width: 2048,
    height: 922,
    alt: "Skeleton Gorge sunbeam",
    title: "Skeleton Gorge sunbeam",
  },
  {
    src: "/images/gallery/kesh-photo-084.jpg",
    width: 2048,
    height: 1536,
    alt: "Inside the dome at AfrikaBurn",
    title: "Inside the dome at AfrikaBurn",
  },
  {
    src: "/images/gallery/kesh-photo-086.jpg",
    width: 2048,
    height: 922,
    alt: "Hangberg from the harbour wall",
    title: "Hangberg from the harbour wall",
  },
  {
    src: "/images/gallery/kesh-photo-096.jpg",
    width: 922,
    height: 2048,
    alt: "After the walk, Devil's Peak",
    title: "After the walk, Devil's Peak",
  },
  {
    src: "/images/gallery/kesh-photo-103.jpg",
    width: 1536,
    height: 2048,
    alt: "Lion's Head with the rabbi",
    title: "Lion's Head with the rabbi",
  },
  {
    src: "/images/gallery/kesh-photo-109.jpg",
    width: 2048,
    height: 1536,
    alt: "Rainbow over Cape Point",
    title: "Rainbow over Cape Point",
  },
  {
    src: "/images/gallery/kesh-photo-114.jpg",
    width: 2048,
    height: 1536,
    alt: "The Bedford in the trees",
    title: "The Bedford in the trees",
  },
  {
    src: "/images/gallery/kesh-photo-115.jpg",
    width: 922,
    height: 2048,
    alt: "Red kloof descent",
    title: "Red kloof descent",
  },
  {
    src: "/images/gallery/dalle-safari-baboons-protea.webp",
    width: 1792,
    height: 1024,
    alt: "Protea, baboons, the Micra",
    title: "Protea, baboons, the Micra",
  },
];

export default function GalleryPage() {
  const [index, setIndex] = useState(-1);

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

          <RowsPhotoAlbum
            photos={PHOTOS}
            targetRowHeight={280}
            spacing={10}
            onClick={({ index: i }) => setIndex(i)}
          />

          <p className={styles.footnote}>
            Photography shared with permission. The Western Cape through Kshetra's lens.
          </p>
        </section>
      </main>
      <Footer />

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={PHOTOS}
        plugins={[Captions, Zoom]}
      />
    </>
  );
}
