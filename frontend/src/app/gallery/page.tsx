import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { client } from "@/lib/sanity/client";
import { galleryPageQuery } from "@/lib/sanity/queries";
import { GalleryClient, type GalleryPhoto } from "./GalleryClient";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Gallery · Psychedelic Safari",
  description:
    "Cape Town through the lens of the work. Photography from the Western Cape, 2024 to 2026.",
};

type SanityGalleryPage = {
  heroEyebrow?: string;
  heroHeadline?: string;
  heroLead?: string;
  introHeading?: string;
  introCaption?: string;
  footnote?: string;
  photos?: Array<{
    _id: string;
    alt: string;
    caption?: string;
    image: { url: string; width: number; height: number } | null;
  }> | null;
};

const PHOTOS: GalleryPhoto[] = [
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

export default async function GalleryPage() {
  const data = await client.fetch<SanityGalleryPage | null>(galleryPageQuery).catch(() => null);

  const sanityPhotos: GalleryPhoto[] = (data?.photos ?? [])
    .filter((p) => p.image && p.image.url && p.image.width && p.image.height)
    .map((p) => ({
      src: p.image!.url,
      width: p.image!.width,
      height: p.image!.height,
      alt: p.alt,
      title: p.caption || p.alt,
    }));

  const photos = sanityPhotos.length > 0 ? sanityPhotos : PHOTOS;

  const eyebrow = data?.heroEyebrow || "◆ THE GROUND ◆";
  const headline = data?.heroHeadline || "The mountain, the forest, the people.";
  const lead =
    data?.heroLead ||
    "Cape Town through the lens of the work. Walks on Table Mountain, ceremony in the fynbos, the kloofs and beaches and quiet rooms where the practice actually happens. Photography from the past several seasons.";
  const introHeading = data?.introHeading || "Western Cape, 2024 to 2026";
  const introCaption =
    data?.introCaption || "From Newlands Forest to Cape Point. Shared with Kshetra's permission.";
  const footnote =
    data?.footnote ||
    "Photography shared with permission. The Western Cape through Kshetra's lens.";

  return (
    <>
      <Nav />
      <main className={styles.page}>
        <section className={styles.hero}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 className={styles.title}>{headline}</h1>
          <p className={styles.lead}>{lead}</p>
        </section>

        <section className={styles.section}>
          <div className={styles.intro}>
            <h2 className={styles.introHeading}>{introHeading}</h2>
            <p className={styles.introCaption}>{introCaption}</p>
          </div>

          <GalleryClient photos={photos} />

          <p className={styles.footnote}>{footnote}</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
