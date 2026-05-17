import { aboutPageType } from "./aboutPage";
import { announcementTickerType } from "./announcementTicker";
import { navSectionType } from "./navSection";
import { footerSectionType } from "./footerSection";
import { heroSectionType } from "./heroSection";
import { tourIndexType, tourCardType } from "./tourSection";
import { homepageCircuitSectionType } from "./homepageCircuitSection";
import { territorySectionType } from "./territorySection";
import { contactSectionType } from "./contactSection";
import { circuitPageType } from "./circuitPage";
import { circuitEventPageType } from "./circuitEventPage";
import { circuitEventType } from "./circuitEvent";
import { fieldNotesPageType } from "./fieldNotesPage";
import { fieldNotePostPageType } from "./fieldNotePostPage";
import { fieldNoteType } from "./fieldNote";
import { galleryPageType } from "./galleryPage";
import { galleryPhotoType } from "./galleryPhoto";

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
  homepageCircuitSectionType,
  territorySectionType,
  contactSectionType,
  // The Circuit
  circuitPageType,
  circuitEventPageType,
  circuitEventType,
  // Field Notes
  fieldNotesPageType,
  fieldNotePostPageType,
  fieldNoteType,
  // Gallery
  galleryPageType,
  galleryPhotoType,
];
