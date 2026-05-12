const ink = "#0a0908";

function Patterns() {
  return (
    <defs>
      <pattern id="p-dots" patternUnits="userSpaceOnUse" width="12" height="12">
        <circle cx="6" cy="6" r="1.4" fill={ink} />
        <circle cx="0" cy="0" r="0.8" fill={ink} />
        <circle cx="12" cy="12" r="0.8" fill={ink} />
      </pattern>

      <pattern id="p-crosshatch" patternUnits="userSpaceOnUse" width="10" height="10">
        <line x1="0" y1="0" x2="10" y2="10" stroke={ink} strokeWidth="0.7" />
        <line x1="10" y1="0" x2="0" y2="10" stroke={ink} strokeWidth="0.7" />
      </pattern>

      <pattern id="p-chevron" patternUnits="userSpaceOnUse" width="18" height="14">
        <path d="M 0 12 L 9 4 L 18 12" stroke={ink} strokeWidth="1.2" fill="none" />
        <path d="M 0 7 L 9 -1 L 18 7" stroke={ink} strokeWidth="1.2" fill="none" />
      </pattern>

      <pattern id="p-scales" patternUnits="userSpaceOnUse" width="18" height="11">
        <path d="M 0 11 A 9 9 0 0 1 18 11" stroke={ink} strokeWidth="1.1" fill="none" />
        <path d="M -9 5.5 A 9 9 0 0 1 9 5.5" stroke={ink} strokeWidth="1.1" fill="none" />
        <path d="M 9 5.5 A 9 9 0 0 1 27 5.5" stroke={ink} strokeWidth="1.1" fill="none" />
      </pattern>

      <pattern id="p-zigzag" patternUnits="userSpaceOnUse" width="20" height="14">
        <path d="M 0 10 L 5 3 L 10 10 L 15 3 L 20 10" stroke={ink} strokeWidth="1.1" fill="none" />
      </pattern>

      <pattern id="p-triangles" patternUnits="userSpaceOnUse" width="18" height="16">
        <polygon points="9,3 16,14 2,14" fill="none" stroke={ink} strokeWidth="1" />
        <polygon points="0,16 4,12 -4,12" fill={ink} />
        <polygon points="18,16 22,12 14,12" fill={ink} />
      </pattern>

      <pattern id="p-diamonds" patternUnits="userSpaceOnUse" width="14" height="14">
        <polygon points="7,1 13,7 7,13 1,7" fill="none" stroke={ink} strokeWidth="1" />
        <circle cx="7" cy="7" r="0.9" fill={ink} />
      </pattern>

      <pattern id="p-leaf" patternUnits="userSpaceOnUse" width="14" height="20">
        <path
          d="M 7 2 C 12 7 12 13 7 18 C 2 13 2 7 7 2 Z"
          fill="none"
          stroke={ink}
          strokeWidth="1"
        />
        <line x1="7" y1="3" x2="7" y2="17" stroke={ink} strokeWidth="0.6" />
        <path
          d="M 7 7 L 10 8 M 7 10 L 11 11 M 7 13 L 10 14 M 7 7 L 4 8 M 7 10 L 3 11 M 7 13 L 4 14"
          stroke={ink}
          strokeWidth="0.5"
          fill="none"
        />
      </pattern>

      <pattern id="p-weave" patternUnits="userSpaceOnUse" width="14" height="14">
        <rect x="0" y="0" width="7" height="7" fill="none" stroke={ink} strokeWidth="0.8" />
        <rect x="7" y="7" width="7" height="7" fill="none" stroke={ink} strokeWidth="0.8" />
        <line x1="2" y1="2" x2="5" y2="5" stroke={ink} strokeWidth="0.5" />
        <line x1="9" y1="9" x2="12" y2="12" stroke={ink} strokeWidth="0.5" />
      </pattern>

      <pattern id="p-fan" patternUnits="userSpaceOnUse" width="20" height="16">
        <path
          d="M 10 16 A 10 10 0 0 1 0 16 M 10 16 A 8 8 0 0 1 2 16 M 10 16 A 6 6 0 0 1 4 16 M 10 16 A 4 4 0 0 1 6 16 M 10 16 A 2 2 0 0 1 8 16"
          stroke={ink}
          strokeWidth="0.7"
          fill="none"
        />
        <path d="M 20 16 A 10 10 0 0 0 10 16" stroke={ink} strokeWidth="0.7" fill="none" />
      </pattern>

      <pattern id="p-grid" patternUnits="userSpaceOnUse" width="10" height="10">
        <rect width="10" height="10" fill="none" stroke={ink} strokeWidth="0.7" />
        <circle cx="5" cy="5" r="1" fill={ink} />
      </pattern>

      <pattern id="p-crosses" patternUnits="userSpaceOnUse" width="12" height="12">
        <line x1="6" y1="2" x2="6" y2="10" stroke={ink} strokeWidth="0.9" />
        <line x1="2" y1="6" x2="10" y2="6" stroke={ink} strokeWidth="0.9" />
        <circle cx="0" cy="0" r="0.7" fill={ink} />
        <circle cx="12" cy="12" r="0.7" fill={ink} />
      </pattern>
    </defs>
  );
}

export function TableMountain() {
  const silhouette = [
    "M 0 500",
    "L 0 470",
    "C 60 460 110 440 150 380",
    "C 175 330 195 250 215 168",
    "C 225 130 245 130 258 168",
    "C 278 230 298 280 320 310",
    "C 340 332 360 320 376 290",
    "C 392 252 408 200 422 140",
    "C 432 100 452 90 478 90",
    "L 968 90",
    "C 994 90 1014 100 1024 140",
    "C 1038 200 1054 252 1070 290",
    "C 1086 320 1106 332 1126 310",
    "C 1148 280 1168 230 1188 168",
    "C 1201 130 1221 130 1231 168",
    "C 1252 252 1276 320 1308 358",
    "C 1340 396 1370 408 1394 392",
    "C 1414 380 1432 372 1450 380",
    "C 1470 388 1490 402 1510 418",
    "C 1540 440 1570 458 1600 472",
    "L 1600 500",
    "Z",
  ].join(" ");

  const bands: [number, number, string][] = [
    [0, 150, "p-weave"],
    [150, 100, "p-scales"],
    [250, 90, "p-crosshatch"],
    [340, 90, "p-chevron"],
    [430, 100, "p-diamonds"],
    [530, 110, "p-dots"],
    [640, 100, "p-zigzag"],
    [740, 90, "p-grid"],
    [830, 90, "p-fan"],
    [920, 100, "p-triangles"],
    [1020, 90, "p-crosses"],
    [1110, 100, "p-leaf"],
    [1210, 90, "p-weave"],
    [1300, 90, "p-fan"],
    [1390, 100, "p-scales"],
    [1490, 110, "p-zigzag"],
  ];

  return (
    <svg
      className="hero-mountain"
      viewBox="0 0 1600 500"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <Patterns />
      <defs>
        <clipPath id="mtnClip">
          <path d={silhouette} />
        </clipPath>
      </defs>

      <g clipPath="url(#mtnClip)">
        {bands.map(([x, w, pid], i) => (
          <rect key={i} x={x} y="0" width={w} height="500" fill={`url(#${pid})`} />
        ))}
        <g stroke="#0a0908" strokeWidth="1.2" fill="none" opacity="0.85">
          {bands.slice(1).map(([x], i) => (
            <path key={i} d={`M ${x} 90 C ${x - 6} 200 ${x + 8} 320 ${x} 500`} />
          ))}
        </g>
      </g>

      <path d={silhouette} fill="none" stroke="#0a0908" strokeWidth="2.4" strokeLinejoin="round" />

      <g transform="translate(1470, 458)">
        <ellipse cx="0" cy="0" rx="22" ry="6" fill="none" stroke="#0a0908" strokeWidth="1.6" />
        <path d="M -18 -2 Q 0 -10 18 -2" stroke="#0a0908" strokeWidth="1.2" fill="none" />
        <path d="M -14 -4 Q 0 -10 14 -4" stroke="#0a0908" strokeWidth="0.9" fill="none" />
      </g>

      <g fill="#0a0908" opacity="0.55">
        {Array.from({ length: 90 }).map((_, i) => {
          const x = (i * 41 + (i % 7) * 13) % 1600;
          const y = 480 + ((i * 17) % 16);
          return <circle key={i} cx={x} cy={y} r={0.8 + (i % 3) * 0.4} />;
        })}
      </g>
    </svg>
  );
}

export function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 88 26" aria-hidden="true">
      <path
        d="M 0 24 L 6 21 L 11 14 L 16 6 L 20 14 L 24 10 L 28 4 L 56 4 L 60 12 L 64 6 L 68 16 L 73 11 L 78 18 L 84 21 L 88 24 L 88 26 L 0 26 Z"
        fill="var(--vac-ink)"
      />
      <line
        x1="28"
        y1="4"
        x2="56"
        y2="4"
        stroke="var(--vac-ink)"
        strokeWidth="2"
        strokeLinecap="square"
      />
      <line x1="0" y1="25" x2="88" y2="25" stroke="var(--vac-ink)" strokeWidth="1.5" />
    </svg>
  );
}

export { Patterns };
