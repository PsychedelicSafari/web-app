import { AnnouncementTicker } from "@/components/AnnouncementTicker";
import { Nav } from "@/components/Nav";

export function SiteHeader({ tickerText }: { tickerText?: string | null }) {
  return (
    <header className="fixed top-0 right-0 left-0 z-50 bg-[var(--color-cream)] shadow-sm">
      <AnnouncementTicker text={tickerText} />
      <Nav />
    </header>
  );
}
