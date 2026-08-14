// Shared types for homepage Sanity content. Mirror the projections in queries/index.ts.

export type HeroSectionData = {
  stampLeft?: string;
  stampRight?: string;
  headlineWord1?: string;
  headlineWord2?: string;
  subCopy?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  chips?: string[];
};

export type TourIndexData = {
  yearLabel?: string;
  panelHeading?: string;
  panelSubtitle?: string;
  panelDescription?: string;
  indexRows?: { name?: string; meta?: string; href?: string; external?: boolean }[];
  ctaLabel?: string;
  ctaHref?: string;
  footerNote?: string;
};

export type TourCardData = {
  _id: string;
  label?: string;
  name?: string;
  slug?: string;
  tagline?: string;
  meta?: string;
  price?: string;
  priceUnit?: string;
  ctaLabel?: string;
  ctaHref?: string;
  ctaExternal?: boolean;
  whatsapp?: boolean;
  art?: "forest" | "peninsula" | "fullday";
  gradient?: string;
  order?: number;
};

export type HomepageCircuitSectionData = {
  eyebrow?: string;
  heading?: string;
  lead?: string;
  previewCount?: number;
  viewAllLabel?: string;
  viewAllHref?: string;
  featuredEvents?: CircuitEventData[];
};

export type TerritoryRegionData = {
  eyebrow?: string;
  name?: string;
  italic?: string;
  body?: string;
  bullets?: string[];
  shadow?: "pink" | "cyan" | "mustard";
  art?: "mountain" | "karoo" | "beyond";
};

export type TerritorySectionData = {
  eyebrow?: string;
  headingPre?: string;
  headingEm?: string;
  headingPost?: string;
  lead?: string;
  baseCampFigLabel?: string;
  baseCampEyebrow?: string;
  baseCampNamePre?: string;
  baseCampNameEm?: string;
  baseCampBody?: string;
  baseCampStats?: { value?: string; label?: string }[];
  baseCampAddressLabel?: string;
  baseCampAddress?: string;
  baseCampPrimaryLabel?: string;
  baseCampPrimaryHref?: string;
  baseCampSecondaryLabel?: string;
  baseCampSecondaryHref?: string;
  regions?: TerritoryRegionData[];
  footnote?: string;
};

export type ContactSectionData = {
  eyebrow?: string;
  headingPre?: string;
  headingEm?: string;
  headingPost?: string;
  lead?: string;
  lanyardName?: string;
  lanyardCamp?: string;
  lanyardId?: string;
  lanyardHint?: string;
  cardHeading?: string;
  cardCaption?: string;
  fieldNameLabel?: string;
  fieldNamePlaceholder?: string;
  fieldEmailLabel?: string;
  fieldEmailPlaceholder?: string;
  fieldGroupLabel?: string;
  fieldTrackLabel?: string;
  fieldMessageLabel?: string;
  fieldMessagePlaceholder?: string;
  primaryCtaLabel?: string;
  primaryCtaSubmittingLabel?: string;
  whatsappLabel?: string;
  whatsappHref?: string;
  successHeading?: string;
  successBody?: string;
  successResetLabel?: string;
  finePrint?: string;
};

export type CircuitEventData = {
  _id: string;
  name?: string;
  slug?: string;
  category?: string;
  dates?: string;
  location?: string;
  description?: string;
  gradient?: string;
};
