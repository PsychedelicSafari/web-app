"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { BrandMark } from "@/components/TableMountain";

const sectionLinks = [
  { label: "Tours", href: "/#tours" },
  { label: "The Circuit", href: "/the-circuit" },
  { label: "Field Notes", href: "/field-notes" },
  { label: "About", href: "/about" },
];

const TICKER_TEXT =
  "PSYCHEDELIC SAFARI · CAPE TOWN → TANKWA KAROO · SCREENING-FIRST · NEWLANDS FOREST BASE CAMP · CONSCIOUS FESTIVAL CIRCUIT · YOUR EGO CALLED, IT'S NOT COMING · SIDE EFFECTS MAY INCLUDE PERSPECTIVE · ";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [theme, setThemeState] = useState<"light" | "dark">("light");
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stored = (localStorage.getItem("ps-theme") as "light" | "dark") || "light";
    setThemeState(stored);
    document.documentElement.setAttribute("data-theme", stored);
  }, []);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const update = () => {
      document.documentElement.style.setProperty("--nav-h", `${el.offsetHeight}px`);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setThemeState(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("ps-theme", next);
  }

  return (
    <header className="site-head" ref={headerRef}>
      <div className="ticker" aria-label="Site announcements">
        <div className="ticker-track">
          <span>{TICKER_TEXT}</span>
          <span aria-hidden="true">{TICKER_TEXT}</span>
        </div>
      </div>

      <nav className="nav-bar" aria-label="Primary">
        <Link className="brand" href="/" aria-label="Psychedelic Safari home">
          <BrandMark />
          <span className="brand-word">
            Psychedelic <em>Safari</em>
          </span>
        </Link>

        <ul className="nav-links" role="menubar">
          {sectionLinks.map((l, i) => (
            <li key={l.href} role="none">
              <Link role="menuitem" href={l.href}>
                {l.label}
              </Link>
              {i < sectionLinks.length - 1 && (
                <span aria-hidden="true" className="nav-sep">
                  ◆
                </span>
              )}
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "☀ Day" : "☾ Night"}
          </button>
          <Link href="/#register" className="btn btn-primary btn-sm">
            Enquire
          </Link>
          <button className="nav-menu-btn" onClick={() => setOpen(!open)} aria-expanded={open}>
            Menu +
          </button>
        </div>
      </nav>

      {open && (
        <div className="nav-mobile">
          {sectionLinks.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            style={{ textAlign: "left", padding: "14px 0" }}
          >
            {theme === "dark" ? "☀ Day mode" : "☾ Night mode"}
          </button>
        </div>
      )}
    </header>
  );
}
