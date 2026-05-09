"use client";

import { useCallback, useEffect, useState } from "react";

interface Quote {
  text: string;
  label: string;
}

interface TestimonialSectionData {
  headerText?: string | null;
  footerNote?: string | null;
}

interface TestimonialQuotesProps {
  sectionData?: TestimonialSectionData | null;
  quotes?: { _id: string; text: string; label?: string | null }[] | null;
}

const DEFAULT_QUOTES: Quote[] = [
  {
    text: "The landscape and preparation helped me feel steadier before and after difficult inner work.",
    label: "Integration-first",
  },
  {
    text: "We focus on fit, not volume. If it is not the right season or container, we will say so.",
    label: "Screening",
  },
  {
    text: "Three people, a guide who's done this a hundred times, and a week I'll never forget.",
    label: "On the ground",
  },
];

export function TestimonialQuotes({ sectionData, quotes: sanityQuotes }: TestimonialQuotesProps) {
  const quotes: Quote[] = sanityQuotes?.length
    ? sanityQuotes.map((q) => ({ text: q.text, label: q.label ?? "" }))
    : DEFAULT_QUOTES;

  const headerText = sectionData?.headerText ?? "Words of wisdom from grounded travellers";
  const footerNote =
    sectionData?.footerNote ??
    "Not paid endorsements. We take the work seriously. Ourselves, not so much.";

  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const q = quotes[i] ?? quotes[0]!;

  const advance = useCallback(() => {
    setI((prev) => (prev + 1) % quotes.length);
  }, [quotes.length]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(advance, 5000);
    return () => clearInterval(timer);
  }, [paused, advance]);

  return (
    <section className="border-b border-[var(--color-ink)] bg-[var(--color-cream-warm)] px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="frame-ink border-2 border-[var(--color-teal-frame)] bg-[var(--color-cream)] p-6 md:p-10">
          <p className="border-b border-[var(--color-neon-pink)] bg-[var(--color-neon-pink)]/10 py-3 text-center font-funk text-[0.7rem] font-bold tracking-[0.2em] text-[var(--color-ink)] uppercase">
            {headerText}
          </p>
          <blockquote className="font-display mt-10 text-[clamp(1.25rem,3.5vw,2rem)] font-medium leading-snug text-[var(--color-ink)]">
            &ldquo;{q.text}&rdquo;
          </blockquote>
          <p className="mt-6 font-display text-sm font-semibold text-[var(--color-muted)]">
            {q.label}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-ink)]/10 pt-6">
            <div className="flex gap-2" role="tablist" aria-label="Quote">
              {quotes.map((_, n) => (
                <button
                  key={n}
                  type="button"
                  role="tab"
                  aria-selected={n === i}
                  className={`font-display min-w-[2rem] border-b-2 pb-1 text-sm ${
                    n === i
                      ? "border-[var(--color-ink)] font-semibold"
                      : "border-transparent text-[var(--color-muted)]"
                  }`}
                  onClick={() => {
                    setI(n);
                    setPaused(true);
                  }}
                >
                  {n + 1}
                </button>
              ))}
            </div>
            <p className="text-xs text-[var(--color-muted)]">{footerNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
