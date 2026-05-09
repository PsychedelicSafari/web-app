import { groq } from "next-sanity";

export const announcementTickerQuery = groq`*[_type == "announcementTicker" && _id == "announcementTicker-singleton"][0] {
  text
}`;

export const heroSectionQuery = groq`*[_type == "heroSection" && _id == "heroSection-singleton"][0] {
  badgeLeft,
  badgeRight,
  heroCtaLabel,
  heroCtaHref,
  heroImage,
  subHeroBody,
  subHeroChips,
  subHeroPrimaryCtaLabel,
  subHeroPrimaryCtaHref,
  subHeroSecondaryLabel,
  subHeroSecondaryHref,
  subHeroImages[] { image, alt }
}`;

export const tourIndexQuery = groq`*[_type == "tourIndex" && _id == "tourIndex-singleton"][0] {
  yearLabel,
  footerNote,
  ctaLabel,
  ctaHref,
  indexRows[] { id, name, meta, href }
}`;

export const tourCardsQuery = groq`*[_type == "tourCard"] | order(order asc) {
  _id,
  label,
  name,
  tagline,
  duration,
  groupSize,
  price,
  priceUnit,
  ctaLabel,
  ctaHref,
  ctaExternal,
  image,
  imageAlt
}`;

export const experiencePillarsSectionQuery = groq`*[_type == "experiencePillarsSection" && _id == "experiencePillarsSection-singleton"][0] {
  eyebrow,
  heading,
  pillars[] { fig, caption, label, headline, body, tag, image, imageAlt }
}`;

export const territorySectionQuery = groq`*[_type == "territorySection" && _id == "territorySection-singleton"][0] {
  eyebrow,
  heading,
  figLabel,
  italicSubheading,
  bodyParagraph1,
  bodyParagraph2,
  baseCampLabel,
  baseCampName,
  baseCampAddress,
  baseCampLinkLabel,
  baseCampLinkHref,
  mainImage,
  mainImageAlt,
  stats[] { value, label }
}`;

export const testimonialSectionQuery = groq`*[_type == "testimonialSection" && _id == "testimonialSection-singleton"][0] {
  headerText,
  footerNote
}`;

export const testimonialsQuery = groq`*[_type == "testimonial"] | order(order asc) {
  _id,
  text,
  label
}`;

export const corporateCtaSectionQuery = groq`*[_type == "corporateCtaSection" && _id == "corporateCtaSection-singleton"][0] {
  headline,
  subheading,
  perks,
  couponTitle,
  couponDiscount,
  couponDiscountLabel,
  couponFinePrint,
  cta1Label,
  cta1Href,
  cta2Label,
  cta2Href
}`;

export const contactSectionQuery = groq`*[_type == "contactSection" && _id == "contactSection-singleton"][0] {
  eyebrow,
  heading,
  body,
  whatsappNumber,
  whatsappMessage,
  baseCampLabel,
  baseCampName,
  baseCampAddress,
  responseTimeText,
  newsletterHeading,
  newsletterBody,
  legalDisclaimer
}`;

export const circuitPageQuery = groq`*[_type == "circuitPage" && _id == "circuitPage-singleton"][0] {
  eyebrow,
  heading,
  description,
  ctaBlockHeading,
  ctaBlockBody,
  ctaBlockLabel,
  ctaBlockHref
}`;

export const circuitEventBySlugQuery = groq`*[_type == "circuitEvent" && slug.current == $slug][0] {
  _id,
  name,
  "slug": slug.current,
  type,
  dates,
  dateStart,
  dateEnd,
  location,
  region,
  description,
  website,
  note,
  relevance,
  category,
  image,
  imageAlt,
  gradient
}`;

export const circuitEventSlugsQuery = groq`*[_type == "circuitEvent"] {
  "slug": slug.current
}`;

export const circuitEventsQuery = groq`*[_type == "circuitEvent"] | order(coalesce(order, 9999) asc, dateStart asc) {
  _id,
  name,
  "slug": slug.current,
  type,
  dates,
  dateStart,
  dateEnd,
  location,
  region,
  description,
  website,
  note,
  relevance,
  category,
  image,
  imageAlt,
  gradient,
  order
}`;

export const fieldNotesPageQuery = groq`*[_type == "fieldNotesPage" && _id == "fieldNotesPage-singleton"][0] {
  eyebrow,
  heading,
  description
}`;

export const fieldNotesQuery = groq`*[_type == "fieldNote" && status == "published"] | order(publishedAt desc) {
  _id,
  title,
  subtitle,
  "slug": slug.current,
  publishedAt,
  category,
  tags,
  readingTime,
  author,
  featuredImage { image, alt, caption },
  "seoDescription": seo.description
}`;

export const fieldNoteBySlugQuery = groq`*[_type == "fieldNote" && slug.current == $slug][0] {
  _id,
  title,
  subtitle,
  "slug": slug.current,
  status,
  publishedAt,
  category,
  tags,
  readingTime,
  author,
  featuredImage { image, alt, caption },
  body,
  seo
}`;

export const fieldNoteSlugsQuery = groq`*[_type == "fieldNote" && status == "published"] {
  "slug": slug.current
}`;
