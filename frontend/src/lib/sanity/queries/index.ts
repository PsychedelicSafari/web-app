import { groq } from "next-sanity";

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
  seo
}`;

export const fieldNoteSlugsQuery = groq`*[_type == "fieldNote" && status == "published"] {
  "slug": slug.current
}`;
