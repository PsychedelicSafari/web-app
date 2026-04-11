"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const sectionLinks = [
  { label: "Tours", href: "/#tours" },
  { label: "The Circuit", href: "/the-circuit" },
  { label: "Field Notes", href: "/field-notes" },
  { label: "Territory", href: "/#territory" },
];

const enquireLink = { label: "Enquire", href: "/#contact" } as const;

export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const ticking = useRef(false);

  useEffect(() => {
    if (!isHome) return;

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        setScrolledPastHero(window.scrollY > window.innerHeight * 0.6);
        ticking.current = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const onResize = () => setMenuOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [menuOpen]);

  // On subpages the logo is always visible. On homepage it fades in after scrolling past the hero.
  const showLogo = !isHome || scrolledPastHero;

  return (
    <nav
      className="sticky top-0 z-50 border-b border-[var(--color-ink)] bg-gradient-to-b from-[var(--color-cream)] to-[var(--color-vacation-mint)]"
      aria-label="Primary"
    >
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 md:justify-center md:px-8">
        <div className="z-10 shrink-0 md:hidden">
          <button
            type="button"
            className="font-funk text-sm font-bold tracking-wide text-[var(--color-ink)]"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
          >
            Menu +
          </button>
        </div>

        <Link
          href="/"
          className={`font-funk absolute left-1/2 z-10 -translate-x-1/2 text-center text-lg font-extrabold leading-tight tracking-tight text-[var(--color-ink)] transition-opacity duration-300 md:static md:translate-x-0 md:text-2xl ${
            showLogo ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          Psychedelic Safari
        </Link>

        <div className="z-10 flex shrink-0 items-center justify-end gap-4 font-funk text-sm font-semibold text-[var(--color-ink)] md:hidden">
          <Link
            href={enquireLink.href}
            className="text-[var(--color-neon-pink)] hover:text-[var(--color-neon-pink-deep)]"
          >
            {enquireLink.label}
          </Link>
        </div>
      </div>

      {menuOpen && (
        <div className="frame-ink-2 mx-4 mb-4 bg-[var(--color-cream)] p-4 md:hidden">
          {sectionLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block border-b border-[var(--color-ink)]/10 py-3 font-funk text-base font-semibold last:border-0"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}

      <div className="hidden border-t border-[var(--color-ink)]/15 md:block">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-10 gap-y-1 px-8 py-2 font-funk text-[0.7rem] font-bold tracking-[0.14em] text-[var(--color-ink-soft)] uppercase">
          {sectionLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[var(--color-neon-pink)]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={enquireLink.href}
            className="text-[var(--color-neon-pink)] transition-colors hover:text-[var(--color-neon-pink-deep)]"
          >
            {enquireLink.label}
          </Link>
        </div>
      </div>
    </nav>
  );
}
