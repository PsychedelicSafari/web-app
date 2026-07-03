import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Syne 800 (ExtraBold) is committed to the repo and read from disk at build time.
// Previously these OG routes fetched the font from Google Fonts during the static
// prerender; a failed/rate-limited fetch left `fonts: []`, which makes satori throw
// "No fonts are loaded" and fails the whole build. Reading a committed file removes
// the network dependency so a font is always present.
const SYNE_PATH = join(process.cwd(), "src/app/_fonts/Syne-ExtraBold.ttf");

let cached: Buffer | undefined;

/**
 * Returns the Syne 800 font descriptor for `new ImageResponse(..., { fonts })`.
 * Always resolves to a non-empty array. If the committed font file is missing this
 * throws a clear fs error at build time rather than silently producing an empty
 * `fonts` array (which would surface later as an opaque satori layout error).
 */
export async function loadSyneFont() {
  cached ??= await readFile(SYNE_PATH);
  return [{ name: "Syne" as const, data: cached, weight: 800 as const, style: "normal" as const }];
}
