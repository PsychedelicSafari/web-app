// Shared illustrated SVG art plates — ported from pages/the-circuit/index.html.
// 6 variants: desert, forest, night, peninsula, fullday, dawn.
// Used by CircuitGrid, circuit slug page, and field-notes listing.
// Each plate takes an `idx` for unique SVG gradient/pattern IDs (avoid collisions).

export const PLATE_TYPES = ["desert", "forest", "night", "peninsula", "fullday", "dawn"] as const;
export type PlateType = (typeof PLATE_TYPES)[number];

// Deterministic plate selection from a slug. Used so a field note (or any
// slugged entity) renders the same plate on its index card and on its detail
// page hero, regardless of display order.
export function plateForSlug(slug: string): PlateType {
  let hash = 0;
  for (let i = 0; i < slug.length; i += 1) {
    hash = (hash * 31 + slug.charCodeAt(i)) | 0;
  }
  return PLATE_TYPES[Math.abs(hash) % PLATE_TYPES.length];
}

export function IllustratedPlate({
  type,
  idx,
  preserveAspectRatio,
}: {
  type: PlateType;
  idx: number;
  preserveAspectRatio?: string;
}) {
  const g = `ipg${idx}`;
  const p = `ipp${idx}`;

  if (type === "desert")
    return (
      <svg
        viewBox="0 0 160 90"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        preserveAspectRatio={preserveAspectRatio}
      >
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

  if (type === "forest")
    return (
      <svg
        viewBox="0 0 160 90"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        preserveAspectRatio={preserveAspectRatio}
      >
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

  if (type === "night")
    return (
      <svg
        viewBox="0 0 160 90"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        preserveAspectRatio={preserveAspectRatio}
      >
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

  if (type === "peninsula")
    return (
      <svg
        viewBox="0 0 160 90"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        preserveAspectRatio={preserveAspectRatio}
      >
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

  if (type === "fullday")
    return (
      <svg
        viewBox="0 0 160 90"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        preserveAspectRatio={preserveAspectRatio}
      >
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
    <svg
      viewBox="0 0 160 90"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      preserveAspectRatio={preserveAspectRatio}
    >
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
