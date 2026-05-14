import { groq } from "next-sanity";

// Site-wide chrome
export const navSectionQuery = groq`*[_type == "navSection" && _id == "navSection-singleton"][0] {
  brandWordPrimary,
  brandWordItalic,
  brandAriaLabel,
  navLinks[]{ label, href },
  ctaLabel,
  ctaHref,
  mobileMenuLabel
}`;

export const footerSectionQuery = groq`*[_type == "footerSection" && _id == "footerSection-singleton"][0] {
  brandWordPrimary,
  brandWordItalic,
  locationCaption,
  blurb,
  exploreLabel,
  exploreLinks[]{ label, href },
  contactLabel,
  whatsappLabel,
  whatsappHref,
  email,
  addressHref,
  addressLine1,
  addressLine2,
  instagramHref,
  websiteHref,
  signupLabel,
  signupBlurb,
  signupPlaceholder,
  signupButtonLabel,
  signupSuccessMessage,
  signupFootnote,
  copyrightTemplate,
  disclaimer
}`;

export const announcementTickerQuery = groq`*[_type == "announcementTicker" && _id == "announcementTicker-singleton"][0] {
  text
}`;

// The Circuit — index + detail chrome
export const circuitPageQuery = groq`*[_type == "circuitPage" && _id == "circuitPage-singleton"][0] {
  eyebrow,
  heading,
  description,
  ctaBlockHeading,
  ctaBlockBody,
  ctaBlockLabel,
  ctaBlockHref,
  metaTitle,
  metaDescription,
  "featuredEvent": featuredEvent-> {
    _id,
    name,
    "slug": slug.current
  }
}`;

export const circuitEventPageQuery = groq`*[_type == "circuitEventPage" && _id == "circuitEventPage-singleton"][0] {
  backLinkLabel,
  inclusionHeading,
  inclusionDefaults[]{ label, description },
  ctaEyebrow,
  ctaHeading,
  ctaSub,
  ctaPrimaryLabel,
  ctaPrimaryHref,
  ctaWhatsappLabel,
  ctaWhatsappHref,
  relatedHeading,
  metaTitleSuffix
}`;

// Field Notes — index + detail chrome
export const fieldNotesPageQuery = groq`*[_type == "fieldNotesPage" && _id == "fieldNotesPage-singleton"][0] {
  eyebrow,
  heading,
  description,
  featuredKicker,
  gridEyebrow,
  gridCountSuffix,
  readMoreLabel,
  metaTitle,
  metaDescription,
  "featuredPost": featuredPost-> {
    _id,
    title,
    subtitle,
    "slug": slug.current,
    publishedAt,
    category,
    readingTime,
    author
  }
}`;

export const fieldNotePostPageQuery = groq`*[_type == "fieldNotePostPage" && _id == "fieldNotePostPage-singleton"][0] {
  bylineFallbackAuthor,
  readingTimeSuffix,
  tldrEyebrow,
  tldrDefaultItems,
  relatedEyebrow,
  relatedReadLabel,
  metaTitleSuffix
}`;

// About page
export const aboutPageQuery = groq`*[_type == "aboutPage" && _id == "aboutPage-singleton"][0] {
  heroEyebrow,
  heroH1,
  heroLead,
  kshetraPhoto,
  kshetraPhotoAlt,
  kshetraEyebrow,
  kshetraName,
  kshetraSubtitle,
  kshetraBio,
  kshetraPullquote,
  kshetraChips,
  davidPhoto,
  davidPhotoAlt,
  davidEyebrow,
  davidName,
  davidBio,
  values[] { _key, eyebrow, heading, body },
  ctaHeading,
  ctaBody,
  ctaButtonLabel,
  ctaWhatsappNumber
}`;

// Circuit events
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
  gradient,
  bodyParagraphs,
  pullquote,
  inclusions[]{ label, description }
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

// Field notes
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
  tldr,
  seo
}`;

export const fieldNoteSlugsQuery = groq`*[_type == "fieldNote" && status == "published"] {
  "slug": slug.current
}`;
