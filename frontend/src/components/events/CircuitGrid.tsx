"use client";

// CircuitGrid — ported from pages/the-circuit/index.html in the Claude Design bundle.
// EventImagePlate: 6 illustrated SVG variants (desert, forest, night, peninsula, fullday, dawn).
// Client component for filter chips + search.

import { useState, useEffect, useRef } from "react";
import type { SiteEvent } from "@/lib/events";

const IMAGE_TYPES = ["desert", "forest", "night", "peninsula", "fullday", "dawn"] as const;
type ImageType = (typeof IMAGE_TYPES)[number];

const SHADOWS = ["ec-shadow-pink", "ec-shadow-cyan", "ec-shadow-orange"] as const;

const FILTERS = [
  { id: "all", label: "All" },
  { id: "festivals", label: "Festivals" },
  { id: "retreats", label: "Retreats" },
  { id: "local-rituals", label: "Local Rituals" },
  { id: "sacred-sites", label: "Sacred Sites" },
];

const circuitCss = `
.cpage-head {
  background: var(--bg);
  border-bottom: 1px solid var(--line-ink);
  padding: 5rem 1.25rem 4rem;
}
.cpage-head-inner {
  max-width: 880px;
  margin: 0 auto;
  text-align: center;
}
.cpage-headline {
  margin: 14px 0 0;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(2.6rem, 6.5vw, 4rem);
  line-height: 0.95;
  letter-spacing: -0.025em;
  color: var(--fg);
  text-wrap: balance;
}
.cpage-lead {
  margin: 22px auto 0;
  max-width: 52ch;
  font-family: var(--font-editorial);
  font-style: italic;
  font-size: 19px;
  line-height: 1.55;
  color: var(--fg-2);
}
.filter-bar {
  background: var(--bg);
  border-bottom: 1px solid var(--line-ink);
  padding: 14px 1.25rem;
  position: sticky;
  z-index: 40;
  top: var(--nav-h, 86px);
}
.filter-bar-inner {
  max-width: 1184px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}
.filter-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  flex: 1;
  min-width: 0;
}
.filter-chip {
  font-family: var(--font-ui);
  font-weight: 700;
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  padding: 7px 16px;
  border: 1px solid var(--line-ink);
  border-radius: var(--radius-pill, 999px);
  background: var(--bg);
  color: var(--fg);
  cursor: pointer;
  transition: background 0.12s, box-shadow 0.12s;
  white-space: nowrap;
}
.filter-chip:hover { background: var(--bg-sunk); }
.filter-chip.active {
  background: var(--vac-mustard);
  color: var(--vac-ink);
  box-shadow: 3px 3px 0 0 var(--vac-ink);
}
.filter-search {
  font-family: var(--font-editorial);
  font-style: italic;
  font-size: 15px;
  padding: 7px 14px;
  border: 1px solid var(--line-ink);
  border-radius: 0;
  background: var(--bg);
  color: var(--fg);
  width: 210px;
  outline: none;
  transition: box-shadow 0.12s;
}
.filter-search::placeholder { color: var(--fg-3); }
.filter-search:focus { box-shadow: 3px 3px 0 0 var(--neon-pink); }
.ec-section {
  background: var(--bg);
  padding: 3rem 1.25rem 5rem;
}
.ec-section-inner {
  max-width: 1184px;
  margin: 0 auto;
}
.ec-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
}
@media (max-width: 820px) { .ec-grid { grid-template-columns: 1fr; } }
.ec-empty {
  grid-column: 1 / -1;
  padding: 64px 0;
  text-align: center;
  font-family: var(--font-editorial);
  font-style: italic;
  font-size: 18px;
  color: var(--fg-3);
}
.ec-card {
  display: flex;
  flex-direction: column;
  background: var(--bg-card);
  border: 1px solid var(--line-ink);
  text-decoration: none;
  color: inherit;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}
.ec-card:hover { transform: translate(-2px, -2px); }
.ec-shadow-pink   { box-shadow: 6px 6px 0 0 var(--neon-pink); }
.ec-shadow-cyan   { box-shadow: 6px 6px 0 0 var(--neon-cyan); }
.ec-shadow-orange { box-shadow: 6px 6px 0 0 var(--sunset-orange, #ff7a2a); }
.ec-card.ec-shadow-pink:hover   { box-shadow: 9px 9px 0 0 var(--neon-pink); }
.ec-card.ec-shadow-cyan:hover   { box-shadow: 9px 9px 0 0 var(--neon-cyan); }
.ec-card.ec-shadow-orange:hover { box-shadow: 9px 9px 0 0 var(--sunset-orange, #ff7a2a); }
.ec-image {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-bottom: 1px solid var(--line-ink);
  overflow: hidden;
}
.ec-image svg { display: block; width: 100%; height: 100%; }
.ec-cat-pill {
  position: absolute;
  bottom: 12px;
  left: 14px;
  font-family: var(--font-ui);
  font-weight: 700;
  font-size: 10px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: #fff;
  background: var(--neon-pink);
  border: 1px solid var(--vac-ink);
  padding: 4px 10px;
}
.ec-body {
  padding: 22px 22px 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.ec-name {
  margin: 0 0 6px;
  font-family: var(--font-editorial);
  font-weight: 500;
  font-size: 22px;
  line-height: 1.15;
  letter-spacing: -0.005em;
  color: var(--fg);
  transition: color 0.15s;
}
.ec-card:hover .ec-name { color: var(--neon-pink); }
.ec-meta {
  font-family: var(--font-ui);
  font-size: 11px;
  letter-spacing: 0.04em;
  color: var(--fg-3);
  margin: 0 0 14px;
}
.ec-description {
  font-family: var(--font-editorial);
  font-size: 15px;
  line-height: 1.62;
  color: var(--fg-2);
  margin: 0;
  flex: 1;
}
.ec-rule {
  border: 0;
  border-top: 1px solid var(--line);
  margin: 16px 0 14px;
}
.ec-footer-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.ec-tag {
  font-family: var(--font-ui);
  font-weight: 700;
  font-size: 10px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--fg-3);
}
.ec-view {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 12px;
  letter-spacing: 0.03em;
  color: var(--fg);
  text-decoration: underline;
  text-decoration-color: var(--neon-cyan);
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
  white-space: nowrap;
  transition: color 0.15s;
}
.ec-card:hover .ec-view { color: var(--neon-pink); text-decoration-color: var(--neon-pink); }
.ec-wa-band {
  background: var(--vac-mint-soft, #d0ede8);
  border: 1px solid var(--line-ink);
  box-shadow: 6px 6px 0 0 var(--neon-cyan);
  padding: 2.5rem;
  text-align: center;
  margin-top: 3rem;
}
.ec-wa-band p { font-family: var(--font-display); font-size: 1.375rem; font-weight: 700; margin: 0 0 0.75rem; }
.ec-wa-band .sub { font-family: var(--font-editorial); font-style: italic; font-size: 0.9375rem; color: var(--fg-2); margin: 0 0 1.75rem; }
@media (max-width: 600px) {
  .filter-search { width: 100%; }
  .ec-body { padding: 16px 16px 14px; }
  .ec-name { font-size: 19px; }
}
`;

function EventImagePlate({ image, idx }: { image: ImageType; idx: number }) {
  const g = `eig${idx}`;
  const p = `eip${idx}`;

  if (image === "desert")
    return (
      <svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#120805" />
            <stop offset="55%" stopColor="#6b2e0d" />
            <stop offset="100%" stopColor="#b85e28" />
          </linearGradient>
          <pattern id={p} width="11" height="11" patternUnits="userSpaceOnUse">
            <line x1="0" y1="11" x2="11" y2="0" stroke="#ff7a2a" strokeWidth="0.6" opacity="0.38" />
          </pattern>
        </defs>
        <rect width="160" height="90" fill={`url(#${g})`} />
        <rect width="160" height="90" fill={`url(#${p})`} />
        <rect x="0" y="58" width="160" height="1.5" fill="#ff7a2a" opacity="0.4" />
        <rect x="0" y="61" width="160" height="0.8" fill="#ffc94a" opacity="0.25" />
        <text
          x="80"
          y="47"
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily="Georgia,serif"
          fontSize="20"
          fill="#ff7a2a"
          opacity="0.65"
        >
          ◆
        </text>
      </svg>
    );

  if (image === "forest")
    return (
      <svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#030e08" />
            <stop offset="100%" stopColor="#0f2e1c" />
          </linearGradient>
          <pattern id={p} width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="4.5" cy="4.5" r="0.75" fill="#24e6d0" opacity="0.42" />
          </pattern>
        </defs>
        <rect width="160" height="90" fill={`url(#${g})`} />
        <rect width="160" height="90" fill={`url(#${p})`} />
        <circle
          cx="80"
          cy="45"
          r="22"
          stroke="#24e6d0"
          strokeWidth="1.2"
          fill="none"
          opacity="0.45"
        />
        <circle cx="80" cy="45" r="8" fill="#24e6d0" opacity="0.22" />
        <circle cx="80" cy="45" r="2" fill="#24e6d0" opacity="0.55" />
      </svg>
    );

  if (image === "night")
    return (
      <svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#02010e" />
            <stop offset="100%" stopColor="#0d0824" />
          </linearGradient>
          <pattern id={p} width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="11" cy="11" r="0.7" fill="#f3d87c" opacity="0.6" />
            <circle cx="0" cy="0" r="0.4" fill="#f3d87c" opacity="0.3" />
            <circle cx="22" cy="0" r="0.4" fill="#f3d87c" opacity="0.3" />
            <circle cx="0" cy="22" r="0.4" fill="#f3d87c" opacity="0.3" />
          </pattern>
        </defs>
        <rect width="160" height="90" fill={`url(#${g})`} />
        <rect width="160" height="90" fill={`url(#${p})`} />
        <circle
          cx="80"
          cy="42"
          r="18"
          stroke="#f3d87c"
          strokeWidth="1.2"
          fill="none"
          opacity="0.55"
        />
        <circle cx="80" cy="42" r="6" fill="#f3d87c" opacity="0.3" />
      </svg>
    );

  if (image === "peninsula")
    return (
      <svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#020d18" />
            <stop offset="60%" stopColor="#083252" />
            <stop offset="100%" stopColor="#0e4a6a" />
          </linearGradient>
        </defs>
        <rect width="160" height="90" fill={`url(#${g})`} />
        <path d="M30 55 L46 34 L64 30 L96 30 L114 34 L130 55 Z" fill="#020d18" opacity="0.7" />
        <line x1="64" y1="30" x2="96" y2="30" stroke="#7eb8d6" strokeWidth="1.2" opacity="0.5" />
        <path
          d="M0 65 Q20 61 40 65 Q60 69 80 65 Q100 61 120 65 Q140 69 160 65"
          stroke="#24e6d0"
          strokeWidth="1"
          fill="none"
          opacity="0.4"
        />
        <path
          d="M0 72 Q20 68 40 72 Q60 76 80 72 Q100 68 120 72 Q140 76 160 72"
          stroke="#24e6d0"
          strokeWidth="0.65"
          fill="none"
          opacity="0.25"
        />
      </svg>
    );

  if (image === "fullday")
    return (
      <svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#081206" />
            <stop offset="100%" stopColor="#142810" />
          </linearGradient>
          <pattern id={p} width="14" height="14" patternUnits="userSpaceOnUse">
            <path
              d="M7 0 L14 7 L7 14 L0 7 Z"
              stroke="#8fb8aa"
              strokeWidth="0.7"
              fill="none"
              opacity="0.38"
            />
          </pattern>
        </defs>
        <rect width="160" height="90" fill={`url(#${g})`} />
        <rect width="160" height="90" fill={`url(#${p})`} />
        <path d="M55 75 Q70 28 80 22 Q90 28 105 75 Z" fill="#8fb8aa" opacity="0.14" />
        <path d="M68 75 Q76 40 80 34 Q84 40 92 75 Z" fill="#8fb8aa" opacity="0.18" />
      </svg>
    );

  /* dawn */
  const rays = [-44, -33, -22, -11, 0, 11, 22, 33, 44];
  return (
    <svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#08040f" />
          <stop offset="50%" stopColor="#301020" />
          <stop offset="100%" stopColor="#7a2535" />
        </linearGradient>
      </defs>
      <rect width="160" height="90" fill={`url(#${g})`} />
      {rays.map((deg, i) => {
        const r = (deg * Math.PI) / 180;
        const x2 = 80 + Math.sin(r) * 90;
        const y2 = 76 - Math.cos(r) * 90;
        return (
          <line
            key={i}
            x1="80"
            y1="76"
            x2={x2}
            y2={y2}
            stroke="#ff7a2a"
            strokeWidth="0.6"
            opacity={0.08 + (4 - Math.abs(i - 4)) * 0.04}
          />
        );
      })}
      <circle cx="80" cy="76" r="9" fill="#ff7a2a" opacity="0.28" />
      <circle cx="80" cy="76" r="3" fill="#ffc94a" opacity="0.55" />
      <rect x="0" y="75" width="160" height="1" fill="#ff7a2a" opacity="0.45" />
      <path
        d="M0 90 L0 68 L28 52 L55 74 L80 56 L105 74 L132 50 L160 68 L160 90 Z"
        fill="#04020a"
        opacity="0.9"
      />
    </svg>
  );
}

function EventCard({ event, index }: { event: SiteEvent; index: number }) {
  const shadow = SHADOWS[index % 3];
  const image = IMAGE_TYPES[index % 6];
  const catLabel = event.category.replace("-", " ").toUpperCase();
  const typeTag = `${catLabel} · ${event.type?.toUpperCase() ?? "EVENT"}`;

  return (
    <a href={`/the-circuit/${event.slug}`} className={`ec-card ${shadow}`}>
      <div className="ec-image">
        <EventImagePlate image={image} idx={index} />
        <span className="ec-cat-pill">{catLabel}</span>
      </div>
      <div className="ec-body">
        <h2 className="ec-name">{event.name}</h2>
        <p className="ec-meta">
          {event.dates} · {event.location}
        </p>
        <p className="ec-description">{event.description}</p>
        <hr className="ec-rule" />
        <div className="ec-footer-row">
          <span className="ec-tag">{typeTag}</span>
          <span className="ec-view">View event →</span>
        </div>
      </div>
    </a>
  );
}

export function CircuitGrid({ events }: { events: SiteEvent[] }) {
  const [active, setActive] = useState("all");
  const [search, setSearch] = useState("");
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function pin() {
      const nav = document.querySelector(".site-head") as HTMLElement | null;
      if (nav && barRef.current) {
        barRef.current.style.top = nav.offsetHeight + "px";
      }
    }
    pin();
    window.addEventListener("resize", pin);
    return () => window.removeEventListener("resize", pin);
  }, []);

  const q = search.trim().toLowerCase();
  const filtered = events.filter((e) => {
    const matchCat = active === "all" || e.category === active;
    const matchQ =
      !q ||
      e.name.toLowerCase().includes(q) ||
      e.description.toLowerCase().includes(q) ||
      e.location.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return (
    <>
      <style>{circuitCss}</style>
      <div className="filter-bar" ref={barRef}>
        <div className="filter-bar-inner">
          <div className="filter-chips" role="group" aria-label="Filter by category">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                className={`filter-chip${active === f.id ? " active" : ""}`}
                onClick={() => setActive(f.id)}
                aria-pressed={active === f.id}
              >
                {f.label}
              </button>
            ))}
          </div>
          <input
            className="filter-search"
            type="search"
            placeholder="Search events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search events"
          />
        </div>
      </div>

      <section className="ec-section" aria-label="Events grid">
        <div className="ec-section-inner">
          <div className="ec-grid">
            {filtered.length === 0 ? (
              <p className="ec-empty">No events match that filter.</p>
            ) : (
              filtered.map((event, i) => <EventCard key={event.id} event={event} index={i} />)
            )}
          </div>

          <div className="ec-wa-band">
            <p>Building a trip around an event?</p>
            <p className="sub">
              Travel, Panorama Guest House stays, forest time, and ceremony by arrangement.
            </p>
            <a
              href="https://wa.me/27795236855?text=Hi%2C+I%27m+planning+a+trip+around+an+event"
              className="btn btn-primary"
            >
              Plan on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
