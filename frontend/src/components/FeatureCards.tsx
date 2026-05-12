// FeatureCards — vacation.inc-style Exclusives panel + illustrated SVG tour cards.
// Ported from FeatureCards.jsx in the Claude Design bundle.

const INDEX_ROWS = [
  {
    id: "a",
    name: "Kirstenbosch Wild Side",
    meta: "Half day · from R300 / hr",
    href: "https://www.viator.com/tours/Cape-Town/Explore-the-wild-side-of-Kirstenbosch-Gardens/d318-5529942P2",
    external: true,
  },
  {
    id: "b",
    name: "Half-Day Peninsula Safari",
    meta: "Private · from R2,000 / group",
    href: "/#register",
  },
  {
    id: "c",
    name: "Full-Day Private Safari",
    meta: "Private · from R3,000 / group",
    href: "/#register",
  },
  {
    id: "d",
    name: "Festival Circuit Itinerary",
    meta: "Multi-day · screening required",
    href: "/the-circuit",
  },
];

const CARDS = [
  {
    label: "Signature tour",
    name: "Kirstenbosch Wild Side",
    tag: "Wild edges of Kirstenbosch — indigenous forest and Afro-Temperate biodiversity.",
    meta: "Half day · up to 6",
    price: "R300",
    unit: "per hour",
    cta: "Book on Viator",
    ctaHref:
      "https://www.viator.com/tours/Cape-Town/Explore-the-wild-side-of-Kirstenbosch-Gardens/d318-5529942P2",
    ctaExternal: true,
    art: "forest" as const,
    grad: "linear-gradient(135deg, #6a9e8e 0%, #3d6b5c 100%)",
  },
  {
    label: "Most popular",
    name: "Half-Day Peninsula Safari",
    tag: "Sacred sites, mountain paths, and coastline in one focused half day.",
    meta: "4–5 hours · up to 3",
    price: "R2,000",
    unit: "per group",
    cta: "WhatsApp",
    art: "peninsula" as const,
    grad: "linear-gradient(135deg, #c97a8f 0%, #7a3d4f 100%)",
    whatsapp: true,
  },
  {
    label: "Signature experience",
    name: "Full-Day Private Safari",
    tag: "Forest, mountain, ceremony space, and coast. Pack light. You won't need the baggage.",
    meta: "Full day · up to 3",
    price: "R3,000",
    unit: "per group",
    cta: "WhatsApp",
    art: "fullday" as const,
    grad: "linear-gradient(135deg, #d4a84b 0%, #8a6a2a 100%)",
    whatsapp: true,
  },
];

function TourArt({ kind }: { kind: "forest" | "peninsula" | "fullday" }) {
  if (kind === "forest")
    return (
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="tour-art"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="forsky" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#f3d87c" />
            <stop offset="1" stopColor="#c97a4a" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#forsky)" />
        <path
          d="M0,200 C90,170 160,200 220,180 C280,160 340,200 400,180 L400,300 L0,300 Z"
          fill="#4a9b8e"
        />
        <path
          d="M0,240 C90,220 160,250 220,225 C280,200 340,250 400,230 L400,300 L0,300 Z"
          fill="#1a2622"
        />
        {[40, 100, 160, 230, 300, 360].map((x, i) => (
          <g key={i} transform={`translate(${x},${190 - (i % 2) * 10})`}>
            <rect x="-2" y="0" width="4" height="80" fill="#0e1814" />
            <ellipse cx="0" cy="-6" rx="22" ry="28" fill="#0e1814" />
          </g>
        ))}
        <circle cx="320" cy="80" r="20" fill="#fff" opacity=".75" />
      </svg>
    );

  if (kind === "peninsula")
    return (
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="tour-art"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="pen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff7a2a" />
            <stop offset=".5" stopColor="#c23b78" />
            <stop offset="1" stopColor="#1e3a5f" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#pen)" />
        <path
          d="M0,210 L120,150 L230,200 L320,160 L400,210 L400,300 L0,300 Z"
          fill="#1a1917"
          opacity=".7"
        />
        <path d="M0,240 L160,210 L260,235 L400,220 L400,300 L0,300 Z" fill="#1a1917" />
        <circle cx="280" cy="90" r="24" fill="#f3d87c" opacity=".95" />
        <rect x="0" y="270" width="400" height="2" fill="#fff" opacity=".4" />
      </svg>
    );

  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className="tour-art"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="fd" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd07e" />
          <stop offset="1" stopColor="#8f3408" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#fd)" />
      <path d="M0,230 L400,210 L400,300 L0,300 Z" fill="#5a2f12" />
      <g fill="#1a1917">
        <polygon points="120,230 140,180 160,230" />
        <polygon points="240,230 268,160 296,230" />
        <polygon points="60,232 80,205 100,232" />
        <polygon points="320,230 344,190 368,230" />
      </g>
      <g fill="#f3d87c">
        {Array.from({ length: 24 }).map((_, i) => (
          <circle key={i} cx={(i * 17) % 400} cy={20 + ((i * 9) % 30)} r="1.4" />
        ))}
      </g>
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export function FeatureCards() {
  return (
    <section className="exclusives" id="tours" aria-labelledby="exclusives-heading">
      <div className="exclusives-inner">
        <div className="exclusives-grid">
          <aside className="index-card">
            <p className="index-card-eyebrow">2026 Exclusives</p>
            <h2 id="exclusives-heading" className="index-card-title">
              Psychedelic Safari
            </h2>
            <p className="index-card-subtitle">An index of the season.</p>
            <p
              style={{
                margin: "4px 0 0",
                fontFamily: "var(--font-editorial)",
                fontStyle: "italic",
                fontSize: "13px",
                lineHeight: 1.55,
                color: "var(--fg-2)",
              }}
            >
              Base camp: Panorama Guest House, Newlands Forest.
              <br />
              Direct access to Table Mountain National Park.
            </p>
            <hr
              style={{
                border: 0,
                borderTop: "1px solid var(--line-ink)",
                margin: "4px 0 -4px",
                width: "100%",
              }}
            />
            <ul className="index-list" style={{ borderTop: 0 }}>
              {INDEX_ROWS.map((r) => (
                <li key={r.id} className="index-row">
                  <span className="index-letter">{r.id.toUpperCase()}.</span>
                  <span>
                    <span className="index-name">
                      <a
                        href={r.href}
                        {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {r.name}
                      </a>
                    </span>
                    <div className="index-meta">{r.meta}</div>
                  </span>
                  <a
                    className="index-price"
                    href={r.href}
                    {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    →
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="/#register"
              className="btn btn-primary"
              style={{ width: "100%", justifyContent: "center" }}
            >
              Book the collection
            </a>
            <p className="index-footnote">
              Small groups only. We prefer quality breakthroughs over quantity.
            </p>
          </aside>

          <div className="tour-stack">
            {CARDS.map((c) => (
              <article key={c.name} className="tour-card">
                <div className="tour-photo">
                  <div className="tour-grad" style={{ background: c.grad }} aria-hidden="true" />
                  <TourArt kind={c.art} />
                  <div className="tour-grain" aria-hidden="true" />
                </div>
                <div className="tour-body">
                  <span className="tour-label">{c.label}</span>
                  <h3 className="tour-name">{c.name}</h3>
                  <p className="tour-tag">{c.tag}</p>
                  <p className="tour-meta">{c.meta}</p>
                  <div className="tour-foot">
                    <p>
                      <span className="tour-price">{c.price}</span>{" "}
                      <span className="tour-price-unit">{c.unit}</span>
                    </p>
                    <a
                      href={c.ctaHref ?? "/#register"}
                      className="btn btn-primary btn-sm"
                      {...(c.ctaExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {c.whatsapp && <WhatsAppIcon />}
                      {c.cta}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
