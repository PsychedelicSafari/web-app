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
  // Table Mountain, Cape Town silhouette (viewed from the north/city side):
  // far-left terrain → Lion's Head (rounded, wider) → near-vertical cliff →
  // FLAT TOP centered ~x 744 → near-vertical cliff → saddle →
  // right peak (lower than flat top, rounded dome) → right terrain
  const silhouette = [
    "M -60 500",
    "L -60 462",

    // Far-left terrain — gradual irregular rise
    "C 0 450 35 438 68 422",
    "L 76 412 84 400 90 386",

    // Sub-peak 1 (foothill)
    "L 95 372 99 358 102 347",
    "L 105 337",
    "L 108 347 111 360 115 374",

    // Sub-peak 2 (slightly taller)
    "C 122 360 132 338 142 314",
    "L 147 297 152 280 156 268",
    "L 158 261",
    "L 160 269 164 284 168 302",

    // Rising toward Lion's Head
    "C 176 282 186 256 196 228",
    "L 202 207 208 185 213 164",
    "L 217 150 220 136 224 122 228 110",
    "L 232 102 236 97 240 94",

    // Lion's Head — lower, wider, pointed tip (L segments, not curves)
    "L 243 97 248 94 252 92",
    "L 256 91",
    "L 260 93 265 97 270 104",
    "L 275 116 280 132 285 150",
    "L 290 170 295 192 301 216",
    "C 307 238 314 262 322 284",

    // Saddle (Lion's Head → Table Mountain)
    "L 330 296 340 310 352 321",
    "C 366 333 382 341 400 344",

    // Left cliff of Table Mountain — near-vertical ascent
    "C 391 336 403 316 413 291",
    "L 418 265 423 237 427 209",
    "L 430 183 433 157 435 133",
    "L 437 111 438 97 439 87",
    "L 440 84", // top of left cliff

    // FLAT TOP — center at x = (440+1048)/2 = 744 ✓
    "L 1048 84",

    // Right cliff — near-vertical descent
    "L 1049 89 1051 103 1053 124",
    "L 1055 150 1057 180 1059 210",
    "C 1062 230 1065 252 1069 270",

    // Saddle (Table Mountain → right peak)
    "L 1075 286 1085 302 1097 315",
    "C 1110 328 1128 337 1148 342",

    // Right peak — lower than flat top, rounded dome
    "C 1158 336 1172 319 1184 301",
    "L 1194 283 1203 265 1211 249",
    "L 1217 237 1222 227 1226 219",
    "C 1229 213 1233 208 1238 206",
    "C 1245 204 1252 206 1258 213",
    "C 1264 220 1269 231 1274 246",
    "L 1281 264 1290 284 1301 304",
    "C 1314 324 1332 342 1354 358",

    // Right terrain descending to edge
    "L 1376 372",
    "C 1402 384 1434 396 1468 410",
    "C 1504 426 1544 444 1580 458",
    "L 1600 466",
    "L 1600 500",
    "Z",
  ].join(" ");

  const bands: [number, number, string][] = [
    [-60, 220, "p-weave"],
    [160, 120, "p-scales"],
    [280, 100, "p-crosshatch"],
    [380, 100, "p-chevron"],
    [480, 110, "p-diamonds"],
    [590, 110, "p-dots"],
    [700, 110, "p-zigzag"],
    [810, 100, "p-fan"],
    [910, 100, "p-grid"],
    [1010, 100, "p-triangles"],
    [1110, 100, "p-crosses"],
    [1210, 100, "p-leaf"],
    [1310, 100, "p-weave"],
    [1410, 100, "p-fan"],
    [1510, 90, "p-scales"],
  ];

  return (
    <svg
      className="hero-mountain"
      viewBox="-60 -150 1600 650"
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
            <path key={i} d={`M ${x} 84 C ${x - 6} 200 ${x + 8} 320 ${x} 500`} />
          ))}
        </g>
      </g>

      <path d={silhouette} fill="none" stroke="#0a0908" strokeWidth="2.4" strokeLinejoin="round" />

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
