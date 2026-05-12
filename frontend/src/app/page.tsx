// Homepage — assembles all sections from the Claude Design bundle in the correct order.
// Nav → Hero → FeatureCards → EventAgenda → Territory → RegistrationCTA → Footer

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { FeatureCards } from "@/components/FeatureCards";
import { EventAgenda } from "@/components/EventAgenda";
import { Territory } from "@/components/Territory";
import { RegistrationCTA } from "@/components/RegistrationCTA";
import { TableMountain } from "@/components/TableMountain";
import { DitherField } from "@/components/DitherField";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero — matches Hero.jsx from the design bundle */}
        <section className="hero" id="top">
          <TableMountain />
          <DitherField enabled={true} />
          <div className="hero-mix" aria-hidden="true" />
          <div className="hero-scanlines" aria-hidden="true" />
          <div className="hero-grain" aria-hidden="true" />

          <div className="hero-inner">
            <div className="hero-stamp">
              <span className="glow-cyan">Cape Town</span>
              <span aria-hidden="true" style={{ opacity: 0.5 }}>
                ·
              </span>
              <span className="glow-pink">South Africa</span>
            </div>

            <h1 className="hero-headline">
              <span className="chrome">Psychedelic</span>
              <span className="chrome">Safari</span>
            </h1>

            <p className="hero-sub">
              A screened guide network for forest walks, sacred sites, and the conscious festival
              circuit. Five years on the ground, several egos gently resolved.
            </p>

            <div className="hero-ctas">
              <a className="btn btn-primary btn-lg" href="#register">
                Book a private tour
              </a>
              <a className="btn btn-ghost btn-lg" href="#circuit">
                See the circuit →
              </a>
            </div>

            <ul className="hero-chips" aria-label="Credentials">
              <li>Licensed guide</li>
              <li aria-hidden="true" className="sep">
                ◆
              </li>
              <li>Screening-first</li>
              <li aria-hidden="true" className="sep pink">
                ◆
              </li>
              <li>5+ years on the ground</li>
            </ul>
          </div>

          <div className="hero-rainbow-bottom" aria-hidden="true" />
        </section>

        <FeatureCards />
        <EventAgenda />
        <Territory />
        <RegistrationCTA />
      </main>
      <Footer />
    </>
  );
}
