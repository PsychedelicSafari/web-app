// Territory — pink funk section with BaseCampCard + 3 region cards.
// All copy comes from the territorySection singleton.

import type { TerritorySectionData } from "@/lib/sanity/types/home";

const DEFAULTS = {
  eyebrow: "Territory",
  headingPre: "The land we",
  headingEm: "work in",
  headingPost: ".",
  lead: "Five years on the ground, with a real address. Cape Town is the anchor, forests, sacred sites, and the conscious festival circuit fan out from there.",
  baseCampFigLabel: "Fig. 4 · Newlands, Cape Town",
  baseCampEyebrow: "Base camp",
  baseCampNamePre: "Panorama",
  baseCampNameEm: "Guest House",
  baseCampBody:
    "Highest point in Newlands, at the foothills of Table Mountain. Direct forest access into Table Mountain National Park and the Contour Path network.",
  baseCampAddressLabel: "Address",
  baseCampAddress: "10 Orchard Heights, Newlands, Cape Town",
  baseCampPrimaryLabel: "Visit the guest house",
  baseCampPrimaryHref: "https://www.panoramaguesthouse.com/",
  baseCampSecondaryLabel: "Plan a stay",
  baseCampSecondaryHref: "/#register",
  footnote:
    "We don't run trips we wouldn't do ourselves. If the region's not here, we'll either find a partner who knows it, or tell you to go somewhere else.",
};

function RegionArt({ kind }: { kind: "mountain" | "karoo" | "beyond" }) {
  if (kind === "mountain")
    return (
      <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="r-mtn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd49a" />
            <stop offset="1" stopColor="#e07a98" />
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill="url(#r-mtn)" />
        <circle cx="240" cy="50" r="14" fill="#fff" opacity="0.85" />
        <path
          d="M 0 130 L 30 120 L 60 80 L 90 50 L 130 35 L 230 35 L 250 65 L 270 95 L 295 125 L 320 130 L 320 180 L 0 180 Z"
          fill="#2a2722"
        />
        <path
          d="M 0 150 C 60 138 130 152 200 145 C 250 140 290 152 320 148 L 320 180 L 0 180 Z"
          fill="#0e1814"
        />
        {[40, 90, 230, 280].map((x, i) => (
          <g key={i} transform={`translate(${x}, 138)`}>
            <rect x="-1" y="0" width="2" height="14" fill="#0e1814" />
            <ellipse cx="0" cy="-3" rx="6" ry="8" fill="#0e1814" />
          </g>
        ))}
      </svg>
    );

  if (kind === "karoo")
    return (
      <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="r-kar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a0f3f" />
            <stop offset="0.5" stopColor="#c23b78" />
            <stop offset="1" stopColor="#ff7a2a" />
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill="url(#r-kar)" />
        <circle cx="220" cy="68" r="18" fill="#f3d87c" opacity="0.95" />
        <g fill="#fff">
          {Array.from({ length: 22 }).map((_, i) => (
            <circle
              key={i}
              cx={(i * 47 + 17) % 320}
              cy={((i * 13) % 60) + 10}
              r={0.6 + (i % 3) * 0.3}
              opacity={0.6 + (i % 3) * 0.15}
            />
          ))}
        </g>
        <path
          d="M 0 140 L 60 132 L 120 138 L 200 130 L 260 136 L 320 132 L 320 180 L 0 180 Z"
          fill="#3a1226"
          opacity="0.85"
        />
        <line x1="0" y1="155" x2="320" y2="155" stroke="#f5d8a8" strokeWidth="1" opacity="0.55" />
        <g transform="translate(160, 154)">
          <polygon points="0,-8 4,0 -4,0" fill="#1a1917" />
          <rect x="-1" y="0" width="2" height="6" fill="#1a1917" />
        </g>
      </svg>
    );

  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="r-bey" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3d87c" />
          <stop offset="1" stopColor="#b86b32" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#r-bey)" />
      <g fill="#1a1917">
        <rect x="20" y="100" width="14" height="50" />
        <rect x="36" y="86" width="10" height="64" />
        <rect x="48" y="96" width="14" height="54" />
        <rect x="64" y="110" width="10" height="40" />
        <rect x="76" y="100" width="14" height="50" />
        <rect x="130" y="115" width="12" height="35" />
        <rect x="144" y="100" width="16" height="50" />
        <rect x="162" y="108" width="10" height="42" />
        <rect x="174" y="118" width="14" height="32" />
        <path d="M 230 150 C 250 130 270 145 290 130 C 305 122 318 138 320 134 L 320 180 L 230 180 Z" />
      </g>
      <path d="M 0 150 L 320 150 L 320 180 L 0 180 Z" fill="#1a1917" />
      <path
        d="M 60 130 C 100 110 160 110 200 130"
        stroke="#ffc94a"
        strokeWidth="1.6"
        fill="none"
        strokeDasharray="3 4"
        opacity="0.9"
      />
      <path
        d="M 200 130 C 240 138 270 138 290 130"
        stroke="#ffc94a"
        strokeWidth="1.6"
        fill="none"
        strokeDasharray="3 4"
        opacity="0.9"
      />
    </svg>
  );
}

function BaseCampCard({ data }: { data: TerritorySectionData | null }) {
  const figLabel = data?.baseCampFigLabel?.trim() || DEFAULTS.baseCampFigLabel;
  const eyebrow = data?.baseCampEyebrow?.trim() || DEFAULTS.baseCampEyebrow;
  const namePre = data?.baseCampNamePre?.trim() || DEFAULTS.baseCampNamePre;
  const nameEm = data?.baseCampNameEm?.trim() || DEFAULTS.baseCampNameEm;
  const body = data?.baseCampBody?.trim() || DEFAULTS.baseCampBody;
  const stats =
    data?.baseCampStats && data.baseCampStats.length > 0
      ? data.baseCampStats
      : [
          { value: "180°", label: "ocean views" },
          { value: "2.2km", label: "to Kirstenbosch" },
          { value: "14km", label: "to the cableway" },
          { value: "3", label: "cities · JHB · DBN · CPT" },
        ];
  const addressLabel = data?.baseCampAddressLabel?.trim() || DEFAULTS.baseCampAddressLabel;
  const address = data?.baseCampAddress?.trim() || DEFAULTS.baseCampAddress;
  const primaryLabel = data?.baseCampPrimaryLabel?.trim() || DEFAULTS.baseCampPrimaryLabel;
  const primaryHref = data?.baseCampPrimaryHref?.trim() || DEFAULTS.baseCampPrimaryHref;
  const secondaryLabel = data?.baseCampSecondaryLabel?.trim() || DEFAULTS.baseCampSecondaryLabel;
  const secondaryHref = data?.baseCampSecondaryHref?.trim() || DEFAULTS.baseCampSecondaryHref;

  return (
    <article
      className="grid grid-cols-1 sm:grid-cols-[minmax(260px,1fr)_1.45fr]"
      style={{
        marginTop: "var(--space-6, 32px)",
        background: "var(--bg-card, #f5f2e9)",
        border: "1px solid var(--line-ink)",
        boxShadow: "6px 6px 0 0 var(--neon-cyan, #24e6d0)",
        minHeight: "320px",
      }}
      aria-labelledby="basecamp-heading"
    >
      <div
        className="border-b border-[var(--line-ink)] sm:border-b-0 sm:border-r"
        style={{
          position: "relative",
          overflow: "hidden",
          background: "#1a1917",
        }}
      >
        <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="bc-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f3d87c" />
              <stop offset="0.55" stopColor="#e89863" />
              <stop offset="1" stopColor="#7a3d4f" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#bc-sky)" />
          <circle cx="295" cy="92" r="22" fill="#fff" opacity="0.85" />
          <path
            d="M 0 220 L 30 200 L 60 150 L 90 100 L 130 70 L 290 70 L 320 110 L 345 160 L 370 200 L 400 220 L 400 280 L 0 280 Z"
            fill="#2a2722"
            opacity="0.88"
          />
          <path
            d="M 0 240 C 80 210 180 240 260 220 C 320 205 360 235 400 220 L 400 280 L 0 280 Z"
            fill="#1a2622"
          />
          <g transform="translate(170,200)">
            <rect x="0" y="6" width="60" height="34" fill="#f5f2e9" />
            <polygon points="0,6 30,-4 60,6" fill="#1a1917" />
            <rect x="8" y="18" width="8" height="10" fill="#152a45" />
            <rect x="22" y="18" width="8" height="10" fill="#152a45" />
            <rect x="36" y="18" width="8" height="10" fill="#152a45" />
            <rect x="50" y="18" width="6" height="8" fill="#152a45" />
            <rect x="26" y="30" width="10" height="10" fill="#1a1917" />
          </g>
          {[60, 110, 280, 340].map((x, i) => (
            <g key={i} transform={`translate(${x}, 215)`}>
              <rect x="-1.5" y="0" width="3" height="20" fill="#0e1814" />
              <ellipse cx="0" cy="-4" rx="9" ry="12" fill="#0e1814" />
            </g>
          ))}
        </svg>
        <span
          style={{
            position: "absolute",
            left: "14px",
            bottom: "12px",
            fontFamily: "var(--font-editorial)",
            fontStyle: "italic",
            fontSize: "12px",
            color: "#fff",
            background: "rgba(26,25,23,0.55)",
            padding: "4px 8px",
            letterSpacing: "0.02em",
          }}
        >
          {figLabel}
        </span>
      </div>

      <div
        style={{
          padding: "28px 32px 26px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        <p
          style={{
            margin: "0 0 4px",
            fontFamily: "var(--font-ui)",
            fontWeight: 700,
            fontSize: "11px",
            letterSpacing: "0.32em",
            textTransform: "uppercase",
            color: "var(--neon-cyan-deep, #1aa093)",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span style={{ color: "var(--neon-cyan, #24e6d0)" }}>◆</span> {eyebrow}{" "}
          <span style={{ color: "var(--neon-cyan, #24e6d0)" }}>◆</span>
        </p>
        <h3
          id="basecamp-heading"
          style={{
            margin: 0,
            fontFamily: "var(--font-editorial)",
            fontWeight: 500,
            fontSize: "36px",
            lineHeight: 1.05,
            letterSpacing: "-0.01em",
            color: "var(--fg)",
          }}
        >
          {namePre}{" "}
          <em style={{ fontStyle: "italic", color: "var(--neon-pink, #ff3e7f)" }}>{nameEm}</em>
        </h3>
        <p
          style={{
            margin: 0,
            fontFamily: "var(--font-editorial)",
            fontSize: "16px",
            lineHeight: 1.55,
            color: "var(--fg-2)",
            maxWidth: "48ch",
          }}
        >
          {body}
        </p>

        <ul
          style={{
            listStyle: "none",
            padding: "14px 0 0",
            margin: "6px 0 0",
            borderTop: "1px solid var(--line)",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "12px",
          }}
          aria-label="Base camp facts"
        >
          {stats.map((s, i) => (
            <li
              key={`${s.value ?? i}-${s.label ?? i}`}
              style={{ display: "flex", flexDirection: "column", gap: "2px" }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "22px",
                  letterSpacing: "-0.01em",
                  color: "var(--fg)",
                }}
              >
                {s.value}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-ui)",
                  fontSize: "11px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "var(--fg-3)",
                }}
              >
                {s.label}
              </span>
            </li>
          ))}
        </ul>

        <div
          style={{
            marginTop: "auto",
            paddingTop: "18px",
            borderTop: "1px solid var(--line)",
            display: "flex",
            flexWrap: "wrap",
            gap: "18px",
            alignItems: "flex-end",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: "11px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--fg-3)",
              }}
            >
              {addressLabel}
            </span>
            <span
              style={{ fontFamily: "var(--font-editorial)", fontSize: "15px", color: "var(--fg)" }}
            >
              {address}
            </span>
          </div>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <a
              href={primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              {primaryLabel}
            </a>
            <a href={secondaryHref} className="btn btn-outline btn-sm">
              {secondaryLabel}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Territory({ data }: { data: TerritorySectionData | null }) {
  const eyebrow = data?.eyebrow?.trim() || DEFAULTS.eyebrow;
  const headingPre = data?.headingPre?.trim() || DEFAULTS.headingPre;
  const headingEm = data?.headingEm?.trim() || DEFAULTS.headingEm;
  const headingPost = data?.headingPost?.trim() || DEFAULTS.headingPost;
  const lead = data?.lead?.trim() || DEFAULTS.lead;
  const footnote = data?.footnote?.trim() || DEFAULTS.footnote;
  const regions = data?.regions ?? [];

  return (
    <section
      className="territory"
      id="territory"
      aria-labelledby="territory-heading"
      style={{
        position: "relative",
        padding: "88px var(--space-5, 24px) 96px",
        background: "var(--territory-bg)",
        borderTop: "1px solid var(--line-ink)",
        borderBottom: "1px solid var(--line-ink)",
        color: "var(--territory-color)",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.55,
          backgroundImage: `
            repeating-linear-gradient(135deg, transparent 0 14px, rgba(26,25,23,0.06) 14px 15px, transparent 15px 28px),
            radial-gradient(circle at 12% 22%, rgba(36,230,208,0.18) 0 14%, transparent 16%),
            radial-gradient(circle at 88% 78%, rgba(255,201,74,0.20) 0 12%, transparent 14%),
            radial-gradient(circle at 70% 18%, rgba(255,62,127,0.18) 0 10%, transparent 12%)
          `,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.18,
          backgroundImage:
            "radial-gradient(circle at 0 0, rgba(26,25,23,0.6) 0 1.2px, transparent 1.4px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          background:
            "linear-gradient(90deg, #ff3e7f 0%, #ff3e7f 25%, #ff7a2a 25%, #ff7a2a 50%, #ffc94a 50%, #ffc94a 75%, #24e6d0 75%, #24e6d0 100%)",
          zIndex: 2,
        }}
      />

      <div style={{ maxWidth: "1184px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <header style={{ maxWidth: "760px", margin: "0 0 var(--space-8, 48px)" }}>
          <p className="eyebrow" style={{ color: "var(--vac-ink)" }}>
            <span className="diamond" style={{ color: "var(--neon-pink, #ff3e7f)" }}>
              ◆
            </span>{" "}
            {eyebrow}{" "}
            <span className="diamond" style={{ color: "var(--neon-pink, #ff3e7f)" }}>
              ◆
            </span>
          </p>
          <h2
            id="territory-heading"
            className="h2"
            style={{ color: "var(--fg)", margin: "8px 0 14px" }}
          >
            {headingPre}{" "}
            <em
              style={{
                fontStyle: "italic",
                background:
                  "linear-gradient(180deg, transparent 62%, rgba(36,230,208,0.55) 62% 96%, transparent 96%)",
                padding: "0 4px",
              }}
            >
              {headingEm}
            </em>
            {headingPost}
          </h2>
          <p className="lead territory-lead" style={{ maxWidth: "56ch", color: "var(--fg-2)" }}>
            {lead}
          </p>
        </header>

        <BaseCampCard data={data} />

        <div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          style={{
            marginTop: "var(--space-8, 48px)",
          }}
        >
          {regions.map((r, i) => {
            const shadow = r.shadow ?? "pink";
            const art: "mountain" | "karoo" | "beyond" = r.art ?? "mountain";
            return (
              <article
                key={`${r.name ?? i}-${i}`}
                style={{
                  background: "var(--bg-card, #f5f2e9)",
                  border: "1px solid var(--vac-ink)",
                  display: "flex",
                  flexDirection: "column",
                  minHeight: "440px",
                  boxShadow:
                    shadow === "pink"
                      ? "6px 6px 0 0 var(--neon-pink, #ff3e7f)"
                      : shadow === "cyan"
                        ? "6px 6px 0 0 var(--neon-cyan, #24e6d0)"
                        : "6px 6px 0 0 var(--vac-mustard, #f3d87c)",
                }}
              >
                <div
                  style={{
                    borderBottom: "1px solid var(--vac-ink)",
                    overflow: "hidden",
                    background: "#1a1917",
                    aspectRatio: "16 / 9",
                  }}
                >
                  <RegionArt kind={art} />
                </div>
                <div
                  style={{
                    padding: "22px 22px 24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    flex: 1,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-ui)",
                      fontWeight: 700,
                      fontSize: "10px",
                      letterSpacing: "0.32em",
                      textTransform: "uppercase",
                      color: "var(--neon-pink, #ff3e7f)",
                    }}
                  >
                    {r.eyebrow}
                  </span>
                  <h3
                    style={{
                      margin: "2px 0 0",
                      fontFamily: "var(--font-editorial)",
                      fontWeight: 500,
                      fontSize: "28px",
                      lineHeight: 1.05,
                      color: "var(--fg)",
                    }}
                  >
                    {r.name}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-editorial)",
                      fontStyle: "italic",
                      fontSize: "15px",
                      color: "var(--fg-2)",
                    }}
                  >
                    {r.italic}
                  </p>
                  <p
                    style={{
                      margin: "6px 0 0",
                      fontFamily: "var(--font-editorial)",
                      fontSize: "15px",
                      lineHeight: 1.55,
                      color: "var(--fg)",
                    }}
                  >
                    {r.body}
                  </p>
                  <ul
                    style={{
                      listStyle: "none",
                      padding: "12px 0 0",
                      margin: "auto 0 0",
                      borderTop: "1px dashed rgba(26,25,23,0.3)",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                    }}
                  >
                    {(r.bullets ?? []).map((b) => (
                      <li
                        key={b}
                        style={{
                          fontFamily: "var(--font-ui)",
                          fontSize: "11px",
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                          color: "var(--fg)",
                          padding: "4px 10px",
                          border: "1px solid var(--vac-ink)",
                          background: "rgba(255,255,255,0.55)",
                        }}
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        <p
          className="territory-footnote"
          style={{
            margin: "var(--space-8, 48px) auto 0",
            maxWidth: "64ch",
            textAlign: "center",
            fontFamily: "var(--font-editorial)",
            fontStyle: "italic",
            fontSize: "15px",
            color: "var(--fg-2)",
          }}
        >
          {footnote}
        </p>
      </div>
    </section>
  );
}
