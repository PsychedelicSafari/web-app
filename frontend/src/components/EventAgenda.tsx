// EventAgenda — homepage circuit preview section.
// Section copy comes from the homepageCircuitSection singleton.
// Event cards come from the circuitEvent docs (same source as /the-circuit).

import type { CircuitEventData, HomepageCircuitSectionData } from "@/lib/sanity/types/home";

const DEFAULTS = {
  eyebrow: "THE CIRCUIT",
  heading: "The conscious festival circuit.",
  lead: "Festivals, retreats, ceremonies, and sacred site walks across the Western Cape. We help you plan around what you already want to attend.",
  previewCount: 4,
  viewAllLabel: "View all events →",
  viewAllHref: "/the-circuit",
};

const EVENT_MARKS = ["hatch", "dots", "diamond-grid", "cross"] as const;
type Mark = (typeof EVENT_MARKS)[number];

function EventThumb({ index }: { index: number }) {
  const id = `ct-${index}`;
  const accents = ["#ff3e7f", "#24e6d0", "#f3d87c", "#a87dff"];
  const accent = accents[index % 4];
  const marks: Mark = EVENT_MARKS[index % 4];

  const patternEl =
    marks === "hatch" ? (
      <pattern id={id} x="0" y="0" width="9" height="9" patternUnits="userSpaceOnUse">
        <line x1="0" y1="9" x2="9" y2="0" stroke={accent} strokeWidth="1" opacity="0.55" />
      </pattern>
    ) : marks === "dots" ? (
      <pattern id={id} x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
        <circle cx="4" cy="4" r="0.9" fill={accent} opacity="0.55" />
      </pattern>
    ) : marks === "diamond-grid" ? (
      <pattern id={id} x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
        <path
          d="M6 0 L12 6 L6 12 L0 6 Z"
          stroke={accent}
          strokeWidth="0.8"
          fill="none"
          opacity="0.45"
        />
      </pattern>
    ) : (
      <pattern id={id} x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
        <line x1="5" y1="0" x2="5" y2="10" stroke={accent} strokeWidth="0.8" opacity="0.4" />
        <line x1="0" y1="5" x2="10" y2="5" stroke={accent} strokeWidth="0.8" opacity="0.4" />
      </pattern>
    );

  const motif =
    marks === "hatch" ? (
      <text
        x="40"
        y="43"
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily="serif"
        fontSize="24"
        fill={accent}
        opacity="0.82"
      >
        ◆
      </text>
    ) : marks === "dots" ? (
      <>
        <circle
          cx="40"
          cy="40"
          r="15"
          stroke={accent}
          strokeWidth="1.5"
          fill="none"
          opacity="0.65"
        />
        <circle cx="40" cy="40" r="6" fill={accent} opacity="0.45" />
      </>
    ) : marks === "diamond-grid" ? (
      <path
        d="M40 22 L45 33 L58 33 L48 41 L52 53 L40 45 L28 53 L32 41 L22 33 L35 33 Z"
        fill={accent}
        opacity="0.55"
      />
    ) : (
      <polygon
        points="40,18 44,36 62,36 48,46 53,62 40,52 27,62 32,46 18,36 36,36"
        fill="none"
        stroke={accent}
        strokeWidth="1.5"
        opacity="0.65"
      />
    );

  return (
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>{patternEl}</defs>
      <rect width="80" height="80" fill="#1a1917" />
      <rect width="80" height="80" fill={`url(#${id})`} />
      {motif}
    </svg>
  );
}

const CATEGORY_LABEL: Record<string, string> = {
  festivals: "FESTIVAL",
  retreats: "RETREAT",
  "local-rituals": "LOCAL RITUAL",
  "sacred-sites": "SACRED SITE",
};

const circuitCss = `
.circuit-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 48px;
}
.circuit-list li:nth-child(-n+2) .circuit-item {
  border-top: 0;
  border-bottom: 1px solid var(--line);
  padding-bottom: 28px;
}
.circuit-list li:nth-child(n+3) .circuit-item {
  border-top: 0;
  padding-top: 28px;
}
.circuit-item {
  display: grid;
  grid-template-columns: 18px 96px 1fr;
  column-gap: 18px;
  padding: 4px 0 4px;
  text-decoration: none;
  color: inherit;
  align-items: start;
}
.circuit-item:hover .circuit-name { color: var(--neon-pink); }
.circuit-item:hover .circuit-thumb-inner { box-shadow: 5px 5px 0 0 var(--neon-cyan); }
.circuit-rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  align-self: stretch;
  padding-top: 2px;
}
.circuit-diamond-bullet {
  font-size: 9px;
  line-height: 1;
  color: var(--neon-pink);
  flex-shrink: 0;
}
.circuit-rule-line {
  flex: 1;
  width: 1px;
  background: var(--line-ink);
  margin-top: 7px;
  opacity: 0.4;
}
.circuit-thumb-inner {
  width: 96px;
  height: 96px;
  border: 1px solid var(--line-ink);
  box-shadow: 4px 4px 0 0 var(--neon-pink);
  overflow: hidden;
  flex-shrink: 0;
  transition: box-shadow 0.18s ease;
}
.circuit-thumb-inner svg { display: block; width: 100%; height: 100%; }
.circuit-info { display: flex; flex-direction: column; gap: 3px; padding-bottom: 2px; }
.circuit-category {
  font-family: var(--font-ui);
  font-weight: 700;
  font-size: 10px;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--neon-pink);
}
.circuit-name {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 18px;
  line-height: 1.15;
  letter-spacing: -0.01em;
  color: var(--fg);
  margin: 1px 0 0;
  transition: color 0.18s ease;
}
.circuit-meta {
  font-family: var(--font-ui);
  font-size: 11px;
  letter-spacing: 0.04em;
  color: var(--fg-3);
  margin: 1px 0 0;
}
.circuit-teaser {
  font-family: var(--font-editorial);
  font-style: italic;
  font-size: 14px;
  line-height: 1.5;
  color: var(--fg-2);
  margin: 4px 0 0;
}
.circuit-foot {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--line-ink);
}
.circuit-btn-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--vac-mustard);
  color: var(--vac-ink);
  font-family: var(--font-ui);
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 0.03em;
  padding: 10px 22px;
  border-radius: var(--radius-pill, 999px);
  border: 1px solid var(--vac-ink);
  text-decoration: none;
}
.circuit-btn-pill:hover { box-shadow: 3px 3px 0 0 var(--vac-ink); }
@media (max-width: 760px) {
  .circuit-list { grid-template-columns: 1fr; }
  .circuit-list li .circuit-item { border-top: 1px solid var(--line); padding-top: 22px; border-bottom: 0; }
  .circuit-list li:first-child .circuit-item { border-top: 0; }
}
@media (max-width: 500px) {
  .circuit-item { grid-template-columns: 14px 72px 1fr; column-gap: 14px; }
  .circuit-thumb-inner { width: 72px; height: 72px; }
  .circuit-name { font-size: 16px; }
}
`;

export function EventAgenda({
  section,
  events,
}: {
  section: HomepageCircuitSectionData | null;
  events: CircuitEventData[];
}) {
  const eyebrow = section?.eyebrow?.trim() || DEFAULTS.eyebrow;
  const heading = section?.heading?.trim() || DEFAULTS.heading;
  const lead = section?.lead?.trim() || DEFAULTS.lead;
  const previewCount = section?.previewCount ?? DEFAULTS.previewCount;
  const viewAllLabel = section?.viewAllLabel?.trim() || DEFAULTS.viewAllLabel;
  const viewAllHref = section?.viewAllHref?.trim() || DEFAULTS.viewAllHref;

  const curated = (section?.featuredEvents ?? []).filter(
    (e): e is CircuitEventData => e !== null && e !== undefined,
  );
  const safeEvents = (events ?? []).filter(
    (e): e is CircuitEventData => e !== null && e !== undefined,
  );
  const source = curated.length > 0 ? curated : safeEvents;
  const previewEvents = source.slice(0, previewCount);

  return (
    <>
      <style>{circuitCss}</style>
      <section className="agenda" id="circuit" aria-labelledby="circuit-heading">
        <div className="agenda-inner">
          <header className="agenda-head">
            <p className="eyebrow">
              <span className="diamond">◆</span> {eyebrow.toUpperCase()}{" "}
              <span className="diamond">◆</span>
            </p>
            <h2 id="circuit-heading" className="h2">
              {heading}
            </h2>
            <p className="lead" style={{ fontStyle: "italic", maxWidth: "52ch" }}>
              {lead}
            </p>
          </header>

          <ul className="circuit-list" role="list" aria-label="Upcoming events">
            {previewEvents.map((event, i) => {
              const slug = event.slug ?? "";
              const category = event.category ?? "";
              return (
                <li key={event._id}>
                  <a href={`/the-circuit/${slug}`} className="circuit-item">
                    <div className="circuit-rail" aria-hidden="true">
                      <span className="circuit-diamond-bullet">◆</span>
                      {i < 2 && <span className="circuit-rule-line" />}
                    </div>
                    <div className="circuit-thumb-inner">
                      <EventThumb index={i} />
                    </div>
                    <div className="circuit-info">
                      <span className="circuit-category">
                        {CATEGORY_LABEL[category] ?? category.toUpperCase()}
                      </span>
                      <h3 className="circuit-name">{event.name}</h3>
                      <p className="circuit-meta">
                        {event.dates} · {event.location}
                      </p>
                      <p className="circuit-teaser">{event.description}</p>
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="circuit-foot">
            <a href={viewAllHref} className="circuit-btn-pill">
              {viewAllLabel}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
