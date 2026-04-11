import { capeImages } from "@/lib/cape-images";

export interface SiteEvent {
  id: string;
  slug: string;
  name: string;
  type: string;
  dates: string;
  dateStart?: string;
  dateEnd?: string;
  location: string;
  region: string;
  description: string;
  website?: string;
  instagramHandle?: string;
  relevance: 1 | 2 | 3 | 4 | 5;
  category: "festivals" | "retreats" | "local-rituals" | "sacred-sites";
  image: string;
  imageAlt: string;
  gradient: string;
  href?: string;
  note?: string;
  scrapeable: boolean;
  lastScraped?: string;
}

const events: SiteEvent[] = [
  {
    id: "afrikaburn",
    slug: "afrikaburn",
    name: "Tankwa Karoo Gathering",
    type: "Transformational gathering",
    dates: "Apr 27 – May 3, 2026",
    dateStart: "2026-04-27",
    dateEnd: "2026-05-03",
    location: "Tankwa Karoo (200km north of Cape Town)",
    region: "Northern Cape",
    description:
      "Radical self-expression in the Karoo desert. We help with itinerary planning, camp logistics, and adjacent experiences. Ask us for details.",
    website: "https://afrikaburn.org",
    instagramHandle: "@afrikaburn",
    relevance: 5,
    category: "festivals",
    image: capeImages.waterfrontDusk,
    imageAlt: "Sunset light over Cape Town and the Atlantic",
    gradient: "from-[#ff2d78]/80 to-[#4a0a28]",
    note: "Invitation-only. We can connect you.",
    scrapeable: true,
  },
  {
    id: "spiritfest",
    slug: "spiritfest-africa",
    name: "Spiritfest Africa",
    type: "Wellness festival",
    dates: "Nov 19–22, 2026",
    dateStart: "2026-11-19",
    dateEnd: "2026-11-22",
    location: "Cederkloof, Cederberg mountains",
    region: "Western Cape",
    description:
      "Alcohol-free wellness festival: yoga, meditation, ecstatic dance, sound healing, sacred community in a mountain setting. Limited to 1,500 tickets.",
    website: "https://spiritfest.co.za",
    instagramHandle: "@spiritfestafrica",
    relevance: 5,
    category: "festivals",
    image: capeImages.coastalCliffs,
    imageAlt: "Mountain cliffs and natural landscape",
    gradient: "from-[#5fb7b2] to-[#1a4a45]",
    scrapeable: true,
  },
  {
    id: "bazique",
    slug: "bazique-festival",
    name: "Bazique Festival",
    type: "Arts and music festival",
    dates: "Mar 6–8, 2026 (next edition TBA)",
    dateStart: "2026-03-06",
    dateEnd: "2026-03-08",
    location: "Buffalo Drift, Tulbagh (90 min from CT)",
    region: "Western Cape",
    description:
      "Three-day celebration of music, art, and absurdism. Five music stages, 110 local DJs. Shanti runs an embedded wellness village with yoga, sound healing, and consciousness programming.",
    website: "https://bazique.co.za",
    instagramHandle: "@baziquefestival",
    relevance: 5,
    category: "festivals",
    image: capeImages.woodstockArt,
    imageAlt: "Street art mural, Woodstock, Cape Town",
    gradient: "from-[#ffb347]/80 to-[#5a3a10]",
    scrapeable: true,
  },
  {
    id: "shanti",
    slug: "shanti-festival",
    name: "Shanti Festival",
    type: "Wellness event series",
    dates: "Oct 24–25, 2026",
    dateStart: "2026-10-24",
    dateEnd: "2026-10-25",
    location: "Riverside, Hout Bay (Cape Town)",
    region: "Western Cape",
    description:
      "Family-friendly wellness festival: yoga, dance, meditation, market stalls, music, and community talks. Kesh taught Kundalini here.",
    website: "https://shantifest.co.za",
    instagramHandle: "@shantifestival",
    relevance: 5,
    category: "local-rituals",
    image: capeImages.houtBay,
    imageAlt: "Hout Bay harbour and mountains",
    gradient: "from-[#00e5cc]/70 to-[#0a3d38]",
    scrapeable: true,
  },
  {
    id: "retreat-yourself",
    slug: "retreat-yourself",
    name: "Retreat Yourself",
    type: "Wellness festival",
    dates: "Feb 25–28, 2027",
    dateStart: "2027-02-25",
    dateEnd: "2027-02-28",
    location: "Elandskloof Farm, Citrusdal",
    region: "Western Cape",
    description:
      "Four-day wellness festival with 150+ experiences including sweat lodge, cacao ceremonies, yoga, breathwork, sound healing, and ecstatic dance. Mainstream wellness with a ceremony/integration track.",
    website: "https://retreatyourself.co.za",
    instagramHandle: "@retreatyourselffestival",
    relevance: 4,
    category: "retreats",
    image: capeImages.muizenbergBeach,
    imageAlt: "Muizenberg beach and colourful huts",
    gradient: "from-[#2a1a4a] to-[#0a0a14]",
    scrapeable: true,
  },
  {
    id: "origin",
    slug: "origin-festival",
    name: "Origin Festival",
    type: "Psytrance and art festival",
    dates: "Jan 30 – Feb 1, 2026 (2027 TBA)",
    dateStart: "2026-01-30",
    dateEnd: "2026-02-01",
    location: "Elandskloof Guest Farm, Helderstroom (125km from CT)",
    region: "Western Cape",
    description:
      "Psychedelic music and art festival in a natural valley. Two dance floors curated by Nano Records and TenFold. Emphasizes environmental responsibility and conscious community.",
    website: "https://originfestival.com",
    instagramHandle: "@originfest",
    relevance: 4,
    category: "festivals",
    image: capeImages.alphenTrail,
    imageAlt: "Shaded forest trail with rocks, Cape Town",
    gradient: "from-[#1e4a3a] to-[#0a1a12]",
    scrapeable: true,
  },
  {
    id: "wolfkop",
    slug: "wolfkop-weekender",
    name: "Wolfkop Weekender",
    type: "Boutique electronic festival",
    dates: "Jan 15–19, 2026 (2027 TBA)",
    dateStart: "2026-01-15",
    dateEnd: "2026-01-19",
    location: "Citrusdal Valley, Western Cape",
    region: "Western Cape",
    description:
      "Intimate boutique electronic music festival along the Olifants River. Three signature stages with house, tech, and deep electronic. Spa, creative areas, curated chill spaces. Age restriction: 23+.",
    website: "https://wolfkopweekender.com",
    instagramHandle: "@wolfkopweekender",
    relevance: 4,
    category: "festivals",
    image: capeImages.lionsHead,
    imageAlt: "Lion's Head mountain, Cape Town",
    gradient: "from-[#ffb347]/70 to-[#3a2a10]",
    scrapeable: true,
  },
  {
    id: "ecstasis",
    slug: "ecstasis-movement-medicine",
    name: "ECSTASIS: Movement Medicine",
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
    image: capeImages.harborBoats,
    imageAlt: "Victoria & Alfred Waterfront harbour, Cape Town",
    gradient: "from-[#ffb347]/80 to-[#5a3a10]",
    scrapeable: true,
  },
  {
    id: "organik",
    slug: "organik-love-project",
    name: "Organik: Love Project",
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
    image: capeImages.townshipTour,
    imageAlt: "Township tour scene, Cape Town",
    gradient: "from-[#5fb7b2] to-[#1a4a45]",
    scrapeable: true,
  },
  {
    id: "habitat",
    slug: "habitat-whisper-in-the-woods",
    name: "Habitat: Whisper in the Woods",
    type: "Psytrance festival",
    dates: "Mar 28–29, 2026 (next TBA)",
    dateStart: "2026-03-28",
    dateEnd: "2026-03-29",
    location: "Otium Oasis, Tesselaarsdal, Caledon",
    region: "Western Cape",
    description:
      "Psytrance and progressive electronic music with a forest gathering vibe. Intimate gathering emphasizing reconnection with nature, rhythm, and community.",
    website: "https://quicket.co.za/organisers/28243-habitat",
    relevance: 4,
    category: "festivals",
    image: capeImages.alphenTrail,
    imageAlt: "Shaded forest trail with rocks, Cape Town",
    gradient: "from-[#1e4a3a] to-[#0a1a12]",
    scrapeable: false,
  },
  {
    id: "reforest",
    slug: "reforest-fest",
    name: "Reforest Fest",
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
    image: capeImages.norvalFoundation,
    imageAlt: "Norval Foundation gardens, Cape Town",
    gradient: "from-[#00e5cc]/60 to-[#0a3d38]",
    scrapeable: true,
  },
  {
    id: "ceremony-friday",
    slug: "ceremony-friday",
    name: "Ceremony. (Weekly Ritual)",
    type: "Recurring wellness event",
    dates: "Every Friday",
    location: "Light House Holistic, 50 Bree St, Cape Town CBD",
    region: "Western Cape",
    description:
      "75-minute elevated yoga flow and meditation session at Light House Holistic. Good anchor point for Cape Town visitors between safari departures.",
    website: "https://lighthouseholistic.co.za",
    instagramHandle: "@ceremonysouthafrica",
    relevance: 5,
    category: "local-rituals",
    image: capeImages.boKaap,
    imageAlt: "Colourful Bo-Kaap neighbourhood, Cape Town",
    gradient: "from-[#ff2d78]/60 to-[#4a0a28]",
    scrapeable: false,
  },
  {
    id: "sacred-sites-table-mountain",
    slug: "sacred-sites-table-mountain",
    name: "Sacred Sites of Table Mountain",
    type: "Guided tour",
    dates: "Ongoing (by booking)",
    location: "Table Mountain, Cape Town",
    region: "Western Cape",
    description:
      "Day tours of Table Mountain's sacred sites with Dean Liprini, 27-year archaeoastronomy researcher and geomancer. 100+ catalogued sites that most hikers walk right past.",
    website: "https://deanliprini.com",
    relevance: 4,
    category: "sacred-sites",
    image: capeImages.lionsHead,
    imageAlt: "Lion's Head mountain, Cape Town",
    gradient: "from-[#2a1a4a] to-[#0a0a14]",
    scrapeable: true,
  },
  {
    id: "garden-route-activation",
    slug: "garden-route-activation-journey",
    name: "Garden Route Activation Journey",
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
    image: capeImages.coastalCliffs,
    imageAlt: "Coastal cliffs and ocean, Western Cape",
    gradient: "from-[#ffb347]/70 to-[#5a3a10]",
    scrapeable: true,
  },
  {
    id: "wanderbay",
    slug: "wanderbay",
    name: "Wanderbay",
    type: "Electronic music festival",
    dates: "Dec 28 + 31, 2026 (TBA)",
    location: "Plettenberg Bay",
    region: "Western Cape",
    description:
      "NYE electronic music festival: Afro house, disco, and electronic across multiple stages. Two-day format over the New Year period.",
    website: "https://wanderbay.co.za",
    instagramHandle: "@wanderbayfest",
    relevance: 4,
    category: "festivals",
    image: capeImages.beachCove,
    imageAlt: "Turquoise bay and boulders, Cape Town coastline",
    gradient: "from-[#00e5cc]/70 to-[#0a3d38]",
    scrapeable: true,
  },
];

export function getAllEvents(): SiteEvent[] {
  return events;
}

export function getPreviewEvents(count = 6): SiteEvent[] {
  return events
    .filter((e) => e.relevance >= 4)
    .sort((a, b) => b.relevance - a.relevance)
    .slice(0, count);
}

export const EVENT_CATEGORIES = [
  { value: "festivals" as const, label: "Festivals" },
  { value: "retreats" as const, label: "Retreats" },
  { value: "local-rituals" as const, label: "Local Rituals" },
  { value: "sacred-sites" as const, label: "Sacred Sites" },
];
