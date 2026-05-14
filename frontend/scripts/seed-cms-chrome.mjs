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
