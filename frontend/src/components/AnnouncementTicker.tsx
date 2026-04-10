const line =
  "PSYCHEDELIC SAFARI \u2022 CAPE TOWN \u2022 YOUR EGO CALLED, IT'S NOT COMING \u2022 SCREENING-FIRST \u2022 CURATED TOURS \u2022 NEWLANDS FOREST BASE CAMP \u2022 SIDE EFFECTS MAY INCLUDE PERSPECTIVE \u2022 ";

export function AnnouncementTicker() {
  const text = `${line}${line}`;
  return (
    <div className="bg-[var(--color-neon-pink)] py-1.5">
      <div className="overflow-hidden">
        <div className="ticker-track text-[0.6rem] font-bold tracking-[0.22em] text-white md:text-[0.65rem]">
          <span className="whitespace-nowrap px-4">{text}</span>
          <span className="whitespace-nowrap px-4" aria-hidden="true">
            {text}
          </span>
        </div>
      </div>
    </div>
  );
}
