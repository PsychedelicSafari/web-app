/**
 * Seeds the site-wide and page-level "chrome" singletons used by the new CMS
 * model: navSection, footerSection, circuitPage, circuitEventPage,
 * fieldNotesPage, fieldNotePostPage.
 *
 * Re-runnable. Uses createIfNotExists for the document, then setIfMissing
 * for individual fields so editor changes are never clobbered.
 *
 * Run: node scripts/seed-cms-chrome.mjs
 */

import { createClient } from "@sanity/client";
import { readFileSync } from "fs";
import { resolve, join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

const raw = readFileSync(join(ROOT, ".env.local"), "utf8");
const env = {};
for (const line of raw.split("\n")) {
  const [k, ...rest] = line.split("=");
  if (k && rest.length) env[k.trim()] = rest.join("=").trim();
}

const client = createClient({
  projectId: env["NEXT_PUBLIC_SANITY_PROJECT_ID"],
  dataset: "production",
  apiVersion: "2024-01-01",
  token: env["SANITY_API_TOKEN"],
  useCdn: false,
});

const docs = [
  {
    _id: "navSection-singleton",
    _type: "navSection",
    brandWordPrimary: "Psychedelic",
    brandWordItalic: "Safari",
    brandAriaLabel: "Psychedelic Safari home",
    navLinks: [
      { _key: "n1", label: "Tours", href: "/#tours" },
      { _key: "n2", label: "The Circuit", href: "/the-circuit" },
      { _key: "n3", label: "Field Notes", href: "/field-notes" },
      { _key: "n4", label: "About", href: "/about" },
    ],
    ctaLabel: "Enquire",
    ctaHref: "/#register",
    mobileMenuLabel: "Menu +",
  },
  {
    _id: "footerSection-singleton",
    _type: "footerSection",
    brandWordPrimary: "Psychedelic",
    brandWordItalic: "Safari",
    locationCaption: "Cape Town · South Africa",
    blurb:
      "Curated guide network for psychedelic wellness, festivals, and sacred sites. Base camp: Panorama Guest House, Newlands Forest.",
    exploreLabel: "Explore",
    exploreLinks: [
      { _key: "e1", label: "Tours", href: "#tours" },
      { _key: "e2", label: "The Circuit", href: "/the-circuit" },
      { _key: "e3", label: "Field Notes", href: "/field-notes" },
      { _key: "e4", label: "Territory", href: "#territory" },
      { _key: "e5", label: "Register", href: "#register" },
    ],
    contactLabel: "Reach us",
    whatsappLabel: "WhatsApp · +27 79 523 6855",
    whatsappHref: "https://wa.me/27795236855",
    email: "kshetra@psychedelicsafari.guide",
    addressHref: "https://www.panoramaguesthouse.com/",
    addressLine1: "10 Orchard Heights, Newlands",
    addressLine2: "Cape Town, ZA",
    signupLabel: "Trip notes",
    signupBlurb:
      "Quarterly dispatches. No automated newsletter — we send one when we have something to say.",
    signupPlaceholder: "you@email.com",
    signupButtonLabel: "Subscribe",
    signupSuccessMessage: "You're on the list. We'll be in touch.",
    signupFootnote:
      "No egos were harmed in the making of this website. A few were gently dissolved.",
    copyrightTemplate: "© {{year}} Psychedelic Safari · All rights reserved.",
    disclaimer:
      "This website does not provide medical advice. Psychedelic experiences carry real risks. Always consult a qualified healthcare professional. Screening is mandatory for facilitated experiences we help arrange.",
  },
  {
    _id: "circuitPage-singleton",
    _type: "circuitPage",
    eyebrow: "The circuit",
    heading: "The conscious festival circuit.",
    description:
      "Festivals, retreats, ceremonies, and sacred site walks across the Western Cape. We help you plan around what you already want to attend.",
    ctaBlockHeading: "Building a trip around an event?",
    metaTitle: "The Circuit | Psychedelic Safari",
    metaDescription:
      "Festivals, retreats, ceremonies, and sacred site walks across the Western Cape. We help you plan around what you already want to attend.",
  },
  {
    _id: "circuitEventPage-singleton",
    _type: "circuitEventPage",
    backLinkLabel: "← The Circuit",
    inclusionHeading: "What's included",
    inclusionDefaults: [
      {
        _key: "i1",
        label: "Logistics",
        description:
          "Full-day access from 07h00. Bring water, comfortable layers, and a cushion. Transport from the Newlands base camp is included in facilitated bookings. No prior experience required.",
      },
      {
        _key: "i2",
        label: "Integration",
        description:
          "A 90-minute integration session is included in the price. Held within one week of the experience, by video or in person, with the same facilitator who held the ceremony.",
      },
      {
        _key: "i3",
        label: "Screening",
        description:
          "Mandatory pre-experience screening call with the facilitator. Medical history, current medications, and intention are discussed in full. This is not a formality — it is part of the work.",
      },
    ],
    ctaEyebrow: "Plan this with us",
    ctaHeading: "Book your place on the circuit",
    ctaSub:
      "Screening is the first step. Send an enquiry and we'll follow up within 24 hours — WhatsApp preferred.",
    ctaPrimaryLabel: "Send enquiry",
    ctaPrimaryHref: "mailto:kshetra@psychedelicsafari.guide",
    ctaWhatsappLabel: "Plan on WhatsApp",
    ctaWhatsappHref: "https://wa.me/27795236855",
    relatedHeading: "Also on the circuit.",
    metaTitleSuffix: " | The Circuit | Psychedelic Safari",
  },
  {
    _id: "fieldNotesPage-singleton",
    _type: "fieldNotesPage",
    eyebrow: "Field Notes",
    heading: "Dispatches from the edge.",
    description:
      "We write when we have something to say. No newsletter cadence, no content calendar.",
    featuredKicker: "Latest dispatch",
    gridEyebrow: "All Dispatches",
    gridCountSuffix: "issues",
    readMoreLabel: "Read →",
    metaTitle: "Field Notes | Psychedelic Safari",
    metaDescription:
      "Dispatches from the edge. We write when we have something to say. No newsletter cadence, no content calendar.",
  },
  {
    _id: "heroSection-singleton",
    _type: "heroSection",
    stampLeft: "Cape Town",
    stampRight: "South Africa",
    headlineWord1: "Psychedelic",
    headlineWord2: "Safari",
    subCopy:
      "A screened guide network for forest walks, sacred sites, and the conscious festival circuit. Five years on the ground, several egos gently resolved.",
    primaryCtaLabel: "Book a private tour",
    primaryCtaHref: "#register",
    secondaryCtaLabel: "See the circuit →",
    secondaryCtaHref: "#circuit",
    chips: ["Licensed guide", "Screening-first", "5+ years on the ground"],
  },
  {
    _id: "tourIndex-singleton",
    _type: "tourIndex",
    yearLabel: "2026 Exclusives",
    panelHeading: "Psychedelic Safari",
    panelSubtitle: "An index of the season.",
    panelDescription:
      "Base camp: Panorama Guest House, Newlands Forest.\nDirect access to Table Mountain National Park.",
    indexRows: [
      {
        _key: "ti1",
        name: "Kirstenbosch Wild Side",
        meta: "Half day · from R300 / hr",
        href: "https://www.viator.com/tours/Cape-Town/Explore-the-wild-side-of-Kirstenbosch-Gardens/d318-5529942P2",
        external: true,
      },
      {
        _key: "ti2",
        name: "Half-Day Peninsula Safari",
        meta: "Private · from R2,000 / group",
        href: "/#register",
        external: false,
      },
      {
        _key: "ti3",
        name: "Full-Day Private Safari",
        meta: "Private · from R3,000 / group",
        href: "/#register",
        external: false,
      },
      {
        _key: "ti4",
        name: "Festival Circuit Itinerary",
        meta: "Multi-day · screening required",
        href: "/the-circuit",
        external: false,
      },
    ],
    ctaLabel: "Book the collection",
    ctaHref: "/#register",
    footerNote: "Small groups only. We prefer quality breakthroughs over quantity.",
  },
  {
    _id: "homepageCircuitSection-singleton",
    _type: "homepageCircuitSection",
    eyebrow: "The Circuit",
    heading: "The conscious festival circuit.",
    lead: "Festivals, retreats, ceremonies, and sacred site walks across the Western Cape. We help you plan around what you already want to attend.",
    previewCount: 4,
    viewAllLabel: "View all events →",
    viewAllHref: "/the-circuit",
  },
  {
    _id: "territorySection-singleton",
    _type: "territorySection",
    eyebrow: "Territory",
    headingPre: "The land we",
    headingEm: "work in",
    headingPost: ".",
    lead: "Five years on the ground, with a real address. Cape Town is the anchor, forests, sacred sites, and the conscious festival circuit fan out from there.",
    baseCampFigLabel: "Fig. 4 · Newlands, Cape Town",
    baseCampEyebrow: "Base camp",
    baseCampNamePre: "Panorama",
    baseCampNameEm: "Guest House",
    baseCampBody:
      "Highest point in Newlands, at the foothills of Table Mountain. Direct forest access into Table Mountain National Park and the Contour Path network.",
    baseCampStats: [
      { _key: "s1", value: "180°", label: "ocean views" },
      { _key: "s2", value: "2.2km", label: "to Kirstenbosch" },
      { _key: "s3", value: "14km", label: "to the cableway" },
      { _key: "s4", value: "3", label: "cities · JHB · DBN · CPT" },
    ],
    baseCampAddressLabel: "Address",
    baseCampAddress: "10 Orchard Heights, Newlands, Cape Town",
    baseCampPrimaryLabel: "Visit the guest house",
    baseCampPrimaryHref: "https://www.panoramaguesthouse.com/",
    baseCampSecondaryLabel: "Plan a stay",
    baseCampSecondaryHref: "/#register",
    regions: [
      {
        _key: "r1",
        eyebrow: "Cape Town",
        name: "The Mountain",
        italic: "Mother City. Foothills of Table Mountain.",
        body: "Newlands Forest, Kirstenbosch, the Contour Path, Skeleton's Gorge. Sacred sites and coastline within an hour of base camp.",
        bullets: ["Forest walks", "Sacred sites", "Half-day circuits"],
        shadow: "pink",
        art: "mountain",
      },
      {
        _key: "r2",
        eyebrow: "Tankwa Karoo",
        name: "The Open Plain",
        italic: "Where the horizon does the work.",
        body: "The Karoo is what you came for, whether you know it yet or not. Open sky, dust, distance, and nothing to react to. The annual gathering season draws conscious travellers from across Southern Africa.",
        bullets: ["Festival circuit", "Convoy support", "Open-sky ceremony"],
        shadow: "cyan",
        art: "karoo",
      },
      {
        _key: "r3",
        eyebrow: "Beyond Cape Town",
        name: "The Wider Cape",
        italic: "Relationships across the country.",
        body: "Trusted facilitators and integration partners in Johannesburg, Durban, the Winelands, and the Garden Route. We co-design custom itineraries.",
        bullets: ["Johannesburg", "Durban", "Garden Route"],
        shadow: "mustard",
        art: "beyond",
      },
    ],
    footnote:
      "We don't run trips we wouldn't do ourselves. If the region's not here, we'll either find a partner who knows it, or tell you to go somewhere else.",
  },
  {
    _id: "contactSection-singleton",
    _type: "contactSection",
    eyebrow: "Registration",
    headingPre: "Show us you take this",
    headingEm: "seriously",
    headingPost: ".",
    lead: "We screen everyone. Tell us your dates, your group, what you're drawn to. We reply within 24 hours, WhatsApp is fastest.",
    lanyardName: "Robin Mahlangu",
    lanyardCamp: "Camp Lekker · Cell 4",
    lanyardId: "000142",
    lanyardHint: "Tap to flip",
    cardHeading: "Psychedelic Safari · 2026 cohort",
    cardCaption: "9 days · max 6 · screening req.",
    fieldNameLabel: "Your name",
    fieldNamePlaceholder: "First name is fine",
    fieldEmailLabel: "Email",
    fieldEmailPlaceholder: "you@email.com",
    fieldGroupLabel: "Group",
    fieldTrackLabel: "Track",
    fieldMessageLabel: "What are you drawn to?",
    fieldMessagePlaceholder: "Dates, prior experience, what you'd like the week to feel like.",
    primaryCtaLabel: "Send enquiry",
    primaryCtaSubmittingLabel: "Sending...",
    whatsappLabel: "WhatsApp",
    whatsappHref: "https://wa.me/27795236855",
    successHeading: "Enquiry received",
    successBody:
      "We reply within 24 hours, usually sooner. Look for a WhatsApp message from a South African number. Your ego has been notified.",
    successResetLabel: "Send another",
    finePrint:
      "Screening is mandatory for facilitated experiences. This site does not provide medical advice, consult a qualified professional before any psychedelic experience.",
  },
  {
    _id: "fieldNotePostPage-singleton",
    _type: "fieldNotePostPage",
    bylineFallbackAuthor: "Psychedelic Safari",
    readingTimeSuffix: "min read",
    tldrEyebrow: "TL;DR",
    tldrDefaultItems: [
      "Integration is not processing — it's the slow work of weaving what happened into how you actually live.",
      "The two weeks after are the highest-risk period for difficult re-entry. Protect your schedule deliberately.",
      "An insight that takes thirty seconds to arrive can take three months to become behaviour. This is normal, not stalling.",
      "Most integration happens in the ordinary: the commute, the kitchen, the conversation you've been avoiding.",
    ],
    relatedEyebrow: "Continue Reading",
    relatedReadLabel: "Read →",
    metaTitleSuffix: " | Field Notes | Psychedelic Safari",
  },
  {
    _id: "tourCard-kirstenbosch-wild-side",
    _type: "tourCard",
    label: "Signature tour",
    name: "Kirstenbosch Wild Side",
    tagline: "Wild edges of Kirstenbosch, indigenous forest and Afro-Temperate biodiversity.",
    meta: "Half day · up to 6",
    price: "R300",
    priceUnit: "per hour",
    ctaLabel: "Book on Viator",
    ctaHref:
      "https://www.viator.com/tours/Cape-Town/Explore-the-wild-side-of-Kirstenbosch-Gardens/d318-5529942P2",
    ctaExternal: true,
    whatsapp: false,
    art: "forest",
    gradient: "linear-gradient(135deg, #6a9e8e 0%, #3d6b5c 100%)",
    order: 1,
  },
  {
    _id: "tourCard-half-day-peninsula",
    _type: "tourCard",
    label: "Most popular",
    name: "Half-Day Peninsula Safari",
    tagline: "Sacred sites, mountain paths, and coastline in one focused half day.",
    meta: "4–5 hours · up to 3",
    price: "R2,000",
    priceUnit: "per group",
    ctaLabel: "WhatsApp",
    ctaHref: "https://wa.me/27795236855",
    ctaExternal: true,
    whatsapp: true,
    art: "peninsula",
    gradient: "linear-gradient(135deg, #c97a8f 0%, #7a3d4f 100%)",
    order: 2,
  },
  {
    _id: "tourCard-full-day-private",
    _type: "tourCard",
    label: "Signature experience",
    name: "Full-Day Private Safari",
    tagline: "Forest, mountain, ceremony space, and coast. Pack light. You won't need the baggage.",
    meta: "Full day · up to 3",
    price: "R3,000",
    priceUnit: "per group",
    ctaLabel: "WhatsApp",
    ctaHref: "https://wa.me/27795236855",
    ctaExternal: true,
    whatsapp: true,
    art: "fullday",
    gradient: "linear-gradient(135deg, #d4a84b 0%, #8a6a2a 100%)",
    order: 3,
  },
];

async function main() {
  for (const doc of docs) {
    const { _id, _type, ...fields } = doc;
    await client.createIfNotExists({ _id, _type, ...fields });
    await client.patch(_id).setIfMissing(fields).commit();
    // eslint-disable-next-line no-console
    console.log(`  ✓ ${_type}/${_id}`);
  }
  // eslint-disable-next-line no-console
  console.log("\n✅ CMS chrome seeded.\n");
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});
