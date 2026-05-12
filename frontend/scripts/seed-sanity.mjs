/**
 * Seeds Sanity with all existing hardcoded content + uploads local images.
 *
 * Run: node scripts/seed-sanity.mjs
 *
 * Requires SANITY_API_TOKEN and NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local
 */

import { createClient } from "@sanity/client";
import { readFileSync, existsSync } from "fs";
import { resolve, join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

// Load .env.local
function loadEnv() {
  const envPath = join(ROOT, ".env.local");
  if (!existsSync(envPath)) throw new Error("No .env.local found. Run from frontend/");
  const raw = readFileSync(envPath, "utf8");
  const env = {};
  for (const line of raw.split("\n")) {
    const [k, ...rest] = line.split("=");
    if (k && rest.length) env[k.trim()] = rest.join("=").trim();
  }
  return env;
}

const env = loadEnv();

const client = createClient({
  projectId: env["NEXT_PUBLIC_SANITY_PROJECT_ID"],
  dataset: env["NEXT_PUBLIC_SANITY_DATASET"] ?? "production",
  apiVersion: "2024-01-01",
  token: env["SANITY_API_TOKEN"],
  useCdn: false,
});

// Upload a local image file to Sanity and return the asset reference
async function uploadImage(relativePath, label) {
  const absPath = join(ROOT, "public", relativePath);
  if (!existsSync(absPath)) {
    console.warn(`  ⚠  Image not found: ${absPath}`);
    return null;
  }
  const buffer = readFileSync(absPath);
  const filename = relativePath.split("/").pop();
  console.log(`  ↑ Uploading ${label} (${filename})...`);
  const asset = await client.assets.upload("image", buffer, { filename, contentType: "image/png" });
  return { _type: "image", asset: { _type: "reference", _ref: asset._id } };
}

// Upsert a document by its fixed _id
async function upsert(doc) {
  await client.createOrReplace(doc);
  console.log(`  ✓ ${doc._type} (${doc._id})`);
}

async function main() {
  console.log("\n=== Psychedelic Safari — Sanity Seed ===\n");

  // ── 1. Announcement Ticker ──────────────────────────────────────────────
  console.log("1. Announcement Ticker");
  await upsert({
    _id: "announcementTicker-singleton",
    _type: "announcementTicker",
    text: "PSYCHEDELIC SAFARI • CAPE TOWN • YOUR EGO CALLED, IT'S NOT COMING • SCREENING-FIRST • CURATED TOURS • NEWLANDS FOREST BASE CAMP • SIDE EFFECTS MAY INCLUDE PERSPECTIVE • ",
  });

  // ── 2. Hero Section ─────────────────────────────────────────────────────
  console.log("\n2. Hero Section");
  const heroImg = await uploadImage("/images/cape/sea-point-pavilion.png", "Hero background");
  const gridImg1 = await uploadImage("/images/cape/muizenberg-beach.png", "Grid image 1");
  const gridImg2 = await uploadImage("/images/cape/boo-kaap-street.png", "Grid image 2");
  const gridImg3 = await uploadImage("/images/cape/colorful-houses.png", "Grid image 3");

  await upsert({
    _id: "heroSection-singleton",
    _type: "heroSection",
    badgeLeft: "Cape Town",
    badgeRight: "South Africa",
    heroCtaLabel: "Book a private tour",
    heroCtaHref: "#tours",
    heroImage: heroImg,
    subHeroBody:
      "A screened guide network for forest walks, sacred sites, and the conscious festival circuit. Five years on the ground, zero ceremonies skipped, several egos gently resolved.",
    subHeroChips: ["Licensed guide", "Screening-first", "5+ years on the ground"],
    subHeroPrimaryCtaLabel: "Book a private tour",
    subHeroPrimaryCtaHref: "#tours",
    subHeroSecondaryLabel: "See the circuit",
    subHeroSecondaryHref: "#events",
    subHeroImages: [
      { _key: "img1", image: gridImg1, alt: "Colourful beach huts on Muizenberg beach, Cape Town" },
      { _key: "img2", image: gridImg2, alt: "Brightly painted houses in Bo-Kaap, Cape Town" },
      { _key: "img3", image: gridImg3, alt: "Colourful Cape Town street facades" },
    ].filter((i) => i.image),
  });

  // ── 3. Tour Index (singleton) ───────────────────────────────────────────
  console.log("\n3. Tours");
  await upsert({
    _id: "tourIndex-singleton",
    _type: "tourIndex",
    yearLabel: "2026 Exclusives",
    footerNote: "Small groups only. We prefer quality breakthroughs over quantity.",
    ctaLabel: "Book the collection",
    ctaHref: "#contact",
    indexRows: [
      {
        _key: "a",
        id: "a",
        name: "Kirstenbosch Wild Side",
        meta: "Half day · from R300 / hr",
        href: "https://www.viator.com/tours/Cape-Town/Explore-the-wild-side-of-Kirstenbosch-Gardens/d318-5529942P2",
      },
      {
        _key: "b",
        id: "b",
        name: "Half-Day Peninsula Safari",
        meta: "Private · from R2,000 / group",
        href: "https://wa.me/27795236855?text=Half-Day%20Peninsula%20Safari",
      },
      {
        _key: "c",
        id: "c",
        name: "Full-Day Private Safari",
        meta: "Private · from R3,000 / group",
        href: "https://wa.me/27795236855?text=Full-Day%20Private%20Safari",
      },
      {
        _key: "d",
        id: "d",
        name: "Custom festival itinerary",
        meta: "By arrangement",
        href: "#contact",
      },
    ],
  });

  // ── 4. Tour Cards ───────────────────────────────────────────────────────
  const alphenImg = await uploadImage("/images/cape/alphen-trail.png", "Tour card 1");
  const cliffsImg = await uploadImage("/images/cape/coastal-cliffs.png", "Tour card 2");
  const houtBayImg = await uploadImage("/images/cape/hout-bay.png", "Tour card 3");

  const tourCards = [
    {
      _id: "tourCard-forest-walk",
      _type: "tourCard",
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
      image: alphenImg,
      imageAlt: "Forest trail and boulders near Cape Town",
      order: 1,
    },
    {
      _id: "tourCard-half-day",
      _type: "tourCard",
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
      image: cliffsImg,
      imageAlt: "Coastal cliffs and bay view, Cape Peninsula",
      order: 2,
    },
    {
      _id: "tourCard-full-day",
      _type: "tourCard",
      label: "Signature experience",
      name: "Full-Day Private Safari",
      tagline:
        "Forest, mountain, ceremony space, and coast. Pack light. You won't need the baggage.",
      duration: "Full day",
      groupSize: "Up to 3",
      price: "R3,000",
      priceUnit: "per group",
      ctaLabel: "WhatsApp",
      ctaHref:
        "https://wa.me/27795236855?text=Hi%2C+I%27m+interested+in+the+Full-Day+Private+Safari",
      ctaExternal: true,
      image: houtBayImg,
      imageAlt: "Harbour and mountains at Hout Bay, Cape Town",
      order: 3,
    },
  ];
  for (const card of tourCards) await upsert(card);

  // ── 5. Experience Pillars ───────────────────────────────────────────────
  console.log("\n5. Experience Pillars");
  const pillarImg1 = await uploadImage("/images/cape/alphen-trail.png", "Pillar 1");
  const pillarImg2 = await uploadImage("/images/cape/norval-foundation.png", "Pillar 2");
  const pillarImg3 = await uploadImage("/images/cape/market.png", "Pillar 3");

  await upsert({
    _id: "experiencePillarsSection-singleton",
    _type: "experiencePillarsSection",
    eyebrow: "The work",
    heading: "The experience",
    pillars: [
      {
        _key: "pillar1",
        fig: "Fig. 1",
        caption: "Afro Temperate forest and ancient trails",
        label: "Forest walks",
        headline: "Into the ancient forest",
        body: "Sea level to summit through forest that has held ceremony for thousands of years. Newlands, Skeleton's George, the Contour Path. Fair warning: you will develop a personal relationship with at least one specific rock.",
        tag: "Licensed guide",
        image: pillarImg1,
        imageAlt: "Forest trail with rocks and trees near Cape Town",
      },
      {
        _key: "pillar2",
        fig: "Fig. 2",
        caption: "Sacred space across the network",
        label: "Sacred sites",
        headline: "Ceremony and integration",
        body: "Circles, sound, cacao, and integration across Cape Town, Johannesburg, and Durban. Everyone wants the ceremony. We are more interested in the six months after it.",
        tag: "Facilitator network",
        image: pillarImg2,
        imageAlt: "Contemporary art museum architecture in Cape Town",
      },
      {
        _key: "pillar3",
        fig: "Fig. 3",
        caption: "The conscious festival map",
        label: "Festival circuit",
        headline: "The scene we live in",
        body: "Tankwa Karoo gatherings, forest psy, Cape Town workshop season. Custom itineraries built around what you actually want to attend, not a generic wellness package.",
        tag: "Event partners",
        image: pillarImg3,
        imageAlt: "Colourful crafts and market goods, Cape Town",
      },
    ],
  });

  // ── 6. Territory ────────────────────────────────────────────────────────
  console.log("\n6. Territory");
  const lionsHeadImg = await uploadImage("/images/cape/lions-head.png", "Lions Head");

  await upsert({
    _id: "territorySection-singleton",
    _type: "territorySection",
    eyebrow: "The land",
    heading: "The territory",
    figLabel: "Fig. 4",
    italicSubheading: "Base camp at the highest point in Newlands",
    bodyParagraph1:
      "Panorama Guest House sits at the highest point in Newlands, at the foothills of Table Mountain. Direct forest access into Table Mountain National Park and the Contour Path network.",
    bodyParagraph2:
      "180° views toward the ocean. 2.2km from Kirstenbosch. 14km from the cableway. Beyond Cape Town: relationships across Johannesburg, Durban, and the wider Cape.",
    baseCampLabel: "Base camp",
    baseCampName: "Panorama Guest House",
    baseCampAddress: "10 Orchard Heights, Newlands, Cape Town",
    baseCampLinkLabel: "Visit the guest house",
    baseCampLinkHref: "https://www.panoramaguesthouse.com/",
    mainImage: lionsHeadImg,
    mainImageAlt: "Lions Head and Signal Hill above Cape Town at sunset",
    stats: [
      { _key: "s1", value: "5+", label: "Years on the ground" },
      { _key: "s2", value: "50+", label: "Sacred sites" },
      { _key: "s3", value: "180°", label: "Views from base" },
      { _key: "s4", value: "3", label: "CPT · JHB · DBN" },
    ],
  });

  // ── 7. Testimonials ─────────────────────────────────────────────────────
  console.log("\n7. Testimonials");
  await upsert({
    _id: "testimonialSection-singleton",
    _type: "testimonialSection",
    headerText: "Words of wisdom from grounded travellers",
    footerNote: "Not paid endorsements. We take the work seriously. Ourselves, not so much.",
  });

  const quotes = [
    {
      _id: "testimonial-1",
      _type: "testimonial",
      text: "The landscape and preparation helped me feel steadier before and after difficult inner work.",
      label: "Integration-first",
      order: 1,
    },
    {
      _id: "testimonial-2",
      _type: "testimonial",
      text: "We focus on fit, not volume. If it is not the right season or container, we will say so.",
      label: "Screening",
      order: 2,
    },
    {
      _id: "testimonial-3",
      _type: "testimonial",
      text: "Three people, a guide who's done this a hundred times, and a week I'll never forget.",
      label: "On the ground",
      order: 3,
    },
  ];
  for (const q of quotes) await upsert(q);

  // ── 8. Corporate CTA ────────────────────────────────────────────────────
  console.log("\n8. Corporate CTA");
  await upsert({
    _id: "corporateCtaSection-singleton",
    _type: "corporateCtaSection",
    headline: "Show us you take this work seriously.",
    subheading:
      "Somewhere between a travel agency and a consciousness upgrade. We find that funny too.",
    perks: [
      "We get to know you before we connect you with a facilitator.",
      "Integration support is built into every trip, not bolted on after.",
      "You work directly with the guides. We make the intro, then step back.",
      "We'll walk you through the legal landscape, plain English, no jargon.",
    ],
    couponTitle: "The Safari Clipper",
    couponDiscount: "30% OFF",
    couponDiscountLabel: "Changing your mind",
    couponFinePrint:
      "Valid for one (1) perspective shift per person. Redeemable at any Psychedelic Safari experience in the Western Cape. Side effects may include unsolicited gratitude, prolonged eye contact with sunsets, and an inability to take yourself too seriously. Not valid with ego. See facilitator for details.",
    cta1Label: "Map the territory",
    cta1Href: "#territory",
    cta2Label: "Start an enquiry",
    cta2Href: "#contact",
  });

  // ── 9. Contact ──────────────────────────────────────────────────────────
  console.log("\n9. Contact");
  await upsert({
    _id: "contactSection-singleton",
    _type: "contactSection",
    eyebrow: "Get in touch",
    heading: "Ready when you are",
    body: "WhatsApp is fastest. We reply within 24 hours, often sooner. Your ego has been notified.",
    whatsappNumber: "27795236855",
    whatsappMessage: "Hi%2C+I%27d+like+to+book+a+Psychedelic+Safari+experience",
    baseCampLabel: "Base camp",
    baseCampName: "Panorama Guest House and Forest Sanctuary",
    baseCampAddress: "10 Orchard Heights, Newlands, Cape Town",
    responseTimeText: "Within 24 hours · WhatsApp preferred",
    newsletterHeading: "Trip notes in your inbox",
    newsletterBody: 'Mention "updates" in your enquiry. No automated newsletter yet.',
    legalDisclaimer:
      "This website does not provide medical advice. Psychedelic experiences carry real risks. Always consult a qualified healthcare professional. Screening is mandatory for facilitated experiences we help arrange.",
  });

  // ── 10. Circuit Page ────────────────────────────────────────────────────
  console.log("\n10. Circuit Page");
  await upsert({
    _id: "circuitPage-singleton",
    _type: "circuitPage",
    eyebrow: "The circuit",
    heading: "The Circuit",
    description:
      "Festivals, retreats, ceremonies, and sacred site walks across the Western Cape. We help you plan around what you already want to attend.",
    ctaBlockHeading: "Building a trip around an event?",
    ctaBlockBody:
      "Travel, Panorama Guest House stays, forest time, and ceremony by arrangement. Tell us your dates.",
    ctaBlockLabel: "Plan on WhatsApp",
    ctaBlockHref:
      "https://wa.me/27795236855?text=Hi%2C+I%27m+planning+a+trip+around+an+event+and+want+to+discuss+an+itinerary",
  });

  // ── 11. Circuit Events — full 16-event canonical list ───────────────────
  console.log("\n11. Circuit Events");
  const waterfrontImg = await uploadImage("/images/cape/waterfront-dusk.png", "Waterfront dusk");
  const coastalCliffsImg = await uploadImage("/images/cape/coastal-cliffs.png", "Coastal cliffs");
  const woodstockImg = await uploadImage("/images/cape/woodstock-art.png", "Woodstock art");
  const houtBayImg2 = await uploadImage("/images/cape/hout-bay.png", "Hout Bay");
  const muizenbergImg = await uploadImage("/images/cape/muizenberg-beach.png", "Muizenberg beach");
  const alphenImg2 = await uploadImage("/images/cape/alphen-trail.png", "Alphen trail");
  const harborImg = await uploadImage("/images/cape/harbor-boats.png", "Harbor boats");
  const lionsHeadImg2 = await uploadImage("/images/cape/lions-head.png", "Lions Head");
  const townshipImg = await uploadImage("/images/cape/township-tour.png", "Township tour");
  const beachCoveImg = await uploadImage("/images/cape/beach-cove.png", "Beach cove");
  const boKaapImg = await uploadImage("/images/cape/bo-kaap.png", "Bo-Kaap");
  const norvalImg = await uploadImage("/images/cape/norval-foundation.png", "Norval Foundation");

  const events = [
    {
      _id: "circuitEvent-afrikaburn",
      _type: "circuitEvent",
      name: "Tankwa Karoo Gathering",
      slug: { _type: "slug", current: "afrikaburn" },
      type: "Transformational gathering",
      dates: "Apr 27 – May 3, 2026",
      dateStart: "2026-04-27",
      dateEnd: "2026-05-03",
      location: "Tankwa Karoo (200km north of Cape Town)",
      region: "Northern Cape",
      description:
        "Radical self-expression in the Karoo desert. We help with itinerary planning, camp logistics, and adjacent experiences in the Tankwa. Ask us for details.",
      note: "Invitation-only. We can connect you.",
      relevance: 5,
      category: "festivals",
      image: waterfrontImg,
      imageAlt: "Sunset light over Cape Town and the Atlantic",
      gradient: "from-[#ff2d78]/80 to-[#4a0a28]",
      order: 1,
    },
    {
      _id: "circuitEvent-spiritfest",
      _type: "circuitEvent",
      name: "Spiritfest Africa",
      slug: { _type: "slug", current: "spiritfest-africa" },
      type: "Wellness festival",
      dates: "Nov 19–22, 2026",
      dateStart: "2026-11-19",
      dateEnd: "2026-11-22",
      location: "Cederkloof, Cederberg mountains",
      region: "Western Cape",
      description:
        "Alcohol-free wellness festival: yoga, meditation, ecstatic dance, sound healing, sacred community in a mountain setting. Limited to 1,500 tickets.",
      website: "https://spiritfest.co.za",
      relevance: 5,
      category: "festivals",
      image: coastalCliffsImg,
      imageAlt: "Mountain cliffs and natural landscape",
      gradient: "from-[#5fb7b2] to-[#1a4a45]",
      order: 2,
    },
    {
      _id: "circuitEvent-bazique",
      _type: "circuitEvent",
      name: "Bazique Festival",
      slug: { _type: "slug", current: "bazique-festival" },
      type: "Arts and music festival",
      dates: "Mar 6–8, 2026 (next edition TBA)",
      dateStart: "2026-03-06",
      dateEnd: "2026-03-08",
      location: "Buffalo Drift, Tulbagh (90 min from CT)",
      region: "Western Cape",
      description:
        "Three-day celebration of music, art, and absurdism. Five music stages, 110 local DJs. Shanti runs an embedded wellness village with yoga, sound healing, and consciousness programming.",
      website: "https://bazique.co.za",
      relevance: 5,
      category: "festivals",
      image: woodstockImg,
      imageAlt: "Street art mural, Woodstock, Cape Town",
      gradient: "from-[#ffb347]/80 to-[#5a3a10]",
      order: 3,
    },
    {
      _id: "circuitEvent-shanti",
      _type: "circuitEvent",
      name: "Shanti Festival",
      slug: { _type: "slug", current: "shanti-festival" },
      type: "Wellness event series",
      dates: "Oct 24–25, 2026",
      dateStart: "2026-10-24",
      dateEnd: "2026-10-25",
      location: "Riverside, Hout Bay (Cape Town)",
      region: "Western Cape",
      description:
        "Family-friendly wellness festival: yoga, dance, meditation, market stalls, music, and community talks. Kesh taught Kundalini here.",
      website: "https://shantifest.co.za",
      relevance: 5,
      category: "local-rituals",
      image: houtBayImg2,
      imageAlt: "Hout Bay harbour and mountains",
      gradient: "from-[#00e5cc]/70 to-[#0a3d38]",
      order: 4,
    },
    {
      _id: "circuitEvent-retreat-yourself",
      _type: "circuitEvent",
      name: "Retreat Yourself",
      slug: { _type: "slug", current: "retreat-yourself" },
      type: "Wellness festival",
      dates: "Feb 25–28, 2027",
      dateStart: "2027-02-25",
      dateEnd: "2027-02-28",
      location: "Elandskloof Farm, Citrusdal",
      region: "Western Cape",
      description:
        "Four-day wellness festival with 150+ experiences including sweat lodge, cacao ceremonies, yoga, breathwork, sound healing, and ecstatic dance. Mainstream wellness with a ceremony/integration track.",
      website: "https://retreatyourself.co.za",
      relevance: 4,
      category: "retreats",
      image: muizenbergImg,
      imageAlt: "Muizenberg beach and colourful huts",
      gradient: "from-[#2a1a4a] to-[#0a0a14]",
      order: 5,
    },
    {
      _id: "circuitEvent-origin",
      _type: "circuitEvent",
      name: "Origin Festival",
      slug: { _type: "slug", current: "origin-festival" },
      type: "Psytrance and art festival",
      dates: "Jan 30 – Feb 1, 2026 (2027 TBA)",
      dateStart: "2026-01-30",
      dateEnd: "2026-02-01",
      location: "Elandskloof Guest Farm, Helderstroom (125km from CT)",
      region: "Western Cape",
      description:
        "Psychedelic music and art festival in a natural valley. Two dance floors curated by Nano Records and TenFold. Emphasizes environmental responsibility and conscious community.",
      website: "https://originfestival.com",
      relevance: 4,
      category: "festivals",
      image: alphenImg2,
      imageAlt: "Shaded forest trail with rocks, Cape Town",
      gradient: "from-[#1e4a3a] to-[#0a1a12]",
      order: 6,
    },
    {
      _id: "circuitEvent-wolfkop",
      _type: "circuitEvent",
      name: "Wolfkop Weekender",
      slug: { _type: "slug", current: "wolfkop-weekender" },
      type: "Boutique electronic festival",
      dates: "Jan 15–19, 2026 (2027 TBA)",
      dateStart: "2026-01-15",
      dateEnd: "2026-01-19",
      location: "Citrusdal Valley, Western Cape",
      region: "Western Cape",
      description:
        "Intimate boutique electronic music festival along the Olifants River. Three signature stages with house, tech, and deep electronic. Spa, creative areas, curated chill spaces. Age restriction: 23+.",
      website: "https://wolfkopweekender.com",
      relevance: 4,
      category: "festivals",
      image: lionsHeadImg2,
      imageAlt: "Lion's Head mountain, Cape Town",
      gradient: "from-[#ffb347]/70 to-[#3a2a10]",
      order: 7,
    },
    {
      _id: "circuitEvent-ecstasis",
      _type: "circuitEvent",
      name: "ECSTASIS: Movement Medicine",
      slug: { _type: "slug", current: "ecstasis-movement-medicine" },
      type: "Workshop",
      dates: "Apr 10–12, 2026",
      dateStart: "2026-04-10",
      dateEnd: "2026-04-12",
      location: "Constantia Waldorf School, Cape Town",
      region: "Western Cape",
      description:
        "Three-day intensive with Ya'Acov Darling Khan. Ecstatic dance rooted in ancient traditions, body-heart-mind connection through movement. Strong complement to ceremony prep or integration.",
      website: "https://schoolofmovementmedicine.com/events",
      relevance: 4,
      category: "retreats",
      image: harborImg,
      imageAlt: "Victoria & Alfred Waterfront harbour, Cape Town",
      gradient: "from-[#ffb347]/80 to-[#5a3a10]",
      order: 8,
    },
    {
      _id: "circuitEvent-organik",
      _type: "circuitEvent",
      name: "Organik: Love Project",
      slug: { _type: "slug", current: "organik-love-project" },
      type: "Psytrance festival",
      dates: "Apr 11–12, 2026",
      dateStart: "2026-04-11",
      dateEnd: "2026-04-12",
      location: "Dieprivier Farm, Caledon (50km from Somerset West)",
      region: "Western Cape",
      description:
        "Outdoor psytrance festival celebrating 20 years of the Organik brand. Conscious festival space with custom decor, video mapping, professional sound.",
      website: "https://organik.co.za",
      relevance: 4,
      category: "festivals",
      image: townshipImg,
      imageAlt: "Township tour scene, Cape Town",
      gradient: "from-[#5fb7b2] to-[#1a4a45]",
      order: 9,
    },
    {
      _id: "circuitEvent-habitat",
      _type: "circuitEvent",
      name: "Habitat: Whisper in the Woods",
      slug: { _type: "slug", current: "habitat-whisper-in-the-woods" },
      type: "Psytrance festival",
      dates: "Mar 28–29, 2026 (next TBA)",
      dateStart: "2026-03-28",
      dateEnd: "2026-03-29",
      location: "Otium Oasis, Tesselaarsdal, Caledon",
      region: "Western Cape",
      description:
        "Psytrance and progressive electronic music with a forest gathering vibe. Intimate gathering emphasizing reconnection with nature, rhythm, and community.",
      relevance: 4,
      category: "festivals",
      image: alphenImg2,
      imageAlt: "Shaded forest trail with rocks, Cape Town",
      gradient: "from-[#1e4a3a] to-[#0a1a12]",
      order: 10,
    },
    {
      _id: "circuitEvent-reforest",
      _type: "circuitEvent",
      name: "Reforest Fest",
      slug: { _type: "slug", current: "reforest-fest" },
      type: "Eco-festival",
      dates: "Apr 3–6, 2026",
      dateStart: "2026-04-03",
      dateEnd: "2026-04-06",
      location: "Bodhi Khaya Nature Retreat, Stanford (150km from CT)",
      region: "Western Cape",
      description:
        "Four-day eco-festival blending arts, culture, music, and reforestation. Saturday morning tree-planting of 5,000+ indigenous trees. Run by Greenpop Foundation.",
      website: "https://greenpop.org/reforest-fest",
      relevance: 3,
      category: "festivals",
      image: norvalImg,
      imageAlt: "Norval Foundation gardens, Cape Town",
      gradient: "from-[#00e5cc]/60 to-[#0a3d38]",
      order: 11,
    },
    {
      _id: "circuitEvent-ceremony-friday",
      _type: "circuitEvent",
      name: "Ceremony. (Weekly Ritual)",
      slug: { _type: "slug", current: "ceremony-friday" },
      type: "Recurring wellness event",
      dates: "Every Friday",
      location: "Light House Holistic, 50 Bree St, Cape Town CBD",
      region: "Western Cape",
      description:
        "75-minute elevated yoga flow and meditation session at Light House Holistic. Good anchor point for Cape Town visitors between safari departures.",
      website: "https://lighthouseholistic.co.za",
      relevance: 5,
      category: "local-rituals",
      image: boKaapImg,
      imageAlt: "Colourful Bo-Kaap neighbourhood, Cape Town",
      gradient: "from-[#ff2d78]/60 to-[#4a0a28]",
      order: 12,
    },
    {
      _id: "circuitEvent-sacred-sites-table-mountain",
      _type: "circuitEvent",
      name: "Sacred Sites of Table Mountain",
      slug: { _type: "slug", current: "sacred-sites-table-mountain" },
      type: "Guided tour",
      dates: "Ongoing (by booking)",
      location: "Table Mountain, Cape Town",
      region: "Western Cape",
      description:
        "Day tours of Table Mountain's sacred sites with Dean Liprini, 27-year archaeoastronomy researcher and geomancer. 100+ catalogued sites that most hikers walk right past.",
      website: "https://deanliprini.com",
      relevance: 4,
      category: "sacred-sites",
      image: lionsHeadImg2,
      imageAlt: "Lion's Head mountain, Cape Town",
      gradient: "from-[#2a1a4a] to-[#0a0a14]",
      order: 13,
    },
    {
      _id: "circuitEvent-garden-route",
      _type: "circuitEvent",
      name: "Garden Route Activation Journey",
      slug: { _type: "slug", current: "garden-route-activation-journey" },
      type: "Multi-day pilgrimage",
      dates: "May 13–25, 2026",
      dateStart: "2026-05-13",
      dateEnd: "2026-05-25",
      location: "Garden Route, Western Cape",
      region: "Western Cape",
      description:
        "13-night journey through the Garden Route's sacred landscape with Dean Liprini. Archaeoastronomy, geomancy, and earth-energy work at 17+ catalogued sites.",
      website: "https://deanliprini.com",
      relevance: 4,
      category: "sacred-sites",
      image: coastalCliffsImg,
      imageAlt: "Coastal cliffs and ocean, Western Cape",
      gradient: "from-[#ffb347]/70 to-[#5a3a10]",
      order: 14,
    },
    {
      _id: "circuitEvent-wanderbay",
      _type: "circuitEvent",
      name: "Wanderbay",
      slug: { _type: "slug", current: "wanderbay" },
      type: "Electronic music festival",
      dates: "Dec 28 + 31, 2026 (TBA)",
      location: "Plettenberg Bay",
      region: "Western Cape",
      description:
        "NYE electronic music festival: Afro house, disco, and electronic across multiple stages. Two-day format over the New Year period.",
      website: "https://wanderbay.co.za",
      relevance: 4,
      category: "festivals",
      image: beachCoveImg,
      imageAlt: "Turquoise bay and boulders, Cape Town coastline",
      gradient: "from-[#00e5cc]/70 to-[#0a3d38]",
      order: 15,
    },
    {
      _id: "circuitEvent-meso-dose",
      _type: "circuitEvent",
      name: "Meso-Dose Nature Ceremony",
      slug: { _type: "slug", current: "meso-dose-nature-ceremony" },
      type: "Private ceremony",
      dates: "Ongoing — by arrangement",
      location: "Newlands Forest, Cape Town",
      region: "Western Cape",
      description:
        "Small-group outdoor ceremony in the Newlands Forest. Sub-ceremony doses, integration circle, and guided nature walk. Facilitated by Kshetra.",
      relevance: 5,
      category: "retreats",
      image: alphenImg2,
      imageAlt: "Shaded forest trail with rocks, Cape Town",
      gradient: "from-[#1e4a3a] to-[#0a1a12]",
      order: 16,
    },
  ];
  for (const event of events) await upsert(event);

  // ── 12. Field Notes Page ────────────────────────────────────────────────
  console.log("\n12. Field Notes Page");
  await upsert({
    _id: "fieldNotesPage-singleton",
    _type: "fieldNotesPage",
    eyebrow: "Field notes",
    heading: "Field Notes",
    description:
      "Dispatches from the intersection of geography, ceremony, and consciousness. Written by people who've actually been there.",
  });

  console.log("\n✅ Seed complete! All documents created in Sanity.\n");
  console.log("Next: open /studio and publish each document so it goes live in production.\n");
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
