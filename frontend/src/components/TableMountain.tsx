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
  // Accurate Table Mountain, Cape Town silhouette (left→right):
  // far-left terrain → Devil's Peak (sharp) → near-vertical cliff →
  // FLAT TOP → near-vertical cliff → saddle → Lion's Head (pyramid) →
  // Signal Hill (low) → right terrain
  const silhouette = [
    "M -60 500",
    "L -60 460",

    // Far-left terrain: gradual irregular rise
    "C 0 448 38 434 75 416",
    "L 82 408 90 398 96 386",

    // Sub-peak 1 (foothill)
    "L 102 370 106 355 109 342",
    "L 112 332",
    "L 115 342 118 355 122 370",

    // Sub-peak 2 (slightly taller)
    "C 128 355 138 334 146 312",
    "L 150 296 154 280 157 268",
    "L 159 260",
    "L 161 268 164 282 168 300",

    // Rise toward Devil's Peak
    "C 175 280 184 256 192 230",
    "L 197 210 202 188 207 166",
    "L 211 146 215 126 218 110",
    "L 220 98 222 90 223 85",
    "L 224 82",                   // Devil's Peak summit
    "L 225 85 227 92 229 104",
    "L 232 120 235 140 239 162",
    "C 245 186 252 212 258 236",

    // Saddle (Devil's Peak → Table Mountain)
    "L 262 250 267 262 271 270",
    "C 276 276 282 278 288 275",

    // Left cliff — near-vertical ascent
    "C 293 266 298 248 302 224",
    "L 305 198 308 170 310 145",
    "L 312 122 313 104 314 91",
    "L 315 84",                   // top of left cliff

    // FLAT TOP — Table Mountain's defining feature
    "L 858 84",

    // Right cliff — near-vertical descent
    "L 859 89 861 102 863 122",
    "L 865 148 867 176 869 204",
    "C 872 224 875 244 878 260",

    // Saddle (Table Mountain → Lion's Head) — deep notch
    "L 883 274 890 288 899 300",
    "C 910 314 924 324 940 330",

    // Lion's Head — pyramid shape
    "C 946 323 954 308 963 291",
    "L 970 273 978 254 985 237",
    "L 991 222 997 209 1002 199",
    "L 1006 191 1009 184 1011 179",
    "L 1013 175 1014 172 1015 170", // Lion's Head summit
    "L 1016 172 1018 178 1021 186",
    "L 1025 198 1031 214 1038 232",
    "C 1046 250 1056 268 1068 284",

    // After Lion's Head
    "L 1082 300 1098 314",
    "C 1116 326 1136 336 1160 344",

    // Signal Hill — low rounded shoulder
    "L 1178 350",
    "C 1198 355 1220 357 1244 355",
    "L 1264 352",
    "C 1288 349 1314 348 1342 352",

    // Right terrain descending to edge
    "C 1374 360 1408 374 1442 392",
    "C 1476 410 1512 432 1550 452",
    "L 1580 464 1600 472",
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
      viewBox="-60 0 1600 500"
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
        fill="currentColor"
      />
      <line
        x1="28"
        y1="4"
        x2="56"
        y2="4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      />
      <line x1="0" y1="25" x2="88" y2="25" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export { Patterns };
