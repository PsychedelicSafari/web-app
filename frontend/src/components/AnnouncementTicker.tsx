const DEFAULT_TEXT =
  "PSYCHEDELIC SAFARI • CAPE TOWN • YOUR EGO CALLED, IT'S NOT COMING • SCREENING-FIRST • CURATED TOURS • NEWLANDS FOREST BASE CAMP • SIDE EFFECTS MAY INCLUDE PERSPECTIVE • ";

export function AnnouncementTicker({ text }: { text?: string | null }) {
  const line = text ?? DEFAULT_TEXT;
  const doubled = `${line}${line}`;
  return (
    <div className="bg-[var(--color-neon-pink)] py-1.5">
      <div className="overflow-hidden">
        <div className="ticker-track text-[0.6rem] font-bold tracking-[0.22em] text-white md:text-[0.65rem]">
          <span className="whitespace-nowrap px-4">{doubled}</span>
          <span className="whitespace-nowrap px-4" aria-hidden="true">
            {doubled}
          </span>
        </div>
      </div>
    </div>
  );
}
