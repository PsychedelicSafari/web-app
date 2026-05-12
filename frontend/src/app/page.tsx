import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ContactCTA } from "@/components/ContactCTA";
import { TableMountain } from "@/components/TableMountain";
import { DitherField } from "@/components/DitherField";
import { ArtPlate } from "@/components/ArtPlate";
import { getAllEvents } from "@/lib/events";
import { getAllFieldNotes } from "@/lib/field-notes";

function slugSeed(s: string): number {
  return s.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
}

export default function Home() {
  const events = getAllEvents()
    .sort((a, b) => b.relevance - a.relevance)
    .slice(0, 4);
  const fieldNotes = getAllFieldNotes().slice(0, 3);

  return (
    <>
      <Nav />
      <main>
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
              <a className="btn btn-primary btn-lg" href="/#register">
                Book a private tour
              </a>
              <a className="btn btn-ghost btn-lg" href="/the-circuit">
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

        <section className="exclusives sec-mint" aria-label="Tours">
          <div className="exclusives-inner">
            <div className="exclusives-grid">
              <div className="index-card">
                <p className="index-card-eyebrow">◆ Experiences</p>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "1rem 0 0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.75rem",
                  }}
                >
                  {[
                    "Half-Day Safari",
                    "Full-Day Safari",
                    "Integration Support",
                    "Sacred Sites Walk",
                  ].map((t, i) => (
                    <li
                      key={t}
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        gap: "0.75rem",
                        fontFamily: "var(--font-editorial)",
                        fontSize: "1rem",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-display)",
                          fontWeight: 700,
                          fontSize: "1.125rem",
                          color: "var(--accent-pink)",
                        }}
                      >
                        {String.fromCharCode(65 + i)}.
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="tour-stack">
                <article className="tour-card">
                  <div className="tour-photo">
                    <ArtPlate seed={1} className="tour-art" />
                  </div>
                  <div className="tour-body">
                    <p className="tour-label">FULL-DAY SAFARI</p>
                    <h2 className="tour-name">Forest, Ceremony, Integration</h2>
                    <p className="tour-tag">
                      Forest walk, integration sit, botanical context. Screening-first, 1-6
                      participants, full medical history review.
                    </p>
                    <div className="tour-foot">
                      <div>
                        <p className="tour-price">
                          ZAR 2,800<span className="tour-price-unit">/pp</span>
                        </p>
                      </div>
                      <a href="/#register" className="btn btn-primary btn-sm">
                        Book
                      </a>
                    </div>
                  </div>
                </article>
                <article className="tour-card">
                  <div className="tour-photo">
                    <ArtPlate seed={2} className="tour-art" />
                  </div>
                  <div className="tour-body">
                    <p className="tour-label">HALF-DAY SAFARI</p>
                    <h2 className="tour-name">Sacred Sites Walk</h2>
                    <p className="tour-tag">
                      Dean Liprini's catalogued sites on Table Mountain. 100+ archaeoastronomy
                      markers most hikers miss.
                    </p>
                    <div className="tour-foot">
                      <div>
                        <p className="tour-price">
                          ZAR 1,500<span className="tour-price-unit">/pp</span>
                        </p>
                      </div>
                      <a href="/#register" className="btn btn-primary btn-sm">
                        Book
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section
          style={{
            background: "var(--bg)",
            padding: "5rem 1.25rem",
            borderBottom: "1px solid var(--line-ink)",
          }}
        >
          <div
            style={{
              maxWidth: "72rem",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "3rem",
              alignItems: "center",
            }}
          >
            <div
              className="frame-ink shadow-hard-cyan"
              style={{ aspectRatio: "4/3", overflow: "hidden" }}
            >
              <ArtPlate seed={7} className="w-full h-full" />
            </div>
            <div>
              <p
                style={{
                  fontFamily: "var(--font-ui)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "var(--neon-pink)",
                  marginBottom: "1rem",
                }}
              >
                ◆ Base Camp ◆
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: "clamp(1.75rem,4vw,2.5rem)",
                  lineHeight: 1.1,
                  marginBottom: "1.5rem",
                }}
              >
                Panorama Guest House, Newlands
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-editorial)",
                  fontSize: "1.125rem",
                  lineHeight: 1.75,
                  color: "var(--fg-2)",
                  marginBottom: "2rem",
                }}
              >
                On the Newlands Forest edge. Walking distance to trailheads, 15 min to Cape Town
                CBD. Guest house stays by arrangement.
              </p>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.75rem",
                  fontFamily: "var(--font-ui)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {["5+ years", "6 max", "Cape Town", "Screening-first"].map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          style={{
            background: "var(--vac-cream-warm)",
            padding: "5rem 1.25rem",
            borderBottom: "1px solid var(--line-ink)",
          }}
        >
          <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
            <p
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: "0.65rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--neon-pink)",
                textAlign: "center",
                marginBottom: "3rem",
              }}
            >
              ◆ Field Notes ◆
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2rem" }}>
              {fieldNotes[0] && (
                <article
                  className="frame-ink shadow-hard-pink"
                  style={{ display: "grid", gridTemplateColumns: "1fr 1fr", overflow: "hidden" }}
                >
                  <div style={{ aspectRatio: "1", position: "relative" }}>
                    <ArtPlate
                      seed={slugSeed(fieldNotes[0].slug)}
                      className="w-full h-full"
                      style={{ position: "absolute", inset: 0 }}
                    />
                  </div>
                  <div style={{ padding: "2.5rem" }}>
                    <p
                      style={{
                        fontFamily: "var(--font-ui)",
                        fontSize: "0.65rem",
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        color: "var(--neon-pink)",
                        marginBottom: "1rem",
                      }}
                    >
                      {fieldNotes[0].category}
                    </p>
                    <h2
                      style={{
                        fontFamily: "var(--font-editorial)",
                        fontWeight: 500,
                        fontSize: "1.75rem",
                        lineHeight: 1.3,
                        marginBottom: "1rem",
                      }}
                    >
                      {fieldNotes[0].title}
                    </h2>
                    {fieldNotes[0].subtitle && (
                      <p
                        style={{
                          fontFamily: "var(--font-editorial)",
                          fontStyle: "italic",
                          fontSize: "1rem",
                          lineHeight: 1.6,
                          color: "var(--fg-2)",
                          marginBottom: "1.5rem",
                        }}
                      >
                        {fieldNotes[0].subtitle}
                      </p>
                    )}
                    <p
                      style={{
                        fontFamily: "var(--font-ui)",
                        fontSize: "0.75rem",
                        color: "var(--fg-2)",
                        marginBottom: "2rem",
                      }}
                    >
                      {fieldNotes[0].readingTime} min read · {fieldNotes[0].author.name}
                    </p>
                    <a href={`/field-notes/${fieldNotes[0].slug}`} className="btn btn-primary">
                      Read →
                    </a>
                  </div>
                </article>
              )}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
                {fieldNotes.slice(1).map((note, i) => {
                  const shadows = ["shadow-hard-cyan", "shadow-hard-mustard"];
                  return (
                    <article
                      key={note.id}
                      className={`frame-ink ${shadows[i % 2]}`}
                      style={{ overflow: "hidden" }}
                    >
                      <div style={{ aspectRatio: "16/9", position: "relative" }}>
                        <ArtPlate
                          seed={slugSeed(note.slug)}
                          className="w-full h-full"
                          style={{ position: "absolute", inset: 0 }}
                        />
                      </div>
                      <div style={{ padding: "1.5rem" }}>
                        <p
                          style={{
                            fontFamily: "var(--font-ui)",
                            fontSize: "0.65rem",
                            letterSpacing: "0.2em",
                            textTransform: "uppercase",
                            color: "var(--neon-pink)",
                            marginBottom: "0.5rem",
                          }}
                        >
                          {note.category}
                        </p>
                        <h2
                          style={{
                            fontFamily: "var(--font-editorial)",
                            fontSize: "1.25rem",
                            fontWeight: 500,
                            marginBottom: "0.5rem",
                          }}
                        >
                          {note.title}
                        </h2>
                        {note.subtitle && (
                          <p
                            style={{
                              fontSize: "0.875rem",
                              color: "var(--fg-2)",
                              marginBottom: "1rem",
                              lineHeight: 1.5,
                            }}
                          >
                            {note.subtitle}
                          </p>
                        )}
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: "var(--font-ui)",
                              fontSize: "0.75rem",
                              color: "var(--fg-2)",
                            }}
                          >
                            {note.readingTime} min read
                          </span>
                          <a
                            href={`/field-notes/${note.slug}`}
                            style={{
                              fontFamily: "var(--font-ui)",
                              fontSize: "0.8rem",
                              fontWeight: 600,
                              color: "var(--neon-pink)",
                              textDecoration: "none",
                            }}
                          >
                            Read →
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section
          style={{
            background: "var(--bg)",
            padding: "5rem 1.25rem",
            borderBottom: "1px solid var(--line-ink)",
          }}
        >
          <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
            <p
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: "0.65rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--neon-pink)",
                textAlign: "center",
                marginBottom: "3rem",
              }}
            >
              ◆ The Circuit ◆
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%,20rem),1fr))",
                gap: "2rem",
              }}
            >
              {events.map((event, i) => {
                const shadows = ["shadow-hard-pink", "shadow-hard-cyan", "shadow-hard-mustard"];
                return (
                  <article
                    key={event.id}
                    className={`frame-ink ${shadows[i % 3]}`}
                    style={{ overflow: "hidden" }}
                  >
                    <div style={{ aspectRatio: "16/9", position: "relative" }}>
                      <ArtPlate
                        seed={slugSeed(event.slug)}
                        className="w-full h-full"
                        style={{ position: "absolute", inset: 0 }}
                      />
                    </div>
                    <div style={{ padding: "1.5rem" }}>
                      <p
                        style={{
                          fontFamily: "var(--font-ui)",
                          fontSize: "0.65rem",
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                          color: "var(--neon-pink)",
                          marginBottom: "0.5rem",
                        }}
                      >
                        {event.category.replace("-", " ")}
                      </p>
                      <h2
                        style={{
                          fontFamily: "var(--font-editorial)",
                          fontSize: "1.375rem",
                          fontWeight: 500,
                          lineHeight: 1.3,
                          marginBottom: "0.5rem",
                        }}
                      >
                        {event.name}
                      </h2>
                      <p
                        style={{
                          fontFamily: "var(--font-ui)",
                          fontSize: "0.8rem",
                          color: "var(--fg-2)",
                          marginBottom: "0.75rem",
                        }}
                      >
                        {event.dates} · {event.location}
                      </p>
                      <p
                        style={{
                          fontSize: "0.875rem",
                          lineHeight: 1.6,
                          marginBottom: "1rem",
                          color: "var(--fg-2)",
                        }}
                      >
                        {event.description}
                      </p>
                      <a
                        href={`/the-circuit/${event.slug}`}
                        style={{
                          fontFamily: "var(--font-ui)",
                          fontSize: "0.8rem",
                          fontWeight: 600,
                          color: "var(--neon-pink)",
                          textDecoration: "none",
                        }}
                      >
                        View event →
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
            <div style={{ textAlign: "center", marginTop: "3rem" }}>
              <a href="/the-circuit" className="btn btn-primary btn-lg">
                See all events →
              </a>
            </div>
          </div>
        </section>

        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
