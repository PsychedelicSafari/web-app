// Homepage — all section copy comes from Sanity singletons.
// Tour cards come from tourCard documents; circuit preview events from circuitEvent documents.

import { EventAgenda } from "@/components/EventAgenda";
import { FeatureCards } from "@/components/FeatureCards";
import {
  FieldNotesAgenda,
  type NotePreview as FieldNotePreview,
} from "@/components/FieldNotesAgenda";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { RegistrationCTA } from "@/components/RegistrationCTA";
import { Territory } from "@/components/Territory";
import { client } from "@/lib/sanity/client";
import {
  circuitEventsQuery,
  contactSectionQuery,
  fieldNotesQuery,
  heroSectionQuery,
  homepageCircuitSectionQuery,
  territorySectionQuery,
  tourCardsQuery,
  tourIndexQuery,
} from "@/lib/sanity/queries";
import type {
  CircuitEventData,
  ContactSectionData,
  HeroSectionData,
  HomepageCircuitSectionData,
  TerritorySectionData,
  TourCardData,
  TourIndexData,
} from "@/lib/sanity/types/home";

export default async function Home() {
  const [
    hero,
    tourIndex,
    tourCards,
    circuitSection,
    circuitEvents,
    fieldNotes,
    territory,
    contact,
  ] = await Promise.all([
    client.fetch<HeroSectionData | null>(heroSectionQuery).catch(() => null),
    client.fetch<TourIndexData | null>(tourIndexQuery).catch(() => null),
    client.fetch<TourCardData[]>(tourCardsQuery).catch(() => []),
    client.fetch<HomepageCircuitSectionData | null>(homepageCircuitSectionQuery).catch(() => null),
    client.fetch<CircuitEventData[]>(circuitEventsQuery).catch(() => []),
    client.fetch<FieldNotePreview[]>(fieldNotesQuery).catch(() => []),
    client.fetch<TerritorySectionData | null>(territorySectionQuery).catch(() => null),
    client.fetch<ContactSectionData | null>(contactSectionQuery).catch(() => null),
  ]);

  return (
    <>
      <Nav />
      <main>
        <Hero data={hero} />
        <FeatureCards index={tourIndex} cards={tourCards ?? []} />
        <EventAgenda section={circuitSection} events={circuitEvents ?? []} />
        <FieldNotesAgenda notes={fieldNotes ?? []} />
        <Territory data={territory} />
        <RegistrationCTA data={contact} />
      </main>
      <Footer />
    </>
  );
}
