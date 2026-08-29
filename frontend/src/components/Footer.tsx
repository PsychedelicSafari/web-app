import { client } from "@/lib/sanity/client";
import { footerSectionQuery } from "@/lib/sanity/queries";
import { FooterClient, type FooterLink } from "@/components/FooterClient";
import { liveEmail } from "@/lib/retired-contacts";

type FooterData = {
  brandWordPrimary?: string;
  brandWordItalic?: string;
  locationCaption?: string;
  blurb?: string;
  exploreLabel?: string;
  exploreLinks?: FooterLink[];
  contactLabel?: string;
  whatsappLabel?: string;
  whatsappHref?: string;
  email?: string;
  addressHref?: string;
  addressLine1?: string;
  addressLine2?: string;
  instagramHref?: string;
  websiteHref?: string;
  signupLabel?: string;
  signupBlurb?: string;
  signupPlaceholder?: string;
  signupButtonLabel?: string;
  signupSuccessMessage?: string;
  signupFootnote?: string;
  copyrightTemplate?: string;
  disclaimer?: string;
};

const DEFAULTS = {
  brandWordPrimary: "Psychedelic",
  brandWordItalic: "Safari",
  locationCaption: "Cape Town · South Africa",
  blurb:
    "Curated guide network for psychedelic wellness, festivals, and sacred sites. Base camp: Panorama Guest House, Newlands Forest.",
  exploreLabel: "Explore",
  exploreLinks: [
    { label: "Tours", href: "#tours" },
    { label: "The Circuit", href: "/the-circuit" },
    { label: "Field Notes", href: "/field-notes" },
    { label: "Gallery", href: "/gallery" },
    { label: "About", href: "/about" },
    { label: "Territory", href: "#territory" },
    { label: "Register", href: "#register" },
  ] satisfies FooterLink[],
  contactLabel: "Reach us",
  whatsappLabel: "WhatsApp · +27 79 523 6855",
  whatsappHref: "https://wa.me/27795236855",
  email: "",
  addressHref: "https://www.panoramaguesthouse.com/",
  addressLine1: "10 Orchard Heights, Newlands",
  addressLine2: "Cape Town, ZA",
  signupLabel: "Trip notes",
  signupBlurb:
    "Quarterly dispatches. No automated newsletter — we send one when we have something to say.",
  signupPlaceholder: "you@email.com",
  signupButtonLabel: "Subscribe",
  signupSuccessMessage: "You're on the list. We'll be in touch.",
  signupFootnote: "No egos were harmed in the making of this website. A few were gently dissolved.",
  copyrightTemplate: "© {{year}} Psychedelic Safari · All rights reserved.",
  disclaimer:
    "This website does not provide medical advice. Psychedelic experiences carry real risks. Always consult a qualified healthcare professional. Screening is mandatory for facilitated experiences we help arrange.",
};

export async function Footer() {
  const data = await client.fetch<FooterData | null>(footerSectionQuery).catch(() => null);
  const year = new Date().getFullYear();
  const tmpl = data?.copyrightTemplate?.trim() || DEFAULTS.copyrightTemplate;
  const copyrightLine = tmpl.replace(/\{\{\s*year\s*\}\}/g, String(year));

  return (
    <FooterClient
      brandWordPrimary={data?.brandWordPrimary?.trim() || DEFAULTS.brandWordPrimary}
      brandWordItalic={data?.brandWordItalic?.trim() || DEFAULTS.brandWordItalic}
      locationCaption={data?.locationCaption?.trim() || DEFAULTS.locationCaption}
      blurb={data?.blurb?.trim() || DEFAULTS.blurb}
      exploreLabel={data?.exploreLabel?.trim() || DEFAULTS.exploreLabel}
      exploreLinks={data?.exploreLinks?.length ? data.exploreLinks : DEFAULTS.exploreLinks}
      contactLabel={data?.contactLabel?.trim() || DEFAULTS.contactLabel}
      whatsappLabel={data?.whatsappLabel?.trim() || DEFAULTS.whatsappLabel}
      whatsappHref={data?.whatsappHref?.trim() || DEFAULTS.whatsappHref}
      email={liveEmail(data?.email)}
      addressHref={data?.addressHref?.trim() || DEFAULTS.addressHref}
      addressLine1={data?.addressLine1?.trim() || DEFAULTS.addressLine1}
      addressLine2={data?.addressLine2?.trim() || DEFAULTS.addressLine2}
      instagramHref={data?.instagramHref ?? null}
      websiteHref={data?.websiteHref ?? null}
      signupLabel={data?.signupLabel?.trim() || DEFAULTS.signupLabel}
      signupBlurb={data?.signupBlurb?.trim() || DEFAULTS.signupBlurb}
      signupPlaceholder={data?.signupPlaceholder?.trim() || DEFAULTS.signupPlaceholder}
      signupButtonLabel={data?.signupButtonLabel?.trim() || DEFAULTS.signupButtonLabel}
      signupSuccessMessage={data?.signupSuccessMessage?.trim() || DEFAULTS.signupSuccessMessage}
      signupFootnote={data?.signupFootnote?.trim() || DEFAULTS.signupFootnote}
      copyrightLine={copyrightLine}
      disclaimer={data?.disclaimer?.trim() || DEFAULTS.disclaimer}
    />
  );
}
