const line =
  "WELCOME TO PSYCHEDELIC SAFARI® · SCREENING-FIRST CURATED TOURS · NEWLANDS FOREST BASE CAMP · CAPE TOWN · ";

export function AnnouncementTicker() {
  const text = `${line}${line}`;
  return (
    <div className="bg-[var(--color-mustard)] py-2 text-[var(--color-ink)]">
      <div className="overflow-hidden border-b border-[var(--color-ink)]">
        <div className="ticker-track font-display text-[0.65rem] font-semibold tracking-[0.12em] md:text-xs">
          <span className="whitespace-nowrap px-4">{text}</span>
          <span className="whitespace-nowrap px-4" aria-hidden="true">
            {text}
          </span>
        </div>
      </div>
    </div>
  );
}
