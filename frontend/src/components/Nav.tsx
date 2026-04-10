"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Tours", href: "#tours" },
  { label: "Events", href: "#events" },
  { label: "Territory", href: "#territory" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const onResize = () => setMenuOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [menuOpen]);

  return (
    <nav
      className="border-b border-[var(--color-ink)] bg-gradient-to-b from-[var(--color-cream)] to-[var(--color-vacation-mint)]"
      aria-label="Primary"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-4 md:px-8">
        <div className="justify-self-start">
          <button
            type="button"
            className="font-funk text-sm font-bold tracking-wide text-[var(--color-ink)] md:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
          >
            Menu +
          </button>
          <span className="font-funk hidden text-sm font-bold tracking-wide text-[var(--color-ink)] md:inline">
            Menu +
          </span>
        </div>

        <a
          href="#"
          className="font-funk justify-self-center text-center text-lg font-extrabold leading-tight tracking-tight text-[var(--color-ink)] md:text-2xl"
        >
          Psychedelic Safari
        </a>

        <div className="flex items-center justify-end gap-4 font-funk text-sm font-semibold text-[var(--color-ink)]">
          <a
            href="#contact"
            className="text-[var(--color-neon-pink)] hover:text-[var(--color-neon-pink-deep)]"
          >
            Enquire
          </a>
        </div>
      </div>

      {menuOpen && (
        <div className="frame-ink-2 mx-4 mb-4 bg-[var(--color-cream)] p-4 md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block border-b border-[var(--color-ink)]/10 py-3 font-funk text-base font-semibold last:border-0"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

      <div className="hidden border-t border-[var(--color-ink)]/15 md:block">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-10 gap-y-1 px-8 py-2 font-funk text-[0.7rem] font-bold tracking-[0.14em] text-[var(--color-ink-soft)] uppercase">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[var(--color-neon-pink)]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
