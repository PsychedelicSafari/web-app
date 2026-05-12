// The Circuit listing page — ported from pages/the-circuit/index.html in the Claude Design bundle.
// Page head is server-rendered; filter + grid is client-side via CircuitGrid.

import type { Metadata } from "next";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { CircuitGrid } from "@/components/events/CircuitGrid";
import { getAllEvents } from "@/lib/events";

export const metadata: Metadata = {
  title: "The Circuit | Psychedelic Safari",
  description:
    "Festivals, retreats, ceremonies, and sacred site walks across the Western Cape. We help you plan around what you already want to attend.",
  keywords: [
    "Cape Town festivals",
    "South Africa wellness events",
    "psychedelic festivals South Africa",
    "sacred sites Cape Town",
    "yoga retreats Western Cape",
    "conscious festivals 2026",
  ],
  openGraph: {
    title: "The Circuit | Psychedelic Safari",
    description: "Festivals, retreats, ceremonies, and sacred site walks across the Western Cape.",
    url: "/the-circuit",
    type: "website",
  },
  alternates: { canonical: "/the-circuit" },
};

export default function TheCircuitPage() {
  const events = getAllEvents().sort((a, b) =>
    (a.dateStart ?? "").localeCompare(b.dateStart ?? ""),
  );

  return (
    <>
      <Nav />
      <main>
        {/* Page head — matches cpage-head from the design */}
        <section className="cpage-head" id="top" aria-labelledby="cpage-title">
          <div className="cpage-head-inner">
            <p className="eyebrow">
              <span className="diamond">◆</span> THE CIRCUIT <span className="diamond">◆</span>
            </p>
            <h1 id="cpage-title" className="cpage-headline">
              The conscious festival circuit.
            </h1>
            <p className="cpage-lead">
              Festivals, retreats, ceremonies, and sacred site walks across the Western Cape. We
              help you plan around what you already want to attend.
            </p>
          </div>
        </section>

        {/* Client: filter bar + event grid */}
        <CircuitGrid events={events} />
      </main>
      <Footer />
    </>
  );
}
