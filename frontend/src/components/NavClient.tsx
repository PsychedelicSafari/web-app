"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { BrandMark } from "@/components/TableMountain";

export type NavLink = { label: string; href: string };

export type NavClientProps = {
  brandWordPrimary: string;
  brandWordItalic: string;
  brandAriaLabel: string;
  navLinks: NavLink[];
  ctaLabel: string;
  ctaHref: string;
  mobileMenuLabel: string;
  tickerText: string;
};

export function NavClient({
  brandWordPrimary,
  brandWordItalic,
  brandAriaLabel,
  navLinks,
  ctaLabel,
  ctaHref,
  mobileMenuLabel,
  tickerText,
}: NavClientProps) {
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
          <span>{tickerText}</span>
          <span aria-hidden="true">{tickerText}</span>
        </div>
      </div>

      <nav className="nav-bar" aria-label="Primary">
        <Link className="brand" href="/" aria-label={brandAriaLabel}>
          <BrandMark />
          <span className="brand-word">
            {brandWordPrimary} <em>{brandWordItalic}</em>
          </span>
        </Link>

        <ul className="nav-links" role="menubar">
          {navLinks.map((l, i) => (
            <li key={`${l.href}-${i}`} role="none">
              <Link role="menuitem" href={l.href}>
                {l.label}
              </Link>
              {i < navLinks.length - 1 && (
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
          <Link href={ctaHref} className="btn btn-primary btn-sm">
            {ctaLabel}
          </Link>
          <button className="nav-menu-btn" onClick={() => setOpen(!open)} aria-expanded={open}>
            {mobileMenuLabel}
          </button>
        </div>
      </nav>

      {open && (
        <div className="nav-mobile">
          {navLinks.map((l, i) => (
            <Link key={`${l.href}-${i}`} href={l.href} onClick={() => setOpen(false)}>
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
