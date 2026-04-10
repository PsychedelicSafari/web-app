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

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="bg-gradient-to-b from-[var(--color-vacation-mint)] to-[var(--color-cream)] pb-0 pt-[6.5rem] text-[var(--color-ink)] md:pt-[8.75rem]">
        <Hero />
        <TourCards />
        <ExperiencePillars />
        <Territory />
        <TestimonialQuotes />
        <CorporateCta />
        <EventCards />
        <ContactCTA />
        <Footer />
      </main>
    </>
  );
}
