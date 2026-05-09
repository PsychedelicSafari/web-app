import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { ExperiencePillars } from "@/components/ExperiencePillars";
import { TourCards } from "@/components/TourCards";
import { Territory } from "@/components/Territory";
import { TestimonialQuotes } from "@/components/TestimonialQuotes";
import { CorporateCta } from "@/components/CorporateCta";
import { EventCards } from "@/components/EventCards";
import { ContactCTA } from "@/components/ContactCTA";
import { Footer } from "@/components/Footer";
import { client } from "@/lib/sanity/client";
import {
  announcementTickerQuery,
  heroSectionQuery,
  tourIndexQuery,
  tourCardsQuery,
  experiencePillarsSectionQuery,
  territorySectionQuery,
  testimonialSectionQuery,
  testimonialsQuery,
  corporateCtaSectionQuery,
  contactSectionQuery,
} from "@/lib/sanity/queries";

export default async function Home() {
  const [
    tickerData,
    heroData,
    tourIndexData,
    tourCards,
    pillarsData,
    territoryData,
    testimonialSectionData,
    testimonials,
    corporateCtaData,
    contactData,
  ] = await Promise.all([
    client.fetch(announcementTickerQuery).catch(() => null),
    client.fetch(heroSectionQuery).catch(() => null),
    client.fetch(tourIndexQuery).catch(() => null),
    client.fetch(tourCardsQuery).catch(() => null),
    client.fetch(experiencePillarsSectionQuery).catch(() => null),
    client.fetch(territorySectionQuery).catch(() => null),
    client.fetch(testimonialSectionQuery).catch(() => null),
    client.fetch(testimonialsQuery).catch(() => null),
    client.fetch(corporateCtaSectionQuery).catch(() => null),
    client.fetch(contactSectionQuery).catch(() => null),
  ]);

  return (
    <>
      <SiteHeader tickerText={tickerData?.text} />
      <main className="bg-gradient-to-b from-[var(--color-vacation-mint)] to-[var(--color-cream)] pb-0 pt-[6.5rem] text-[var(--color-ink)] md:pt-[8.75rem]">
        <Hero data={heroData} />
        <TourCards indexData={tourIndexData} cards={tourCards} />
        <ExperiencePillars data={pillarsData} />
        <Territory data={territoryData} />
        <TestimonialQuotes sectionData={testimonialSectionData} quotes={testimonials} />
        <CorporateCta data={corporateCtaData} />
        <EventCards />
        <ContactCTA data={contactData} />
        <Footer />
      </main>
    </>
  );
}
