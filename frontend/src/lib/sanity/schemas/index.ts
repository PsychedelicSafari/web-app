import { aboutPageType } from "./aboutPage";
import { announcementTickerType } from "./announcementTicker";
import { navSectionType } from "./navSection";
import { footerSectionType } from "./footerSection";
import { heroSectionType } from "./heroSection";
import { tourIndexType, tourCardType } from "./tourSection";
import { experiencePillarsSectionType } from "./experiencePillarsSection";
import { territorySectionType } from "./territorySection";
import { testimonialSectionType, testimonialType } from "./testimonial";
import { corporateCtaSectionType } from "./corporateCtaSection";
import { contactSectionType } from "./contactSection";
import { circuitPageType } from "./circuitPage";
import { circuitEventPageType } from "./circuitEventPage";
import { circuitEventType } from "./circuitEvent";
import { fieldNotesPageType } from "./fieldNotesPage";
import { fieldNotePostPageType } from "./fieldNotePostPage";
import { fieldNoteType } from "./fieldNote";

export const schemaTypes = [
  // Sitewide
  navSectionType,
  footerSectionType,
  announcementTickerType,
  // About page
  aboutPageType,
  // Home page
  heroSectionType,
  tourIndexType,
  tourCardType,
  experiencePillarsSectionType,
  territorySectionType,
  testimonialSectionType,
  testimonialType,
  corporateCtaSectionType,
  contactSectionType,
  // The Circuit
  circuitPageType,
  circuitEventPageType,
  circuitEventType,
  // Field Notes
  fieldNotesPageType,
  fieldNotePostPageType,
  fieldNoteType,
];
