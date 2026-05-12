export function ArtPlate({
  seed,
  className,
  colors,
  style,
}: {
  seed: number;
  className?: string;
  colors?: [string, string];
  style?: React.CSSProperties;
}) {
  const id = `ap-${seed}`;
  const palettes: [string, string][] = [
    ["#ff3e7f", "#1a0a1a"],
    ["#24e6d0", "#0a1a1a"],
    ["#ffc94a", "#1a0a00"],
    ["#ff7a2a", "#1a0800"],
  ];
  const [c1, c2] = colors ?? palettes[seed % 4];

  return (
    <svg
      className={className}
      style={style}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <filter id={id} x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.015"
            numOctaves={4}
            seed={seed}
            result="noise"
          />
          <feColorMatrix type="saturate" values="3" in="noise" result="colored" />
          <feComponentTransfer in="colored">
            <feFuncR type="linear" slope="1.2" intercept="-0.1" />
            <feFuncG type="linear" slope="0.8" intercept="0" />
            <feFuncB type="linear" slope="1.0" intercept="0" />
          </feComponentTransfer>
        </filter>
        <linearGradient id={`${id}-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={c1} stopOpacity="0.9" />
          <stop offset="100%" stopColor={c2} stopOpacity="1" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id}-grad)`} />
      <rect width="100%" height="100%" fill="transparent" filter={`url(#${id})`} opacity="0.4" />
    </svg>
  );
}
