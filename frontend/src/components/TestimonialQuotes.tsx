"use client";

import { useState } from "react";

const quotes = [
  {
    text: "Many travellers tell us the landscape and preparation helped them feel steadier before and after difficult inner work.",
    label: "Integration-first",
  },
  {
    text: "We focus on fit, not volume. If it is not the right season or container, we will say so.",
    label: "Screening",
  },
  {
    text: "Small groups, clear boundaries, guides who know the terrain. That is the whole idea.",
    label: "On the ground",
  },
];

export function TestimonialQuotes() {
  const [i, setI] = useState(0);
  const q = quotes[i]!;

  return (
    <section className="border-b border-[var(--color-ink)] bg-[var(--color-cream-warm)] px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="frame-ink border-2 border-[var(--color-teal-frame)] bg-[var(--color-cream)] p-6 md:p-10">
          <p className="border-b border-[var(--color-teal-frame)] bg-[var(--color-teal-frame)]/15 py-3 text-center font-display text-[0.7rem] font-semibold tracking-[0.2em] text-[var(--color-ink)] uppercase">
            Words of wisdom from grounded travellers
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
                  onClick={() => setI(n)}
                >
                  {n + 1}
                </button>
              ))}
            </div>
            <p className="text-xs text-[var(--color-muted)]">
              Not paid endorsements. Principles we work by.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
