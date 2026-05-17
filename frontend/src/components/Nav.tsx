import { client } from "@/lib/sanity/client";
import { announcementTickerQuery, navSectionQuery } from "@/lib/sanity/queries";
import { NavClient, type NavLink } from "@/components/NavClient";

type NavData = {
  brandWordPrimary?: string;
  brandWordItalic?: string;
  brandAriaLabel?: string;
  navLinks?: NavLink[];
  ctaLabel?: string;
  ctaHref?: string;
  mobileMenuLabel?: string;
};

type TickerData = { text?: string };

const DEFAULTS = {
  brandWordPrimary: "Psychedelic",
  brandWordItalic: "Safari",
  brandAriaLabel: "Psychedelic Safari home",
  navLinks: [
    { label: "Tours", href: "/#tours" },
    { label: "The Circuit", href: "/the-circuit" },
    { label: "Field Notes", href: "/field-notes" },
    { label: "Gallery", href: "/gallery" },
    { label: "About", href: "/about" },
  ] satisfies NavLink[],
  ctaLabel: "Enquire",
  ctaHref: "/#register",
  mobileMenuLabel: "Menu +",
  tickerText:
    "PSYCHEDELIC SAFARI · CAPE TOWN → TANKWA KAROO · SCREENING-FIRST · NEWLANDS FOREST BASE CAMP · CONSCIOUS FESTIVAL CIRCUIT · YOUR EGO CALLED, IT'S NOT COMING · SIDE EFFECTS MAY INCLUDE PERSPECTIVE · ",
};

export async function Nav() {
  const [nav, ticker] = await Promise.all([
    client.fetch<NavData | null>(navSectionQuery).catch(() => null),
    client.fetch<TickerData | null>(announcementTickerQuery).catch(() => null),
  ]);

  const baseLinks = nav?.navLinks?.length ? nav.navLinks : DEFAULTS.navLinks;
  const galleryLink: NavLink = { label: "Gallery", href: "/gallery" };
  const hasGallery = baseLinks.some((l) => l.href === "/gallery");
  const aboutIdx = baseLinks.findIndex((l) => l.href === "/about");
  const mergedLinks = hasGallery
    ? baseLinks
    : aboutIdx >= 0
      ? [...baseLinks.slice(0, aboutIdx), galleryLink, ...baseLinks.slice(aboutIdx)]
      : [...baseLinks, galleryLink];

  return (
    <NavClient
      brandWordPrimary={nav?.brandWordPrimary?.trim() || DEFAULTS.brandWordPrimary}
      brandWordItalic={nav?.brandWordItalic?.trim() || DEFAULTS.brandWordItalic}
      brandAriaLabel={nav?.brandAriaLabel?.trim() || DEFAULTS.brandAriaLabel}
      navLinks={mergedLinks}
      ctaLabel={nav?.ctaLabel?.trim() || DEFAULTS.ctaLabel}
      ctaHref={nav?.ctaHref?.trim() || DEFAULTS.ctaHref}
      mobileMenuLabel={nav?.mobileMenuLabel?.trim() || DEFAULTS.mobileMenuLabel}
      tickerText={ticker?.text?.trim() || DEFAULTS.tickerText}
    />
  );
}
