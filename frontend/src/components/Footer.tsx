export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-ink)] bg-[var(--color-vacation-mint)] px-5 pt-0 pb-14 text-[var(--color-ink)] md:px-8">
      <div className="bar-rainbow h-[3px]" aria-hidden="true" />
      <div className="pt-14">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center justify-between gap-10 md:flex-row md:items-start">
            <div className="text-center md:text-left">
              <p className="font-funk text-xl font-bold tracking-wide uppercase">
                Psychedelic Safari
              </p>
              <p className="mt-2 text-sm text-[var(--color-ink)]/75">Cape Town · South Africa</p>
              <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-[var(--color-ink)]/70 md:mx-0">
                Curated guide network for psychedelic wellness, festivals, and sacred sites. Base:
                Panorama Guest House, Newlands Forest.
              </p>
            </div>

            <div className="flex flex-col items-center gap-4 md:items-end">
              <div className="flex flex-wrap justify-center gap-6 text-sm font-semibold">
                <a href="#tours" className="hover:underline">
                  Tours
                </a>
                <a href="#events" className="hover:underline">
                  Events
                </a>
                <a href="#territory" className="hover:underline">
                  Territory
                </a>
                <a href="#contact" className="hover:underline">
                  Contact
                </a>
              </div>

              <div className="flex gap-3">
                <a
                  href="https://wa.me/27795236855"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="frame-ink flex h-10 w-10 items-center justify-center bg-[var(--color-cream)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-mustard)]"
                  aria-label="WhatsApp"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                </a>
                <a
                  href="https://www.panoramaguesthouse.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="frame-ink flex h-10 w-10 items-center justify-center bg-[var(--color-cream)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-mustard)]"
                  aria-label="Panorama Guest House website"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-[var(--color-ink)]/20 pt-8 text-center text-xs text-[var(--color-ink)]/65">
            <p>&copy; {year} Psychedelic Safari. All rights reserved.</p>
            <p className="mx-auto mt-3 max-w-2xl leading-relaxed">
              This website does not provide medical advice. Consult a qualified professional before
              any psychedelic experience.
            </p>
            <p className="mt-4 text-[10px] text-[var(--color-ink)]/40">
              No egos were harmed in the making of this website. A few were gently dissolved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
